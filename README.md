**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# M-Robo 레거시 02 · KCA — 방송 및 미디어 지원사업

(주)M-Robo가 수행한 방송·미디어 분야 지원사업 두 건을 연구실 식구(박사 · 조수 하루 · 초파리 연구원 · 주판봇 · 인턴 시아·모아)가 소개하는 해설 페이지입니다. 두 페이지 모두 안에 들어 있는 서비스가 **실제로 동작**합니다. 체험 화면은 당시 만들어진 소스코드를 바탕으로 처리 순서를 브라우저에서 돌아가게 다시 구현한 것입니다.

사이트: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

글 · 안상선 ((주)M-Robo 대표)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# M-Robo Legacy 02 · KCA — Broadcasting & Media Support Programs

This explanation page is brought to you by the lab crew (the Doctor, assistant Haru, the Fruit Fly Researcher, AbaBot, and Interns Sia and Moa) and covers two media and broadcasting support projects carried out by M-Robo Co., Ltd. Both pages include services that **actually work**. The demo screens re-create the processing steps in the browser, based on the source code as it was built at the time.

Site: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

Written by Ahn Sangsun (CEO, M-Robo Inc.)

## Language

This series is available in the original Korean and in 6 translated editions.

- To choose: pick from the 🌐 language selector at the top of the menu or the 🌐 banner in the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to a Korean page, if your browser language is supported, you are moved to that language edition. If you open a translated-edition address, it opens as is.
- Add `?lang=en` (or a similar code) to the end of the address to open that language directly.
- Language edition files use the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [Open](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

## kca2020

| Edition | Project | Stage | What runs on the page |
|---|---|---|---|
| [01 · An AI that picks photos to fit an article — Photo+BoT](kca2020/01_smart_media/) | 2020 Smart Media Commercialization Support Program (Korea Broadcasting and Telecommunications Promotion Agency) | Idea implementation · prototype | Article word splitting → theme labels (cosine similarity) → 3 label-based image recommendations → automatic 5-slide card news creation and download; tag and insert your own photos |
| [02 · An unmanned news bot that checks articles and photos itself](kca2020/02_untact_news_bot/) | 2021 Untact Startup Incubation Program (unmanned news content creation) | Service completion | Messenger bot: collects articles and photos → 3-line summary → harmful image blocking bot (MobileNetV2 judgment model, computed inside the browser) → publish/hold; adjust the judgment baseline; check your own photos |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## Making images

Cover and scene images are made with the OpenAI Image API. See [tools/image_gen/README.md](tools/image_gen/README.md) — via a GitHub Actions button or a one-line run on your own computer.

## What is not published

Contact details, member names, sales/investment/financials, grant spending records, patent application numbers, and award or hiring details from the original project documents are not included. Real people's photos from the demo videos are not included either; only the message flow is described in text. The sample articles and photo-warehouse illustrations were newly made for educational use.

## View locally

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## License

- Text and layout: CC BY-NC 4.0 (Ahn Sangsun)
- Character illustrations: AHNBOAT lab character pack (ahnboat_lab_explainer)
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`

---

<a id="zh"></a>

# M-Robo 遗留 02 · KCA — 广播及媒体支持事业

(株)M-Robo 执行的广播·媒体领域两项支持项目，由研究室成员（博士、助手哈鲁、果蝇研究员、算盘宝、实习生西娅·茉雅）介绍的说明页面。两个页面中的服务都**实际可以运行**。体验界面是根据当时开发的源代码，在浏览器中重新实现的处理流程。

网站：https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

撰文 · 安相善（(株)M-Robo CEO）

## 语言

本系列提供韩语原版及 6 个外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为支持的语言，将切换到该语言版。通过译文版地址进入时，则直接打开。
- 在网址末尾加上 `?lang=en` 等，可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

## kca2020

| 篇 | 支持项目 | 阶段 | 页面中可运行的内容 |
|---|---|---|---|
| [01 · AI 为文章挑选合适的照片 — Photo+BoT](kca2020/01_smart_media/) | 2020 智能媒体商用化支持项目（韩国广播通信电波振兴院） | 创意实现 · 原型 | 文章分词 → 主题标签（余弦相似度）→ 基于标签推荐 3 张图片 → 自动制作并下载 5 张卡片新闻，可为自己的照片加标签后放入 |
| [02 · 自行检查文章与照片的无人新闻机器人](kca2020/02_untact_news_bot/) | 2021 非接触创业培育项目（无人新闻内容制作） | 服务完成 | 消息机器人：收集文章·照片 → 三行摘要 → 有害图片拦截机器人（MobileNetV2 判定模型，在浏览器内计算）→ 发布/暂存，可调节判定基准线，检查自己的照片 |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## 制作图片

封面·场景图片使用 OpenAI 图像 API 制作。方法见 [tools/image_gen/README.md](tools/image_gen/README.md)——GitHub Actions 按钮或在自己的电脑上运行一行命令。

## 未公开的内容

原始项目文件中的联系方式、成员姓名、营收·投资·财务、支持资金使用明细、专利申请号、获奖·招聘细节均未收录。演示视频中出现的真实人物照片也未收录，仅以文字转述消息流程。样例文章与照片库插图为教育用途新制作。

## 本地查看

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## 许可

- 文字·构成：CC BY-NC 4.0（安相善）
- 角色插图：AHNBOAT 研究室角色包 (ahnboat_lab_explainer)
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`

---

<a id="ja"></a>

# M-Robo Legacy 02 · KCA — Broadcasting and Media Support Programs

(株)M-Roboが手がけた放送・メディア分野の支援事業2件を、研究室のメンバー（博士・助手ハル・ショウジョウバエ研究員・アバボット・インターンのシアとモア）が紹介する解説ページです。どちらのページでも、中に入っているサービスは**実際に動きます**。体験画面は当時作られたソースコードをもとに、処理の流れをブラウザ上で再現したものです。

サイト: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

文 · 安相先（株式会社M-Robo 代表）

## 言語

このシリーズは、韓国語の原本と外国語版6言語で見ることができます。

- 選び方: 画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であればその言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開けます。
- 言語版ファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [すぐ見る](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

## kca2020

| 編 | 支援事業 | 段階 | ページで動くもの |
|---|---|---|---|
| [01 · 記事に合う写真をAIが選ぶ — Photo+BoT](kca2020/01_smart_media/) | 2020 スマートメディア商用化支援事業（韓国放送通信電波振興院） | アイデア実装 · プロトタイプ | 記事の単語分け → テーマラベル（コサイン類似度） → ラベルをもとに画像を3枚推薦 → カードニュース5枚を自動作成・ダウンロード、自分の写真にラベルを付けて入れる |
| [02 · 記事と写真を自分で検査する無人ニュースボット](kca2020/02_untact_news_bot/) | 2021 非対面スタートアップ育成事業（無人ニュースコンテンツ制作） | サービス完成 | メッセンジャーボット: 記事・写真の収集 → 3行要約 → 有害画像遮断ボット（MobileNetV2の判定モデル、ブラウザ内で計算） → 公開/保留、判定基準線の調整、自分の写真の検査 |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## 絵を作る

表紙・場面の絵はOpenAI画像APIで作ります。方法は [tools/image_gen/README.md](tools/image_gen/README.md) を参照 — GitHub Actionsのボタン、または自分のパソコンで1行実行。

## 公開していないもの

元の事業文書にあった連絡先、構成員の名前、売上・投資・財務、支援金の執行内容、特許出願番号、受賞・採用の詳細は載せていません。デモ動画に出てくる実在の人物の写真も載せず、メッセージの流れを文章にしただけです。見本記事と写真倉庫の絵は、教育用に新しく作ったものです。

## ローカルで見る

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## ライセンス

- 文・構成: CC BY-NC 4.0（安相先）
- キャラクターの絵: AHNBOAT研究室キャラクターパック（ahnboat_lab_explainer）
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`

---

<a id="uz"></a>

# M-Robo meros 02 · KCA — Teleradio va media qoʻllab-quvvatlash loyihalari

Ushbu sahifa (M-Robo MChJ) tomonidan bajarilgan ikkita translyatsiya va media sohasidagi qo‘llab-quvvatlash loyihasini laboratoriya a’zolari (Doktor, yordamchi Haru, Meva pashshasi tadqiqotchisi, AbaBot, stajyorlar Sia va Moa) tushuntiradi. Ikkala sahifadagi xizmatlar haqiqatan ishlaydi. Tajriba oynalari o‘sha paytdagi manba kodiga asoslanib, jarayon tartibini brauzerda qayta amalga oshirgan.

Sayt: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari)

## Til

Ushbu seriya koreyscha asl nusxa va 6 ta chet tilidagi variantda mavjud.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash oynasidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qoling.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi variantga o‘tiladi. Tarjima manzili orqali kirsangiz, shunday ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

## kca2020

| ta | Qo‘llab-quvvatlash loyihasi | bosqich | sahifada ishlaydigan narsalar |
|---|---|---|---|
| [01 · Maqolaga mos suratni AI tanlaydi — Photo+BoT](kca2020/01_smart_media/) | 2020 yil smart media tijoratlashtirish qo‘llab-quvvatlash loyihasi (Koreya teleradioeshittirish va radioto‘lqinlar agentligi) | G‘oyani amalga oshirish · prototip | Maqola so‘zlarini ajratish → mavzu yorliqlari (kosinus o‘xshashligi) → yorliq asosida 3 ta tasvir tavsiyasi → 5 ta kartochkali yangilik avtomatik yaratish va yuklab olish, o‘z suratingizga yorliq qo‘yib joylash |
| [02 · Maqola va suratlarni o‘zi tekshiradigan odamsiz yangilik boti](kca2020/02_untact_news_bot/) | 2021 yil kontaktsiz startap rivojlantirish loyihasi (odamsiz yangilik kontenti yaratish) | Xizmat yakunlangan | Messenjer boti: maqola va suratlarni yig‘ish → 3 qatorli xulosa → zararli tasvirni bloklovchi bot (MobileNetV2 baholash modeli, brauzer ichida hisoblanadi) → nashr qilish/ushlab turish, baho chegarasini sozlash, o‘z suratingizni tekshirish |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## Rasm yaratish

Muqova va sahna rasmlari OpenAI tasvir API orqali yaratiladi. Usul: [tools/image_gen/README.md](tools/image_gen/README.md) — GitHub Actions tugmasi yoki kompyuteringizda bir qator buyruq.

## Ochiq qilinmagan ma’lumotlar

Asl loyiha hujjatlaridagi aloqa ma’lumotlari, a’zolar ismlari, savdo/investitsiya/moliya ko‘rsatkichlari, grant sarfi, patent arizasi raqamlari, mukofot va ishga qabul tafsilotlari joylanmagan. Namoyish videosidagi haqiqiy odamlar suratlari ham joylanmagan, xabarlar oqimi faqat matn bilan berilgan. Namuna maqola va suratlar ombori rasmlari o‘quv maqsadida yangidan yaratilgan.

## Mahalliy ko‘rish

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## Litsenziya

- Matn va tuzilma: CC BY-NC 4.0 (Ahn Sangsun)
- Qahramon rasmlari: AHNBOAT laboratoriya qahramonlari to‘plami (ahnboat_lab_explainer)
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`

---

<a id="ru"></a>

# M-Robo, наследие 02 · KCA — программы в поддержку вещания и медиа

Лаборатория из материалов (ООО «M-Robo»): Доктор, ассистент Хару, Исследователь-дрозофила, АбаБот, стажёрки Сия и Моа рассказывают о двух поддержанных проектах в сфере вещания и медиа. На обеих страницах сервисы, которые встроены внутри, **работают по-настоящему**. Демо-экраны — это пошаговая переработка исходного кода того времени, которая воспроизводится прямо в браузере.

Сайт: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

Текст — Ан Сансун (генеральный директор M-Robo)

## Язык

Эта серия доступна на корейском языке (оригинал) и в шести иноязычных версиях.

- Как выбрать: в верхнем меню страницы используйте поле выбора языка 🌐 или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес переводной версии, она откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` (или другой код языка).
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

## kca2020

| Выпуск | Проект поддержки | Этап | Что работает на странице |
|---|---|---|---|
| [01 · ИИ подбирает фото к статье — Photo+BoT](kca2020/01_smart_media/) | Программа поддержки коммерциализации смарт-медиа 2020 (Корейское агентство радиовещания и связи) | Реализация идеи · прототип | Разбивка статьи на слова → тематические метки (косинусное сходство) → 3 рекомендованных изображения по меткам → автоматическое создание и скачивание 5 слайдов карточек-новостей; возможность добавить свои фото с метками |
| [02 · Беспилотный новостной бот, который сам проверяет статьи и фото](kca2020/02_untact_news_bot/) | Программа развития стартапов для бесконтактных услуг 2021 (создание беспилотного новостного контента) | Завершение сервиса | Бот в мессенджере: сбор статей и фото → сжатое 3-строчное резюме → бот-фильтр вредных изображений (модель MobileNetV2, вычисления в браузере) → публикация или удержание; настройка порога решения, проверка своих фото |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## Создание изображений

Обложки и иллюстрации сцен создаются через API изображений OpenAI. Способ описан в [tools/image_gen/README.md](tools/image_gen/README.md): кнопка GitHub Actions или запуск одной командой на своём компьютере.

## Что не опубликовано

Из исходных документов проекта не включены контакты, имена участников, данные о выручке, инвестициях и финансах, сведения об использовании гранта, номера патентных заявок, подробности о наградах и найме. Реальные фото людей из демонстрационного видео не публикуются, поток сообщений передан только текстом. Образцы статей и иллюстрации «склада фото» созданы заново в учебных целях.

## Просмотр локально

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## Лицензия

- Текст и структура: CC BY-NC 4.0 (Ан Сансун)
- Иллюстрации персонажей: набор персонажей лаборатории AHNBOAT (ahnboat_lab_explainer)
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`

---

<a id="vi"></a>

# M-Robo Di sản 02 · KCA — Hỗ trợ truyền thông và phát thanh

(주)M-Robo가 수행한 방송·미디어 분야 지원사업 두 건을 연구실 식구(박사 · 조수 하루 · 초파리 연구원 · 주판봇 · 인턴 시아·모아)가 소개하는 해설 페이지입니다. 두 페이지 모두 안에 들어 있는 서비스가 **실제로 동작**합니다. 체험 화면은 당시 만들어진 소스코드를 바탕으로 처리 순서를 브라우저에서 돌아가게 다시 구현한 것입니다.

Trang web: https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/

Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản tiếng Hàn gốc và 6 bản tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 Chọn ngôn ngữ ở menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là một ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `kca2020/01_smart_media/index.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.html) |
| English | `kca2020/01_smart_media/index.en.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.en.html) |
| 中文 | `kca2020/01_smart_media/index.zh.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.zh.html) |
| 日本語 | `kca2020/01_smart_media/index.ja.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ja.html) |
| Oʻzbekcha | `kca2020/01_smart_media/index.uz.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.uz.html) |
| Русский | `kca2020/01_smart_media/index.ru.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.ru.html) |
| Tiếng Việt | `kca2020/01_smart_media/index.vi.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_02_kca/kca2020/01_smart_media/index.vi.html) |
<!-- /i18n:langtable -->

## kca2020

| Tập | Dự án hỗ trợ | Giai đoạn | Những gì chạy trên trang |
|---|---|---|---|
| [01 · AI chọn ảnh phù hợp với bài báo — Photo+BoT](kca2020/01_smart_media/) | Dự án hỗ trợ thương mại hóa truyền thông thông minh 2020 (Viện Xúc tiến Phát thanh Truyền thông Hàn Quốc) | Hiện thực hóa ý tưởng · nguyên mẫu | Tách từ trong bài báo → gắn nhãn chủ đề (độ tương đồng cosin) → gợi ý 3 ảnh theo nhãn → tự động tạo và tải xuống 5 thẻ tin tức, gắn nhãn cho ảnh của bạn rồi đưa vào |
| [02 · Bot tin tức tự động kiểm tra bài báo và ảnh](kca2020/02_untact_news_bot/) | Dự án nuôi dưỡng startup phi trực tiếp 2021 (sản xuất nội dung tin tức tự động) | Hoàn thiện dịch vụ | Bot trên tin nhắn: thu thập bài báo và ảnh → tóm tắt 3 dòng → bot chặn ảnh độc hại (mô hình phán định MobileNetV2, tính toán ngay trên trình duyệt) → đăng/giữ lại, điều chỉnh ngưỡng phán định, kiểm tra ảnh của bạn |

```
kca2020/
├─ index.html                 두 편 목차
├─ assets/                    공용 스타일·말풍선 도우미·픽셀 장면 그리기, 캐릭터 그림, 표지
├─ 01_smart_media/            Photo+BoT 해설 + photobot.js(추천·요약·카드뉴스) + duelset.js
└─ 02_untact_news_bot/        무인 뉴스 봇 해설 + newsbot.js + vendor/(NSFWJS 판정 모델, MIT)
```

## Tạo hình ảnh

Ảnh bìa và ảnh cảnh được tạo bằng API hình ảnh của OpenAI. Hướng dẫn xem tại [tools/image_gen/README.md](tools/image_gen/README.md) — nhấn nút GitHub Actions hoặc chạy một dòng lệnh trên máy tính của bạn.

## Những thông tin không công khai

Các thông tin liên hệ, tên thành viên, doanh thu–đầu tư–tài chính, chi tiết giải ngân tiền hỗ trợ, số đơn đăng ký bằng sáng chế, chi tiết giải thưởng và tuyển dụng trong tài liệu dự án gốc đều không được đưa vào. Ảnh người thật xuất hiện trong video trình diễn cũng không được đưa vào; chỉ mô tả luồng tin nhắn bằng chữ. Bài báo mẫu và hình kho ảnh là tài liệu mới được tạo cho mục đích giáo dục.

## Xem trên máy cục bộ

```bash
python3 -m http.server 8000   # http://localhost:8000/kca2020/
```

## Giấy phép

- Văn bản·bố cục: CC BY-NC 4.0 (Ahn Sangsun)
- Hình nhân vật: AHNBOAT Lab Character Pack (ahnboat_lab_explainer)
- `kca2020/02_untact_news_bot/vendor/`: [NSFWJS](https://github.com/infinitered/nsfwjs) (MIT) — `NSFWJS_LICENSE.txt`
