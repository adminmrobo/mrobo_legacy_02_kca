#!/usr/bin/env python3
"""kca2020 그림 생성기 — OpenAI 이미지 API(gpt-image 계열)로 표지 3장·장면 4장을 만든다.

쓰는 법 (저장소 맨 위 폴더에서):
    pip install openai pillow
    export OPENAI_API_KEY=sk-...            # Windows PowerShell: $env:OPENAI_API_KEY="sk-..."
    python tools/image_gen/gen_images.py --dry-run          # 요청문만 확인 (요금 없음)
    python tools/image_gen/gen_images.py                    # 아직 없는 그림만 생성
    python tools/image_gen/gen_images.py --only cover_01 --force   # 한 장만 다시
    python tools/image_gen/gen_images.py --post-only        # raw/ 원본에서 WebP만 다시 만들기
    python tools/image_gen/gen_images.py --thumbs ../ahnboat_lab_cover_status/thumbs/portfolio

동작
  1) prompts.json의 style + 캐릭터 고정 외형 + 장면을 이어 붙여 요청문을 만든다.
  2) refs/의 캐릭터 참고 그림(3면도·기본 그림)을 함께 올려 images.edit로 요청한다.
     참고 그림을 받지 않는 모델이면 --no-refs 로 images.generate를 쓴다.
  3) 원본 PNG는 tools/image_gen/raw/에 두고(깃에 올리지 않음),
     가운데를 목표 비율로 잘라 LANCZOS로 줄인 WebP를 kca2020/assets/img/에 저장한다
     (표지 1600×900 ≤220KB, 장면 1200×800 ≤180KB).
  4) 결과는 gen_log.json에 남긴다. 저장 뒤 cover_manifest.json의 status를 'ok'로 바꾼다.
"""
import argparse, base64, datetime, io, json, os, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
RAW = HERE / "raw"
REFS = HERE / "refs"
LOG = HERE / "gen_log.json"
THUMB_NAMES = {"cover_00": "kca2020_media", "cover_01": "kca2020_01_photobot", "cover_02": "kca2020_02_newsbot"}


def build_prompt(spec, item):
    cast = "; ".join(spec["characters"][c] for c in item["cast"])
    return f'{spec["style"]}\n\nCharacters in this image: {cast}.\n\nScene: {item["scene"]}'


def gen_size(target):
    w, h = target
    return "1536x1024" if w >= h else "1024x1536"


def call_api(client, model, prompt, refs, size, quality, use_refs):
    for attempt in range(3):
        try:
            if use_refs and refs:
                files = [open(p, "rb") for p in refs]
                try:
                    r = client.images.edit(model=model, image=files, prompt=prompt, size=size, quality=quality)
                finally:
                    for f in files:
                        f.close()
            else:
                r = client.images.generate(model=model, prompt=prompt, size=size, quality=quality)
            return base64.b64decode(r.data[0].b64_json)
        except Exception as e:  # 일시 오류는 두 번까지 다시 시도
            msg = str(e)
            print(f"   ! 요청 실패 ({attempt + 1}/3): {msg[:200]}")
            if any(k in msg for k in ("content_policy", "moderation", "invalid_api_key", "insufficient_quota")):
                raise
            time.sleep(5 * (attempt + 1))
    raise RuntimeError("세 번 모두 실패")


def postprocess(raw_png, out_path, target, max_kb):
    from PIL import Image
    im = Image.open(raw_png).convert("RGB")
    tw, th = target
    w, h = im.size
    r = tw / th
    if w / h > r:  # 너무 넓음 → 좌우를 자른다
        nw = int(h * r); x = (w - nw) // 2; im = im.crop((x, 0, x + nw, h))
    else:          # 너무 높음 → 위아래를 자른다
        nh = int(w / r); y = (h - nh) // 2; im = im.crop((0, y, w, y + nh))
    im = im.resize((tw, th), Image.LANCZOS)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    for q in (90, 86, 82, 78, 74, 70, 65, 60):
        buf = io.BytesIO(); im.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= max_kb * 1024:
            break
    out_path.write_bytes(buf.getvalue())
    return q, buf.tell() // 1024, im


