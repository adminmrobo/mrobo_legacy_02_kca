# M-Robo 레거시 02 · KCA — 방송 및 미디어 지원사업

(주)M-Robo가 수행한 방송·미디어 분야 지원사업 두 건을 연구실 식구(박사 · 조수 하루 · 초파리 연구원 · 주판봇 · 인턴 시아·모아)가 소개하는 해설 페이지입니다. 두 페이지 모두 안에 들어 있는 서비스가 **실제로 동작**합니다. 체험 화면은 당시 만들어진 소스코드를 바탕으로 처리 순서를 브라우저에서 돌아가게 다시 구현한 것입니다.

사이트: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

글 · 안상선 ((주)M-Robo 대표)

## kca2020

| 편 | 지원사업 | 단계 | 페이지에서 돌아가는 것 |
|---|---|---|---|
| [01 · 기사에 맞는 사진을 AI가 고른다 — Photo+BoT](kca2020/01_smart_media/) | 2020 스마트미디어 상용화 지원사업 (한국방송통신전파진흥원) | 아이디어 구현 · 시제품 | 기사 단어 나누기 → 테마 라벨(코사인 유사도) → 라벨 기반 이미지 추천 3장 → 카드뉴스 5장 자동 제작·내려받기, 내 사진 라벨 달아 넣기 |
| [02 · 기사와 사진을 스스로 검사하는 무인 뉴스 봇](kca2020/02_untact_news_bot/) | 2021 비대면 스타트업 육성사업 (무인 뉴스 콘텐츠 제작) | 서비스 완성 | 메신저 봇: 기사·사진 수집 → 3줄 요약 → 유해 이미지 차단 봇(MobileNetV2 판정 모델, 브라우저 안에서 계산) → 발행/보류, 판정 기준선 조절, 내 사진 검사 |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## 그림 만들기

표지·장면 그림은 OpenAI 이미지 API로 만듭니다. 방법은 [tools/image_gen/README.md](tools/image_gen/README.md) — GitHub Actions 버튼 또는 내 컴퓨터에서 한 줄 실행.

## 공개하지 않은 것

원래 사업 문서에 있던 연락처, 구성원 이름, 매출·투자·재무, 지원금 집행 내역, 특허 출원 번호, 수상·채용 세부 내역은 싣지 않았습니다. 시연 영상에 나온 실제 인물 사진도 싣지 않고 메시지 흐름만 글로 옮겼습니다. 견본 기사와 사진 창고 그림은 교육용으로 새로 만든 것입니다.

## 로컬에서 보기

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## 라이선스

- 글·구성: CC BY-NC 4.0 (안상선)
- 캐릭터 그림: AHNBOAT 연구실 캐릭터 팩 (ahnboat_lab_explainer)
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`
