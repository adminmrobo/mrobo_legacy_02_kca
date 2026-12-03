# kca2020 그림 생성 (OpenAI 이미지 API)

표지 3장과 장면 4장을 16비트 RPG 픽셀아트로 만듭니다. 요청문은 `prompts.json`, 캐릭터 참고 그림은 `refs/`(박사·조수·초파리 3면도, 주판봇 기준 그림, 시아·모아 기본 그림)입니다. 그림 안 글자는 넣지 않습니다.

| id | 자리 | 크기 |
|---|---|---|
| cover_00 | kca2020 목차·포트폴리오 소분류 상자 | 1600×900 |
| cover_01 | 01편 표지·포트폴리오 카드 | 1600×900 |
| cover_02 | 02편 표지·포트폴리오 카드 | 1600×900 |
| scene_01_newsroom | 01편 「왜 이 서비스가 필요했나」 | 1200×800 |
| scene_01_ginkgo | 01편 AI 판단 코너(은행나무 함정) | 1200×800 |
| scene_02_gatekeeper | 02편 4단계 발행 규칙 | 1200×800 |
| scene_02_desert_duel | 02편 대결 | 1200×800 |

장면 그림은 파일이 생기기 전까지 페이지에서 자동으로 숨겨집니다.

## 방법 1 — GitHub에서 버튼으로 (설치 없음)

1. 저장소 Settings → Secrets and variables → Actions → New repository secret: 이름 `OPENAI_API_KEY`, 값에 키.
2. Actions → 「그림 생성 (OpenAI gpt-image)」 → Run workflow. `only`를 비우면 아직 없는 그림 전부, 한 장만 다시 하려면 id와 `force`.
3. 끝나면 adminmrobo 이름으로 그림이 커밋됩니다. 생성 원본 PNG는 실행 결과의 아티팩트 `raw-images`에서 받을 수 있습니다.

## 방법 2 — 내 컴퓨터에서

```bash
pip install openai pillow
export OPENAI_API_KEY=sk-...                       # PowerShell: $env:OPENAI_API_KEY="sk-..."
python tools/image_gen/gen_images.py --dry-run     # 요청문 확인 (요금 없음)
python tools/image_gen/gen_images.py               # 아직 없는 그림 전부
python tools/image_gen/gen_images.py --only cover_01 --force
python tools/image_gen/gen_images.py --thumbs ../ahnboat_lab_cover_status/thumbs/portfolio   # 포트폴리오 썸네일까지
```

- 모델 기본값 `gpt-image-2` (`--model` 또는 환경변수 `IMAGE_MODEL`로 변경). 참고 그림을 받지 않는 모델이면 `--no-refs`.
- 원본은 `raw/`(깃 제외), 결과는 가운데를 잘라 LANCZOS로 줄인 WebP(표지 ≤220KB, 장면 ≤180KB). 기록은 `gen_log.json`, 끝나면 `cover_manifest.json`의 status가 `ok`로 바뀝니다.
- 얼굴이 참고 그림과 다르게 나오면 그 id만 `--force`로 다시 요청합니다.