def update_manifest(done_ids):
    mp = ROOT / "cover_manifest.json"
    if not mp.exists() or not done_ids:
        return
    m = json.loads(mp.read_text(encoding="utf-8"))
    for it in m.get("items", []):
        if it.get("id") in done_ids:
            it["status"] = "ok"
    m["updated"] = datetime.date.today().isoformat()
    mp.write_text(json.dumps(m, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description="kca2020 그림 생성기")
    ap.add_argument("--only", nargs="*", help="만들 그림 id (예: cover_01 scene_02_gatekeeper)")
    ap.add_argument("--force", action="store_true", help="이미 raw 원본이 있어도 다시 요청")
    ap.add_argument("--dry-run", action="store_true", help="요청문만 보여 주고 API는 부르지 않음")
    ap.add_argument("--post-only", action="store_true", help="raw/ 원본에서 WebP만 다시 만들기")
    ap.add_argument("--model", default=os.environ.get("IMAGE_MODEL", "gpt-image-2"), help="기본 gpt-image-2 (환경변수 IMAGE_MODEL로도 지정)")
    ap.add_argument("--quality", default="high", choices=["low", "medium", "high", "auto"])
    ap.add_argument("--no-refs", action="store_true", help="참고 그림 없이 images.generate 사용")
    ap.add_argument("--thumbs", help="표지 800×450 썸네일을 함께 저장할 폴더 (ahnboat_lab_cover_status/thumbs/portfolio)")
    a = ap.parse_args()

    spec = json.loads((HERE / "prompts.json").read_text(encoding="utf-8"))
    items = [it for it in spec["items"] if not a.only or it["id"] in a.only]
    if not items:
        sys.exit("고를 그림이 없습니다. --only 의 id를 확인하세요.")
    RAW.mkdir(exist_ok=True)

    client = None
    if not a.dry_run and not a.post_only:
        if not os.environ.get("OPENAI_API_KEY"):
            sys.exit("OPENAI_API_KEY 환경변수가 없습니다. 키를 넣고 다시 실행하세요.")
        from openai import OpenAI
        client = OpenAI()

    log = json.loads(LOG.read_text(encoding="utf-8")) if LOG.exists() else {}
    done = []
    for it in items:
        raw = RAW / f'{it["id"]}.png'
        refs = [REFS / f"ref_{c}.png" for c in it["cast"] if (REFS / f"ref_{c}.png").exists()]
        prompt = build_prompt(spec, it)
        print(f'■ {it["id"]}  ({gen_size(it["target"])} → {it["target"][0]}×{it["target"][1]})  참고 그림 {len(refs)}장')
        if a.dry_run:
            print(prompt, "\n")
            continue
        if not a.post_only and (a.force or not raw.exists()):
            t0 = time.time()
            png = call_api(client, a.model, prompt, refs, gen_size(it["target"]), a.quality, not a.no_refs)
            raw.write_bytes(png)
            print(f"   원본 저장 {raw.name} ({len(png) // 1024}KB, {time.time() - t0:.0f}초)")
        elif not raw.exists():
            print("   raw 원본이 없어 건너뜀"); continue
        q, kb, im = postprocess(raw, ROOT / it["out"], tuple(it["target"]), it["max_kb"])
        print(f'   → {it["out"]}  WebP q{q}, {kb}KB')
        if a.thumbs and it["id"] in THUMB_NAMES:
            from PIL import Image
            tp = Path(a.thumbs) / f'{THUMB_NAMES[it["id"]]}.webp'
            tp.parent.mkdir(parents=True, exist_ok=True)
            im.resize((800, 450), Image.LANCZOS).save(tp, "WEBP", quality=84)
            print(f"   → 썸네일 {tp}")
        log[it["id"]] = {"model": a.model, "quality": a.quality, "refs": [r.name for r in refs],
                         "at": datetime.datetime.now().isoformat(timespec="seconds"), "out": it["out"], "kb": kb}
        done.append(it["id"])
    if not a.dry_run:
        LOG.write_text(json.dumps(log, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        update_manifest(done)
        print(f"\n완료 {len(done)}장. 확인 뒤 git add kca2020/assets/img cover_manifest.json tools/image_gen/gen_log.json 로 커밋하세요.")


if __name__ == "__main__":
    main()
