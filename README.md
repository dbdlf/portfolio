# 임유정 포트폴리오

AI 엔지니어를 목표로 공부하는 임유정(GitHub `dbdlf`)의 자기소개 웹사이트입니다.
외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만들었고, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 손으로 직접 구현하는 것이 목표입니다.

> 이 README는 평가 때 화면에 띄워 놓고 설명할 수 있도록 썼습니다. 1~3절은 소개, 4절은 요구사항 체크리스트, 5절은 과제 목표 6개에 대한 답, 6~10절은 기능별 설명, 11절은 예상 질문, 12절은 스크린샷 모음입니다. 인용한 코드는 모두 저장소의 실제 코드를 그대로 옮긴 것입니다.

## 목차

1. [개요](#1-개요)
2. [실행 방법](#2-실행-방법)
3. [폴더 구조](#3-폴더-구조)
4. [미션 요구사항 체크리스트](#4-미션-요구사항-체크리스트)
5. [과제 목표 6개: 설명할 수 있어야 하는 것](#5-과제-목표-6개-설명할-수-있어야-하는-것)
6. [인터랙션별 설명](#6-인터랙션별-설명)
7. [반응형 설계](#7-반응형-설계)
8. [코드 규칙 준수와 확인 방법](#8-코드-규칙-준수와-확인-방법)
9. [접근성과 디자인 결정](#9-접근성과-디자인-결정)
10. [트러블슈팅과 배운 점](#10-트러블슈팅과-배운-점)
11. [예상 질문과 답](#11-예상-질문과-답)
12. [스크린샷 모음](#12-스크린샷-모음)
13. [부록: 배포와 내 정보로 바꾸기](#13-부록-배포와-내-정보로-바꾸기)

---

## 1. 개요

- **한 줄 소개**: 남색 종이배 모자를 쓴 하프물범이 안내하는, 순수 HTML/CSS/JS 포트폴리오입니다.
- **배포 URL**: https://dbdlf.github.io/portfolio/
- **저장소 URL**: https://github.com/dbdlf/portfolio
- **섹션**: Hero(인사말 + 타이핑 효과 + "요즘의 나" 카드) → About(소개 + 로드맵) → Skills → Projects(GitHub API + 언어 필터) → Contact(문의 폼, Formspree 전송) → Footer

### 캐릭터: 설계도 종이배 모자를 쓴 하프물범

주인이 직접 만든 캐릭터 시트("설계도 종이배 모자를 쓴 하프물범")를 보고 SVG로 다시 그렸습니다.

- **생김새**: 크림색(`#F6F1E4`) 동그란 몸, 조금 더 진한 크림색 배·그림자, 굵고 고른 남색 외곽선(`#1B2236`), 작고 까만 타원 눈, 작은 코와 `ω` 모양 입, 작은 앞지느러미와 두 갈래 꼬리.
- **모자**: 남색(`#26355E`) 종이배 모자. 밝은 남색 접힌 면(`#34477A`)과 얇은 밝은 접힘 선(`#8C9BC4`)이 있습니다. 그라데이션 없이 평평한 색만 씁니다.
- **자세**: 시트의 9가지 자세 중 사이트에 맞는 7가지를 그렸습니다.

| 자세 | 쓰는 곳 | 움직임 |
| --- | --- | --- |
| 인사 (hello) | Hero "요즘의 나" 카드 위 (라이트 모드) | 위아래로 둥실, 앞지느러미 흔들기, 모자 까딱 |
| 잠 (sleep) | Hero 카드 위 (다크 모드): 종이배 안에서 잠 + "zZ" | 배가 물결에 흔들리듯 좌우로 기울기 |
| 일하기 (work) | About 프로필 그림 아래, 엎드려 설계도를 봄 | 그림에 마우스를 올리면 모자 까딱 |
| 걷기 (walk) | Projects 로딩 | 뒤뚱뒤뚱 걷기 + 땅 점선이 흘러감 |
| 궁금 (curious) | Projects 에러 (걱정하는 입, 턱에 지느러미) + **다시 시도** 버튼 | 고개를 좌우로 갸웃 |
| 빼꼼 (peek) | Projects 빈 상태 | 모자 까딱 |
| 뛰기 (jump) | 문의 폼 전송 성공 | 튀어나온 뒤 두 번 깡충 |
| 40px 얼굴 (얼굴 + 모자만) | 맨 위로 버튼, 파비콘(`images/favicon.svg`) | 버튼에 마우스를 올리면 쑥 솟음 |

시트의 "쉬기(rest)"와 "가리키기(point)" 자세는 쓸 자리가 마땅하지 않아 그리지 않았습니다.

### 색 테마

캐릭터 시트의 색을 그대로 가져왔습니다. 색은 모두 `css/style.css`의 `:root`와 `[data-theme="dark"]` 변수로만 바꿉니다.

| 테마 | 배경 | 카드·패널 | 글자 | 버튼 | 포인트 |
| --- | --- | --- | --- | --- | --- |
| 라이트 | 연보라 회색 `#E3E6EF` | `#D5D9E5` | 짙은 남색 `#1B2236` | 남색 `#1E2A4A` 위 크림색 글자 | 크림색 형광펜 밑줄 `#F3EAD3` |
| 다크 | 깊은 남색 밤 `#0F1524` (시트의 보드 색) | `#18213A` | 크림색 `#F3EEE2` | 크림색 `#F2E6C9` 위 남색 글자 | 연한 하늘빛 `#AABEF0` |

### 대표 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면: 요즘의 나 카드 위에서 앞지느러미를 흔드는 종이배 모자 하프물범](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![데스크톱 다크 모드: 종이배 안에서 잠든 하프물범](screenshots/desktop-dark.png) |

---

## 2. 실행 방법

### 배포 주소

설치 없이 https://dbdlf.github.io/portfolio/ 를 열면 됩니다.

### 로컬에서 실행: VS Code + Live Server (권장)

1. VS Code에서 이 폴더를 엽니다.
2. 확장 프로그램 **Live Server**(ritwickdey.LiveServer)를 설치합니다. 폴더를 열면 `.vscode/extensions.json` 때문에 설치 권유가 뜹니다.
3. `index.html`에서 마우스 오른쪽 → **Open with Live Server**. 저장할 때마다 브라우저가 새로고침됩니다.

### 로컬에서 실행: 명령어로 서버 띄우기

Windows (PowerShell):

```powershell
python -m http.server 5500
```

macOS / Linux:

```bash
python3 -m http.server 5500
```

브라우저에서 http://localhost:5500 을 엽니다.

> `index.html`을 더블클릭해 `file://`로 열어도 대부분 동작하지만, 브라우저에 따라 localStorage가 막힐 수 있어 로컬 서버를 권장합니다.

### 외부 라이브러리

- **쓰지 않았습니다.** 프레임워크, jQuery, 아이콘 폰트(Font Awesome 등) 모두 없습니다. 아이콘과 캐릭터는 인라인 SVG입니다.
- 외부에서 불러오는 것은 **Google Fonts** 하나뿐입니다(Noto Serif KR 제목, Noto Sans KR 본문, Instrument Serif 영문 장식). 불러오지 못하면 시스템 글꼴(맑은 고딕, 바탕, Georgia 등)로 대신 보입니다.
- 외부 서비스: GitHub REST API(`GET https://api.github.com/users/dbdlf/repos`), Formspree(`POST https://formspree.io/f/mjyrpbry`). 둘 다 브라우저 기본 `fetch`로 직접 부르고, 스크립트를 따로 불러오지 않습니다.

---

## 3. 폴더 구조

```
.
├── index.html              # 페이지 전체 마크업 + 하프물범 SVG 스프라이트(자세별 symbol)
├── css/
│   └── style.css           # 모든 스타일: 디자인 토큰(변수) → 기본 → 컴포넌트 → 반응형 순
├── js/
│   └── main.js             # 모든 동작 (index.html에서 defer로 연결)
├── images/
│   ├── profile.svg         # About 프로필 일러스트 (사이트 색에 맞춘 평평한 색)
│   └── favicon.svg         # 파비콘: 40px용 하프물범 얼굴 + 종이배 모자
├── screenshots/            # README용 스크린샷 17장
├── .vscode/extensions.json # Live Server 설치 권유
├── .gitattributes          # 줄 끝 LF 고정
└── README.md
```

| 파일 | 역할 |
| --- | --- |
| `index.html` | 시맨틱 태그로 나눈 섹션들. 맨 위의 숨긴 `<svg class="sprite">`에 하프물범 자세(`seal-hello`, `seal-walk` 등)와 모자(`seal-hat`)를 `<symbol>`로 넣어 두고, 쓰는 곳에서 `<use>`로 불러옵니다. |
| `css/style.css` | 1절 디자인 토큰(`:root`), 2절 다크 모드 토큰, 3절 기본값, 하프물범 부품 색, 4~13절 컴포넌트, 14절 스크롤 애니메이션·움직임 줄이기, 15절 768px, 16절 1024px |
| `js/main.js` | 0절 `CONFIG`(기준값) → 1절 DOM 선택 → 2절 다크 모드 → 3절 햄버거·3-1절 타이핑 → 4절 부드러운 스크롤 → 5절 스크롤 상태 → 6절 Intersection Observer → 7절 GitHub 프로젝트·필터 → 8절 문의 폼 → 9절 기타 |

---

## 4. 미션 요구사항 체크리스트

전부 충족했습니다. "위치"의 함수 이름은 `js/main.js` 기준입니다. 자세한 점검 기록은 작업 중 만든 점검표(AUDIT)와 같은 내용입니다.

### 4-1. HTML / 구조

| # | 요구사항 | 구현 위치 | 설명 |
| --- | --- | --- | --- |
| 1 | index.html, css/, js/, images/ 분리 + 외부 연결 | `index.html` `<head>` | `<link rel="stylesheet" href="css/style.css">`, `<script src="js/main.js" defer>` |
| 2 | 시맨틱 태그 | `index.html` 전체 | `header` `nav` `main` `section`(5개) `article`(기술 줄·프로젝트 카드) `footer` `figure` `dl` |
| 3 | Hero: 인사말 + CTA | `section#hero` | `h1` 인사말, "프로젝트 보기"·"연락하기" 버튼, 타이핑 효과 |
| 4 | About: 소개 + 프로필 이미지 | `section#about` | `figure` + `images/profile.svg` |
| 5 | Skills | `section#skills` | `article.skill-row` 4개 |
| 6 | Projects: GitHub API 카드 | `section#projects`, `fetchProjects` | 실제 API로 카드 최대 12개 |
| 7 | Contact: 문의 폼 | `form#contact-form` | 이름·이메일·메시지 |
| 8 | Footer: 저작권 + 소셜 링크 | `footer.site-footer` | `© 2026 임유정`, GitHub·Contact 링크 |
| 9 | 네비 앵커 링크 | `nav#nav-menu` | `#about #skills #projects #contact` |
| 10 | 이미지 alt | `index.html` `<img>` | 프로필 그림에 설명 alt. 장식 SVG(하프물범·아이콘)는 `aria-hidden="true"` |
| 11 | label for ↔ id | 문의 폼 | `for="name"`↔`id="name"` 등 3쌍 |

### 4-2. CSS

| # | 요구사항 | 구현 위치 | 설명 |
| --- | --- | --- | --- |
| 12 | css/style.css 한 파일 | `css/style.css` | — |
| 13 | `:root` 변수(색·글꼴·간격) | `style.css` 1절 | `--color-*`, `--font-*`/`--fs-*`, `--space-*`, `--seal-*` |
| 14 | `[data-theme="dark"]` 변수 | `style.css` 2절 | 같은 이름에 다른 값만 넣음 |
| 15 | 네비 Flexbox | `.navbar` | `display: flex; justify-content: space-between` |
| 16 | 카드 Grid `auto-fit` + `minmax` | `.projects-grid` | `repeat(auto-fit, minmax(min(100%, 300px), 1fr))` |
| 17 | 모바일 퍼스트 + 768·1024px | `style.css` 15·16절 | 기본은 모바일, `min-width`로 넓힘 |
| 18 | 모바일에서 메뉴 숨김 + 햄버거 | `.nav-menu`, `.hamburger` | 768px 미만에서 메뉴는 접혀 있고 햄버거가 보임 |
| 19 | hover + transition, 카드 box-shadow | `.btn:hover`, `.project-card:hover`, `.filter-btn:hover` | `--shadow-*` 변수 |

### 4-3. JavaScript

| # | 요구사항 | 구현 위치 | 설명 |
| --- | --- | --- | --- |
| 20 | `defer` | `index.html` `<script>` | — |
| 21 | `var` 금지 | 전체 | `const`/`let`만 |
| 22 | `onclick` 금지 | 전체 | 모두 `addEventListener` |
| 23 | `querySelector` / `querySelectorAll` | 1절 DOM 선택 | — |
| 24 | `textContent` / `innerHTML` | `renderTyping`, `renderProjects` | 사용자 입력은 `textContent`, 카드는 템플릿 + `innerHTML` |
| 25 | `classList` add/remove/toggle | `closeMenu`, `renderScrollState`, `renderField` | — |
| 26 | click·submit·scroll·input + `preventDefault` | 3·4·5·8절 | 앵커 클릭, 폼 제출에서 `preventDefault()` |
| 27 | 햄버거 `classList.toggle('active')` | 3절 | `navMenu.classList.toggle('active')` |
| 28 | 부드러운 스크롤 | 4절 | `scrollIntoView({ behavior: 'smooth' })` |
| 29 | 맨 위로 버튼 (300px) | 5절 `renderScrollState` | `CONFIG.scrollTopThreshold: 300` |
| 30 | 네비 배경 변경 (60px) | 5절 `renderScrollState` | `CONFIG.navScrollThreshold: 60` |
| 31 | 다크 모드 + localStorage | 2절 `setTheme` | 키 `portfolio-theme` |
| 32 | Intersection Observer (threshold ≥ 0.2) | 6절 `revealObserver` | `CONFIG.revealThreshold: 0.2` |
| 33 | 필수값 검증 | 8절 `validators` | 빈 칸이면 안내, 전송 안 함 |
| 34 | 이메일 형식 | `EMAIL_PATTERN` | `hello@` → 형식 안내 |
| 35 | 칸 근처 에러 표시 | `renderField` | 칸 아래 문구 + 빨간 테두리 + `aria-invalid` |
| 36 | `preventDefault` 후 성공 메시지 | `submit` 핸들러, `renderFormSuccess` | 페이지 이동 없이 성공 메시지 + 뛰는 하프물범 |
| 37 | 화살표 함수 | 전체 | — |
| 38 | 템플릿 리터럴로 HTML | `createProjectCard`, `createFilterButton`, `createSeal` | — |
| 39 | 구조분해 할당 | `toProject`, `renderProjects` 등 | — |
| 40 | `map` / `filter` / `forEach` | `fetchProjects`, `filterByLanguage`, `observeReveal` | — |
| 41 | `fetch` + `async/await` | `fetchProjects`, `sendToFormspree` | — |
| 42 | 로딩 상태 | `renderProjects` `'loading'` | 걷는 하프물범 + "프로젝트를 불러오는 중..." + `aria-busy="true"` |
| 43 | 성공 상태 | `'success'` | 카드 목록 |
| 44 | 에러 + 재시도 | `'error'` | 궁금한 하프물범 + 안내 + **다시 시도** |
| 45 | 빈 상태 | `'empty'` | 빼꼼 하프물범 + "표시할 프로젝트가 없습니다" |
| 46 | `try/catch` | `fetchProjects`, 폼 `submit` | — |
| 47 | 403 에러 UI | `createResponseError` | "요청 한도(시간당 60회)… 약 N분 뒤" |
| 48 | 이벤트 → 상태 → 화면 3개 이상 | 5-6절 | 다크 모드, API, 필터, 폼, 타이핑, 스크롤, 햄버거 (7개) |
| 49 | 외부 라이브러리 금지 | `index.html` | Google Fonts만 |
| 50 | 인라인 `style=""` 금지 | 전체 | 색 점도 `data-lang` 속성 + CSS로 |

### 4-4. 배포·문서

| # | 요구사항 | 위치 | 설명 |
| --- | --- | --- | --- |
| 51 | 최신 Chrome 동작 | — | Chrome에서 콘솔 에러 0 |
| 52 | GitHub Pages 배포 | https://dbdlf.github.io/portfolio/ | `main` 브랜치 `/ (root)` |
| 53 | README: 설명·기술·URL·스크린샷 | 이 문서 1·2·12절 | — |
| 54 | README 기준값 | 6-3·6-4·6-6절 | 60px·300px·0.2 |
| 55 | 제출 스크린샷 (데스크톱/모바일/다크) | `screenshots/` | 17장 |

### 4-5. 보너스 (4개 모두 구현)

| 보너스 | 구현 위치 | 설명 |
| --- | --- | --- |
| B1 언어별 필터 버튼 | `getLanguages`, `filterByLanguage`, `renderFilters` | 받은 저장소의 언어로 버튼을 만들고 `filter()`로 거름. "전체" 버튼, `aria-pressed`, 키보드 사용 가능, 결과가 없으면 빈 상태 + "전체 보기" |
| B2 타이핑 효과 | 3-1절 `tickTyping`, `renderTyping` | 문장 3개를 한 글자씩 치고 지움. 스크린 리더에는 숨긴 전체 문장 |
| B3 Formspree 실제 전송 | `FORMSPREE_FORM_ID`, `sendToFormspree` | `fetch` POST. 보내는 중 / 성공 / 실패 상태 |
| B4 시스템 다크 모드 감지 | 2절 `systemDarkQuery` | 저장된 선택이 없으면 `prefers-color-scheme`을 따르고, 바뀌면 바로 따라감 |

---

## 5. 과제 목표 6개: 설명할 수 있어야 하는 것

### 5-1. 시맨틱 태그를 왜 썼고, 어떤 기준으로 구조를 나눴나요?

**왜**: `div`만 쓰면 사람 눈에는 똑같아 보여도 브라우저·스크린 리더·검색 엔진은 "어디가 메뉴이고 어디가 본문인지" 알 수 없습니다. 시맨틱 태그는 그 역할을 태그 이름으로 알려 줍니다.

- **접근성**: 스크린 리더 사용자는 "랜드마크"(header, nav, main, footer)로 바로 건너뛸 수 있습니다. 맨 위의 "본문으로 건너뛰기" 링크도 `main`으로 이동합니다.
- **SEO**: 검색 엔진이 `main` 안의 `h1`·`h2`와 `article`을 핵심 내용으로 읽습니다.
- **가독성**: 코드만 봐도 구조가 보여 유지보수가 쉽습니다.

**나눈 기준**:

| 태그 | 자리 | 이유 |
| --- | --- | --- |
| `header` | 로고 + 메뉴 + 다크 모드 버튼 | 페이지 전체의 머리말. 모든 섹션 위에 한 번 |
| `nav` | 메뉴 목록(`ul`)을 감쌈 | "이 링크 묶음은 사이트 내비게이션"임을 알림. `aria-label="주 메뉴"` |
| `main` | Hero ~ Contact | 페이지의 핵심 내용. 한 페이지에 하나 |
| `section` | Hero, About, Skills, Projects, Contact | 메뉴로 이동하는 단위이고 각자 제목(`h1`/`h2`)이 있음. `aria-labelledby`로 제목과 연결 |
| `article` | 기술 줄(`.skill-row`), 프로젝트 카드 | 혼자 떼어 내도 의미가 통하는 독립된 덩어리 |
| `figure` | 프로필 그림 + 이름 | 그림과 설명(`figcaption`)을 한 묶음으로 |
| `dl/dt/dd` | "요즘의 나" 카드 (전공: 인공지능) | 이름-값 쌍 |
| `footer` | 좌우명 + 저작권 + 소셜 링크 | 페이지 꼬리말. 섹션 안의 카드 꼬리(`project-card__footer`)에도 씀 |

`div`는 그리드를 감싸는 것처럼 순수하게 배치만을 위한 곳에만 썼습니다.

```html
<!-- index.html -->
<header class="site-header" id="site-header">
  <nav class="navbar container" aria-label="주 메뉴">
    <a href="#hero" class="logo" aria-label="임유정 홈으로">
    ...
<main id="main" tabindex="-1">
  <section class="hero" id="hero" aria-labelledby="hero-title">
  ...
  <section class="section" id="projects" aria-labelledby="projects-title" aria-busy="false">
```

### 5-2. Flexbox와 Grid는 무엇이 다르고, 각각 어디에 왜 썼나요?

- **Flexbox = 한 방향(1차원) 정렬.** 가로 한 줄 또는 세로 한 줄에 놓고 남는 공간을 나눌 때 씁니다.
- **Grid = 행과 열(2차원) 배치.** 가로·세로 줄을 함께 맞춰야 할 때 씁니다.

| 쓴 곳 | 방식 | 이유 |
| --- | --- | --- |
| 네비게이션 `.navbar` | Flexbox | 로고는 왼쪽, 메뉴·버튼은 오른쪽. 한 줄 정렬이면 충분 |
| 모바일 메뉴 `.nav-menu` | Flexbox (`column` → 768px부터 `row`) | 방향만 바꾸면 세로 메뉴 ↔ 가로 메뉴 |
| 언어 필터 `.project-filters` | Flexbox + `flex-wrap` | 버튼 수가 데이터에 따라 바뀌므로 넘치면 다음 줄로 |
| 폼 `.contact-form`, `.form-field` | Flexbox (`column`) | 라벨 → 입력 → 에러 문구를 세로로 쌓고 `gap`으로 간격 |
| Hero `.hero__inner` | Grid | 모바일은 한 칸(글 → 카드), 1024px부터 `1.4fr 1fr` 두 칸 |
| 프로젝트 카드 `.projects-grid` | Grid `auto-fit` + `minmax` | 미디어 쿼리 없이 화면 폭에 따라 1 → 2 → 3열 |
| About, Skills, Contact | Grid | 768/1024px에서 "왼쪽 고정 폭 + 오른쪽 나머지" 두 칸 |

```css
/* css/style.css — 네비게이션: 한 줄 정렬 */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: 100%;
}

/* css/style.css — 카드: 칸 수를 브라우저가 계산 */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: var(--space-5);
}
```

`minmax(300px, 1fr)`은 "카드는 최소 300px, 남는 공간은 똑같이 나눔"이고, `auto-fit`은 "들어가는 만큼 칸을 만듦"입니다. `min(100%, 300px)`은 300px보다 좁은 화면에서 카드가 화면 밖으로 넘치지 않게 합니다. 1280px 화면에서는 3열, 375px에서는 1열이 됩니다.

### 5-3. querySelector → addEventListener 흐름을 설명해 주세요.

1. `querySelector`로 요소를 **한 번** 찾아 `const`에 담습니다(`js/main.js` 1절).
2. `addEventListener('click', 함수)`로 "이 일이 생기면 이 함수를 실행해"라고 등록합니다.
3. 함수 안에서 상태를 바꾸고, 화면(클래스·속성·글자)을 그 상태에 맞게 바꿉니다.

HTML에 `onclick="..."`을 쓰지 않으므로 HTML은 구조, JS는 동작으로 역할이 나뉩니다.

**예 1: 햄버거 메뉴** (`js/main.js` 1절, 3절)

```js
const navMenu = document.querySelector('#nav-menu');
const hamburger = document.querySelector('#hamburger');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  syncMenuAria();
});
```

`.active`가 붙으면 CSS의 `.nav-menu.active`가 메뉴를 펼치고, `syncMenuAria()`가 `aria-expanded`를 `true`/`false`로 맞춥니다.

**예 2: 다크 모드 버튼** (`js/main.js` 2절)

```js
const themeToggle = document.querySelector('#theme-toggle');

themeToggle.addEventListener('click', () => {
  setTheme(themeState.theme === 'dark' ? 'light' : 'dark');
});
```

**이벤트 위임**: Projects의 "다시 시도"·"전체 보기" 버튼은 다시 그릴 때마다 새로 만들어지므로, 버튼마다 리스너를 거는 대신 늘 그 자리에 있는 부모 `#projects-status`에 한 번만 겁니다.

```js
projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="retry"]')) {
    fetchProjects();
    return;
  }
  const showAll = event.target.closest('[data-filter]');
  if (showAll) setProjectsState({ activeLanguage: ALL_LANGUAGES });
});
```

### 5-4. 화살표 함수, 구조분해 할당, map/filter/forEach는 왜 필요하고 어디에 썼나요?

**화살표 함수**: `function` 키워드보다 짧고, 콜백(이벤트 핸들러, 배열 메서드 안의 함수)을 한눈에 읽기 쉽습니다. 이 프로젝트의 함수는 모두 화살표 함수입니다.

```js
// js/main.js 2절 — 한 줄짜리 함수는 return 없이 값을 돌려줌
const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');
```

**구조분해 할당**: 객체에서 필요한 값만 이름을 붙여 꺼냅니다. GitHub 응답에는 값이 수십 개 있지만 카드에 필요한 8개만 꺼내고, `html_url: url`처럼 이름도 바꿉니다.

```js
// js/main.js 7절 — toProject
const toProject = ({
  name,
  description,
  html_url: url,
  homepage,
  language,
  stargazers_count: stars,
  forks_count: forks,
  pushed_at: pushedAt,
}) => ({
```

다른 곳: `const { status, repos, errorMessage, activeLanguage } = projectsState;`(`renderProjects`), `entries.forEach(({ isIntersecting, target }) => ...)`(Intersection Observer), `({ matches }) => ...`(시스템 테마 `change`).

**map / filter / forEach**: `for` 반복문과 인덱스 변수 없이 "무엇을 할지"만 적습니다. 원본 배열을 바꾸지 않아 실수가 줄어듭니다.

```js
// js/main.js 7절 — fetchProjects: 거르고 → 정렬하고 → 모양 바꾸기
const repos = data
  .filter(({ fork }) => !fork) // 직접 만든 저장소만
  .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
  .map(toProject); // 개수 제한(maxProjects)은 언어 필터를 적용한 뒤 render에서 한다

// renderProjects — 데이터 배열 → 카드 HTML 문자열 배열 → 하나로 합치기
projectsGrid.innerHTML = visible.map((repo, index) => createProjectCard(repo, index)).join('');
```

| 메서드 | 쓴 곳 |
| --- | --- |
| `filter` | 포크 제외(`fetchProjects`), 언어 필터(`filterByLanguage`), 언어 목록에서 빈 값 제외(`getLanguages`) |
| `map` | 응답 → 프로젝트 객체(`toProject`), 프로젝트 → 카드 HTML, 언어 → 필터 버튼 HTML |
| `forEach` | 앵커 링크마다 리스너 걸기(4절), `.reveal` 요소 관찰(`observeReveal`), 폼 칸 3개 검사(`submit`) |
| `find` | 첫 번째 에러 칸 찾아 포커스(`submit`), 필터 버튼 포커스 되돌리기 |

### 5-5. fetch + async/await, try/catch로 로딩/성공/에러/빈 상태를 어떻게 보여 주나요?

`fetchProjects()`(`js/main.js` 7절)의 흐름입니다.

1. 시작하자마자 `status: 'loading'`으로 바꿔 로딩 화면을 그립니다.
2. `await fetch(...)`로 응답을 기다립니다. `await`는 코드를 위에서 아래로 읽히게 해 줍니다(`.then()` 사슬 없음).
3. `response.ok`가 아니면(403, 404 등) **직접 `throw`** 해서 `catch` 하나로 모든 실패를 모읍니다. `fetch`는 404여도 에러를 던지지 않기 때문입니다.
4. 성공하면 저장소가 있으면 `'success'`, 0개면 `'empty'`.
5. `catch`에서 `TypeError`(네트워크 끊김)와 HTTP 오류를 나눠 안내 문구를 만들고 `'error'`.

```js
const fetchProjects = async () => {
  setProjectsState({ status: 'loading', errorMessage: '' });

  try {
    const endpoint = `https://api.github.com/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=100`;
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (!response.ok) {
      throw createResponseError(response);
    }
    ...
    setProjectsState({ status: repos.length > 0 ? 'success' : 'empty', repos });
  } catch (error) {
```

**403(요청 한도 초과)**: GitHub API는 로그인 없이 시간당 60회만 부를 수 있습니다. `createResponseError()`가 응답 헤더 `x-ratelimit-reset`(한도가 풀리는 시각)으로 남은 분을 계산해 "약 25분 뒤에 다시 시도해 주세요"처럼 알려 줍니다.

```js
if (response.status === 403 || response.status === 429) {
  if (remaining === '0' && resetAt) {
    const minutes = Math.max(1, Math.ceil((resetAt * 1000 - Date.now()) / 60000));
    return new Error(`GitHub API 요청 한도(시간당 60회)를 넘었습니다. 약 ${minutes}분 뒤에 다시 시도해 주세요.`);
  }
```

| 상태 | 화면 | 스크린샷 |
| --- | --- | --- |
| `loading` | 뒤뚱뒤뚱 걷는 하프물범 + "프로젝트를 불러오는 중..." + 섹션에 `aria-busy="true"` | ![로딩 상태: 걷는 하프물범](screenshots/state-loading.png) |
| `success` | 카드 최대 12개 + 언어 필터 버튼 | ![성공: 카드 목록](screenshots/projects.png) |
| `error` (403) | 고개를 갸웃하는 걱정 얼굴 하프물범 + 남은 시간 안내 + **다시 시도** | ![에러 상태: 궁금한 하프물범과 다시 시도 버튼](screenshots/state-error.png) |
| `empty` | 빼꼼 내다보는 하프물범 + "표시할 프로젝트가 없습니다" | ![빈 상태: 빼꼼 하프물범](screenshots/state-empty.png) |

그 밖의 실패: 404는 "사용자를 찾을 수 없습니다", 네트워크 끊김은 "인터넷 연결을 확인해 주세요". 모두 **다시 시도** 버튼이 있습니다.

### 5-6. 이벤트 → 상태 변경 → DOM 업데이트 흐름을 설명해 주세요.

이 사이트의 모든 기능은 같은 모양입니다. **이벤트가 DOM을 직접 고치지 않고, 상태 객체만 바꾼 뒤 render 함수가 상태를 보고 화면을 그립니다.** 그래서 "지금 화면이 왜 이렇게 보이지?"의 답은 항상 상태 객체 하나에 있습니다.

**흐름 1: 다크 모드** (`js/main.js` 2절)

```
버튼 click ──▶ setTheme('dark') ──▶ themeState.theme = 'dark'
                                   + localStorage 저장
                                        │
                                        ▼
                               renderTheme(): <html data-theme="dark">,
                               aria-pressed="true" → CSS 변수가 바뀌어 전체 색 변경
```

```js
const renderTheme = () => {
  const { theme } = themeState;
  const isDark = theme === 'dark';

  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};
```

**흐름 2: GitHub API** (`js/main.js` 7절)

```
페이지 로드 / 다시 시도 click ──▶ fetchProjects()
   ──▶ projectsState.status = 'loading' ──▶ renderProjects(): 걷는 하프물범
   ──▶ await fetch ──▶ status = 'success' | 'empty' | 'error'
   ──▶ renderProjects(): switch(status)로 카드 / 빈 상태 / 에러 중 하나를 그림
```

모든 상태 변경은 `setProjectsState()` 한 곳을 지나며, 바꾼 뒤 항상 `renderProjects()`를 부릅니다.

```js
const setProjectsState = (nextState) => {
  projectsState = { ...projectsState, ...nextState };
  renderProjects();
};
```

**흐름 3: 문의 폼 유효성** (`js/main.js` 8절)

```
input / focusout ──▶ formState.values·touched 변경 ──▶ validateField() → formState.errors
                                                          │
                                                          ▼
                                     renderField(): 에러 문구, 빨강/초록 테두리, aria-invalid
submit ──▶ preventDefault ──▶ 3칸 모두 검사 ──▶ 통과하면 sending=true → renderSubmitState()
       ──▶ Formspree fetch ──▶ submitted=true → renderFormSuccess() (뛰는 하프물범)
```

**흐름 4: 언어 필터** (`js/main.js` 7절)

```
필터 버튼 click ──▶ setProjectsState({ activeLanguage: 'Python' })
   ──▶ renderProjects(): filterByLanguage(repos, 'Python') 결과로
       카드, 버튼의 aria-pressed, 안내 문구("Python 저장소 6개를 보여 줍니다.")를 다시 그림
```

그 밖에 타이핑 효과(타이머 → `typingState` → `renderTyping()`), 스크롤(scroll → `scrollY` → `renderScrollState()`), 햄버거(click → `.active` → `aria-expanded`)도 같은 모양입니다.

**React와의 연결**: React에서는 `const [theme, setTheme] = useState('light')`로 상태를 만들고, `setTheme`을 부르면 React가 컴포넌트 함수를 다시 실행해 화면을 그립니다. 이 사이트의 `themeState` + `setTheme()` + `renderTheme()`이 바로 그 일을 손으로 한 것입니다. 차이는 React는 바뀐 부분만 찾아 고치는 일(가상 DOM 비교)을 대신 해 주지만, 여기서는 render 함수가 `innerHTML`이나 `classList`로 직접 고친다는 점입니다. 이 흐름을 먼저 손으로 짜 보면 React의 "상태가 바뀌면 화면이 따라온다"가 왜 편한지 알 수 있습니다.

---

## 6. 인터랙션별 설명

모든 기준값은 `js/main.js` 맨 위 `CONFIG`에 있습니다.

```js
const CONFIG = {
  githubUsername: 'dbdlf',
  navScrollThreshold: 60, // 이 높이(px) 이상 스크롤하면 네비게이션 배경이 바뀐다
  scrollTopThreshold: 300, // 이 높이(px) 이상 스크롤하면 맨 위로 버튼이 나타난다
  revealThreshold: 0.2, // 요소가 20% 보이면 스크롤 애니메이션을 시작한다
  maxProjects: 12, // Projects 섹션에 보여 줄 최대 카드 수
  themeStorageKey: 'portfolio-theme',
  typingSpeed: 95, // 타이핑 효과: 글자 하나를 치는 간격(ms)
  deletingSpeed: 45, // 타이핑 효과: 글자 하나를 지우는 간격(ms)
  typingHold: 1800, // 타이핑 효과: 문장을 다 친 뒤 멈춰 있는 시간(ms)
};
```

### 6-1. 햄버거 메뉴

- 768px 미만에서만 보입니다. 누르면 `navMenu.classList.toggle('active')`로 메뉴가 펼쳐지고 버튼은 X 모양이 됩니다(코드는 5-3 참고).
- `aria-expanded`와 `aria-label`("메뉴 열기"/"메뉴 닫기")을 함께 바꿉니다.
- **Esc** 키, 메뉴 바깥 클릭, 메뉴 링크 클릭, 화면이 768px 이상으로 넓어질 때 자동으로 닫힙니다.

### 6-2. 부드러운 스크롤

`#`으로 시작하는 링크를 누르면 기본 동작(순간 이동)을 `preventDefault()`로 막고 `scrollIntoView`로 부드럽게 이동합니다. 주소창에는 `history.pushState`로 `#contact`처럼 남기고, 모바일 메뉴는 닫습니다. 고정 헤더에 제목이 가려지지 않도록 `html`에 CSS `scroll-padding-top: var(--header-height)`를 줬습니다.

```js
document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = targetId.length > 1 ? document.querySelector(targetId) : null;
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
    history.pushState(null, '', targetId);
    closeMenu();
  });
});
```

### 6-3. 맨 위로 버튼 — 기준 **300px**

스크롤이 **300px 이상**이면 버튼에 `.show`가 붙어 나타납니다(299px에서는 숨김). 누르면 `window.scrollTo({ top: 0, behavior: 'smooth' })`. 버튼 안에는 40px용 하프물범 얼굴(얼굴 + 종이배 모자)과 작은 위쪽 화살표가 있습니다.

### 6-4. 네비게이션 배경 변경 — 기준 **60px**

스크롤이 **60px 이상**이면 헤더에 `.scrolled`가 붙어 반투명 배경, 흐림 효과, 그림자가 생깁니다(59px에서는 투명). 6-3과 같은 함수가 처리합니다.

```js
const renderScrollState = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= CONFIG.navScrollThreshold);
  scrollTopButton.classList.toggle('show', scrollY >= CONFIG.scrollTopThreshold);
  scrollTicking = false;
};
```

`scroll` 이벤트는 1초에 수십 번 일어나므로 `requestAnimationFrame`으로 한 프레임에 한 번만 그립니다(`scrollTicking` 깃발).

### 6-5. 다크 모드 + localStorage + prefers-color-scheme 우선순위

처음 테마를 정하는 순서입니다.

1. **localStorage에 저장된 선택**(`portfolio-theme` = `light`/`dark`)이 있으면 그것을 씁니다. → `source: 'user'`
2. 없으면 **운영체제 설정**(`prefers-color-scheme`)을 따릅니다. → `source: 'system'`
3. `source`가 `'system'`인 동안에는 운영체제 설정이 바뀌면(`change` 이벤트) 바로 따라갑니다.
4. 버튼을 누르면 그 선택을 저장하고 `source: 'user'`가 되어, 그 뒤로는 운영체제 설정보다 우선합니다.

```js
const themeState = {
  theme: hasSavedTheme ? savedTheme : getSystemTheme(),
  source: hasSavedTheme ? 'user' : 'system', // 'user'(버튼으로 고름) | 'system'(시스템 설정을 따름)
};

// 사용자가 아직 직접 고르지 않았다면 시스템 설정이 바뀔 때 따라간다
systemDarkQuery.addEventListener('change', ({ matches }) => {
  if (themeState.source === 'system') setTheme(matches ? 'dark' : 'light', 'system');
});
```

다크 모드에서는 Hero의 하프물범이 '인사' 자세 대신 종이배 안에서 자는 '잠' 자세로 바뀝니다. 이것도 CSS의 `[data-theme="dark"] .seal--hello { display: none; }` 규칙만으로 처리합니다.

### 6-6. Intersection Observer — threshold **0.2**

`.reveal`이 붙은 요소가 화면에 **20%** 보이면 `.is-visible`을 붙여 아래에서 위로 떠오르게 하고, 한 번 나타난 요소는 `unobserve`로 관찰을 멈춥니다.

**0.2를 고른 이유**: 0이면 요소 끝이 1px만 보여도 애니메이션이 시작돼 사용자가 보기 전에 끝나 버리고, 0.5 이상이면 키가 큰 요소(프로젝트 목록, 긴 카드)가 화면에 절반 넘게 들어올 때까지 빈칸으로 보입니다. 20%는 "보이기 시작했다"를 확실히 느낄 때 시작하면서도 긴 요소가 늦게 뜨지 않는 값입니다.

```js
const revealObserver =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            target.classList.add('is-visible');
            observer.unobserve(target); // 한 번 나타나면 더 볼 필요가 없다
          });
        },
        { threshold: CONFIG.revealThreshold },
      )
    : null;
```

Intersection Observer가 없는 브라우저나 JavaScript가 꺼진 환경(`@media (scripting: none)`), 움직임 줄이기 설정에서는 처음부터 보이게 합니다.

### 6-7. 폼 검증 규칙과 에러 표시

| 칸 | 규칙 | 안내 문구 |
| --- | --- | --- |
| 이름 | 필수, 2자 이상 | "이름을 입력해 주세요." / "이름은 2자 이상 입력해 주세요." |
| 이메일 | 필수, `EMAIL_PATTERN`(`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`) | "이메일을 입력해 주세요." / "이메일 형식이 올바르지 않습니다. 예: name@example.com" |
| 메시지 | 필수, 10자 이상(최대 500자, 글자 수 표시) | "메시지를 입력해 주세요." / "메시지는 10자 이상 입력해 주세요. (지금 N자)" |

- **언제 보여 주나**: 처음 입력하는 중에는 잔소리하지 않고, 칸을 벗어날 때(`focusout`) 처음 검사합니다. 한 번 건드린 칸은 입력할 때마다(`input`) 바로 다시 검사해 고치는 즉시 에러가 사라집니다.
- **보내기를 누르면**: 세 칸을 모두 검사하고, 틀린 칸이 있으면 첫 번째 틀린 칸으로 포커스를 옮기고 전송하지 않습니다.
- **어떻게 보여 주나**: 칸 바로 아래 빨간 문구(`aria-live="polite"`로 스크린 리더도 읽음) + 빨간 테두리(`.is-invalid`) + `aria-invalid="true"`. 맞으면 초록 테두리(`.is-valid`).

![폼 에러: 입력 칸 아래 빨간 안내 문구](screenshots/form-error.png)

### 6-8. Formspree 전송 흐름

```
submit ──▶ preventDefault() ──▶ 검사 통과
   ──▶ sending = true: 버튼 "보내는 중..." + 비활성 (두 번 보내기 방지)
   ──▶ fetch POST https://formspree.io/f/mjyrpbry (FormData, Accept: application/json)
   ──▶ 성공: 입력값 비우기 + 뛰는 하프물범 + "○○님, 메시지를 보냈습니다…"
   ──▶ 실패: Formspree가 돌려준 오류 문구(예: "should be an email") 또는 네트워크 안내를
             버튼 아래 빨간 상자에 표시, 입력값은 그대로 두고 버튼 다시 켬
```

```js
const sendToFormspree = async () => {
  const formData = new FormData(contactForm);
  formData.append('_subject', `포트폴리오 문의: ${formData.get('name')}`); // 받은 메일의 제목
  const response = await fetch(`https://formspree.io/f/${encodeURIComponent(FORMSPREE_FORM_ID)}`, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const reason = Array.isArray(data.errors) ? data.errors.map(({ message }) => message).join(' ') : '';
    throw new Error(reason || `메시지를 보내지 못했습니다. (HTTP ${response.status})`);
  }
};
```

- 폼 ID `mjyrpbry`는 브라우저에 그대로 보이는 공개 값입니다(비밀값 아님). 받는 메일 주소는 Formspree 계정에만 있습니다.
- `Accept: application/json`을 주면 Formspree가 감사 페이지로 이동시키지 않고 JSON으로 결과만 돌려줍니다.
- JavaScript가 꺼져 있어도 보낼 수 있게 `<form action="https://formspree.io/f/mjyrpbry" method="POST">`도 적어 두었습니다.
- `FORMSPREE_FORM_ID`를 빈 문자열로 두면 실제 전송 없이 "데모 폼이라 실제로 전송되지는 않습니다" 메시지만 보여 줍니다.

![폼 성공: 뛰는 하프물범과 성공 메시지](screenshots/form-success.png)

### 6-9. 타이핑 효과

- 문장 3개(`TYPING_PHRASES`: "AI Engineer, in progress." 등)를 글자당 **95ms**로 치고, 다 치면 **1800ms** 멈춘 뒤 글자당 **45ms**로 지우고 다음 문장으로 넘어갑니다.
- 흐름: `setTimeout` 타이머 → `typingState`(몇 번째 문장, 몇 글자, 지우는 중인지) 변경 → `renderTyping()`이 `textContent` 변경.
- 화면 글은 `aria-hidden="true"`이고, 같은 문장을 `.visually-hidden`으로 한 번에 넣어 스크린 리더가 글자 하나하나를 읽지 않게 했습니다.
- 줄 높이(`min-height`)를 잡아 두어 글자 수가 바뀌어도 아래 내용이 흔들리지 않습니다. 움직임 줄이기 설정이면 첫 문장을 다 보여 주고 멈춥니다.

```js
const renderTyping = () => {
  const { phraseIndex, charCount } = typingState;
  typingText.textContent = TYPING_PHRASES[phraseIndex].slice(0, charCount);
};
```

### 6-10. 언어 필터

- 버튼은 HTML에 미리 적지 않고 받은 저장소의 `language`로 만듭니다(`new Set`으로 중복 제거 → 저장소 수가 많은 순). 첫 버튼은 항상 "전체"입니다. 지금은 "전체 15 / Python 6 / JavaScript 2 / C++ 1 / CSS 1 / Dockerfile 1"이 나옵니다.
- 누르면 `activeLanguage`만 바꾸고 `renderProjects()`가 다시 그립니다. 고른 버튼은 `aria-pressed="true"`이고, 다시 그린 뒤에도 키보드 포커스가 같은 버튼에 남습니다.
- 언어가 비어 있는 저장소는 "전체"에서만 보입니다. 고른 언어의 저장소가 없으면 빼꼼 하프물범 빈 상태와 **전체 보기** 버튼을 보여 줍니다.

```js
// 현재 필터에 맞는 저장소만 filter()로 고른다
const filterByLanguage = (repos, activeLanguage) =>
  activeLanguage === ALL_LANGUAGES ? repos : repos.filter(({ language }) => language === activeLanguage);
```

| 전체 | Python만 | 결과 없음 |
| --- | --- | --- |
| ![전체 카드와 필터 버튼](screenshots/projects.png) | ![Python 필터 결과](screenshots/projects-filter.png) | ![필터 결과가 없을 때 빈 상태와 전체 보기 버튼](screenshots/projects-filter-empty.png) |

---

## 7. 반응형 설계

**모바일 퍼스트**: 기본 CSS는 375px 같은 좁은 화면 기준(한 칸 배치, 햄버거 메뉴)이고, `@media (min-width: 768px)`와 `@media (min-width: 1024px)`에서 넓은 화면용 규칙만 **덧붙입니다**. 작은 화면이 쓸데없는 규칙을 받아 덮어쓰는 일이 없고, 휴대폰 사용자가 가장 가벼운 규칙만 받습니다.

| 너비 | 바뀌는 것 |
| --- | --- |
| 기본 (768px 미만) | 햄버거 메뉴(세로로 펼침), Hero는 글 → "요즘의 나" 카드 순서로 쌓기, About·Skills·Contact 한 칸, 카드 1열, 제목 크기 `clamp()` |
| **768px 이상** (태블릿) | 햄버거 숨김 + 메뉴를 가로로(밑줄 hover), 제목·섹션 여백 커짐, About은 `240px 1fr` 두 칸, Skills는 `240px 1fr`, 푸터 아래 줄 가로 정렬, 카드는 `auto-fit`으로 2열 |
| **1024px 이상** (데스크톱) | 헤더 높이 72px, Hero가 `1.4fr 1fr` 두 칸(글 + 기울어진 카드), Hero 하프물범 144px로 커짐, About `320px 1fr`, 로드맵이 세로 → 가로 타임라인, Skills `300px 1fr`, Contact 두 칸, 카드 3열 |

카드 칸 수만은 미디어 쿼리 없이 Grid `auto-fit` + `minmax`가 화면 폭으로 계산합니다(5-2 참고).

| 모바일 375px | 태블릿 785px | 데스크톱 1265px |
| --- | --- | --- |
| ![모바일 화면](screenshots/mobile.png) | ![태블릿 화면](screenshots/tablet.png) | ![데스크톱 화면](screenshots/desktop.png) |

---

## 8. 코드 규칙 준수와 확인 방법

| 규칙 | 지킨 방법 | 확인 명령 (저장소 폴더에서, 결과가 없어야 통과) |
| --- | --- | --- |
| `const`/`let`만 | 바뀌지 않는 값은 `const`, 바뀌는 값(`projectsState`, `scrollTicking`)만 `let` | `grep -nE "\bvar\s" js/main.js` |
| `onclick` 없음 | 모든 이벤트는 `addEventListener` | `grep -n "onclick" index.html js/main.js` |
| 인라인 `style=""` 없음 | 언어 색 점도 `data-lang` 속성 + CSS 선택자(`.lang-dot[data-lang="Python"]`)로 | `grep -n 'style="' index.html js/main.js` |
| `defer` | `<script src="js/main.js" defer></script>` | `grep -n "<script" index.html` (`defer`가 보여야 함) |
| CSS 변수 + `[data-theme="dark"]` | 색은 모두 `var(--color-*)`, `var(--seal-*)`. 다크 모드는 같은 이름에 다른 값 | `grep -n "data-theme" css/style.css` |
| 외부 라이브러리 없음 | `<link>`는 `css/style.css`와 Google Fonts뿐 | `grep -n "<script\|<link" index.html` |

Windows PowerShell에는 `grep`이 없으므로 Git Bash에서 실행하거나, PowerShell에서는 `Select-String`을 씁니다.

```powershell
Select-String -Path js\main.js -Pattern '\bvar\s'
Select-String -Path index.html, js\main.js -Pattern 'onclick', 'style="'
```

macOS / Linux 터미널에서는 위의 `grep` 명령을 그대로 쓰면 됩니다.

```css
/* css/style.css — 라이트 기본값과 다크 값: JS는 data-theme 속성 하나만 바꾼다 */
:root {
  --color-bg: #e3e6ef;
  --color-text: #1b2236;
  --color-primary: #1e2a4a;
}

[data-theme="dark"] {
  --color-bg: #0f1524;
  --color-text: #f3eee2;
  --color-primary: #f2e6c9;
}
```

(위 블록은 실제 변수 중 세 개만 골라 보인 것입니다. 전체 목록은 `css/style.css` 1·2절에 있습니다.)

---

## 9. 접근성과 디자인 결정

### 9-1. 접근성

- **alt**: 내용이 있는 이미지(프로필 그림)에는 "임유정의 프로필 일러스트: 책과 노트북을 앞에 두고 웃고 있는 사람"처럼 무엇이 보이는지 적었습니다.
- **label for ↔ id**: 폼 칸 3개 모두 `<label for="email">` ↔ `<input id="email">`로 연결해, 라벨을 눌러도 칸에 포커스가 가고 스크린 리더가 칸 이름을 읽습니다.
- **aria 속성**
  - 햄버거: `aria-controls="nav-menu"`, `aria-expanded`, 열림/닫힘에 따라 바뀌는 `aria-label`
  - 다크 모드 버튼: `aria-pressed`, "다크 모드로 전환"/"라이트 모드로 전환"
  - 필터 버튼: `aria-pressed`, 묶음에 `role="group"` + `aria-label="언어별 프로젝트 필터"`
  - Projects: 로딩 중 `aria-busy="true"`, 상태 문구 영역 `aria-live="polite"`, 에러는 `role="alert"`
  - 폼: `aria-invalid`, `aria-describedby`(에러 문구·글자 수 연결), 성공 `role="status"`, 전송 실패 `role="alert"`
  - 섹션: `aria-labelledby`로 제목과 연결
- **키보드**: "본문으로 건너뛰기" 링크, 모든 버튼에 `:focus-visible` 테두리, Esc로 메뉴 닫기, 필터를 다시 그려도 포커스 유지.
- **움직임 줄이기**: 운영체제에서 "애니메이션 줄이기"를 켜면 `@media (prefers-reduced-motion: reduce)`가 모든 애니메이션·트랜지션을 사실상 0으로 만들고, 부드러운 스크롤도 순간 이동으로 바꾸고, 타이핑 효과도 멈춥니다.

### 9-2. 색 대비 (WCAG AA)

본문 글자는 4.5:1 이상이어야 합니다. 직접 계산한 값입니다.

| 조합 | 라이트 | 다크 |
| --- | --- | --- |
| 본문 글자 / 배경 | 12.7 : 1 | 15.7 : 1 |
| 본문 글자 / 카드 | 11.2 : 1 | 13.8 : 1 |
| 흐린 글자 / 배경 | 6.7 : 1 | 8.9 : 1 |
| 흐린 글자 / 카드 | 6.0 : 1 | 7.8 : 1 |
| 버튼·선택된 필터 글자 / 버튼 | 12.5 : 1 | 13.8 : 1 |
| 포인트 색 / 카드 | 10.0 : 1 | 12.9 : 1 |
| "배우는 중" 태그 글자 / 태그 배경 | 5.7 : 1 | 6.4 : 1 |
| 에러 글자 / 카드 | 5.5 : 1 | 7.8 : 1 |
| 성공 메시지 글자 / 성공 배경 | 5.4 : 1 | 7.3 : 1 |
| 푸터 글자 / 푸터 배경 | 14.0 : 1 | 16.5 : 1 |

모두 4.5:1 이상입니다.

### 9-3. 캐릭터를 장식으로 처리한 이유

- 하프물범은 모두 `aria-hidden="true"`입니다. 상태의 **의미는 옆의 글**("프로젝트를 불러오는 중...", "표시할 프로젝트가 없습니다")이 전달하고, 그림은 분위기를 더할 뿐입니다. 그림까지 읽히면 스크린 리더 사용자는 같은 내용을 두 번 듣게 됩니다.
- 그래서 그림이 안 보이거나 불러오지 못해도 기능은 그대로입니다.

### 9-4. 캐릭터를 그린 방법

- **SVG 스프라이트**: `index.html` 맨 위의 숨긴 `<svg class="sprite">`에 자세별 `<symbol>`(`seal-hello`, `seal-sleep`, `seal-work`, `seal-walk`, `seal-curious`, `seal-peek`, `seal-jump`, `seal-face`)과 모자(`seal-hat`)를 넣고, 쓰는 곳에서 `<use href="#seal-walk">`로 불러옵니다. 같은 그림을 여러 번 복사하지 않아 HTML이 짧습니다.
- **모자는 따로**: 모자를 자세마다 다른 위치·기울기로 얹고, 감싼 `<g class="seal__hat">`에 CSS 애니메이션(`hat-wiggle`)을 걸어 모자만 까딱이게 했습니다. JS가 그리는 상태 UI는 `createSeal({ pose, className })`이 자세 이름과 `SEAL_HATS`(자세별 모자 위치)로 같은 부품을 조립합니다.
- **색은 변수로**: 부품에는 클래스(`.s-skin`, `.s-shade`, `.s-hat`, `.s-facet`, `.s-fold` 등)만 있고 색은 `--seal-*` 변수에서 옵니다. 다크 모드에서는 남색 외곽선·모자가 밤 배경에 묻히지 않게 `--seal-halo`로 크림색 테두리 빛을 살짝 두릅니다.
- **파비콘**: `images/favicon.svg`는 외부 CSS를 읽을 수 없으므로 같은 얼굴 그림을 색 값을 직접 넣어 따로 그렸습니다.

```js
// js/main.js 7절 — 자세 하나에 종이배 모자를 얹어 조립
const createSeal = ({ pose, className = '' }) => {
  const [x, y, width, angle, cx, cy] = SEAL_HATS[pose];
  return `
    <svg class="seal ${className}" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <use href="#seal-${pose}" width="160" height="160"/>
      <g transform="rotate(${angle} ${cx} ${cy})">
        <g class="seal__hat"><use href="#seal-hat" x="${x}" y="${y}" width="${width}" height="${(width * 82) / 128}"/></g>
      </g>
    </svg>`;
};
```

---

## 10. 트러블슈팅과 배운 점

| 겪은 문제 | 원인 | 해결 |
| --- | --- | --- |
| 개발 중 Projects가 갑자기 에러가 됨 | GitHub API는 로그인 없이 **시간당 60회**. 저장할 때마다 새로고침되는 Live Server로 금방 넘음 | 403 응답의 `x-ratelimit-reset` 헤더로 남은 시간을 계산해 안내하고 **다시 시도** 버튼을 둠. 로딩·에러·빈 상태를 시험할 때는 브라우저에서 `fetch`를 가짜 응답으로 바꿔 실제 호출을 아낌 |
| 404인데 `catch`로 안 들어감 | `fetch`는 네트워크가 끊겼을 때만 에러를 던지고, 404·403은 정상 응답으로 돌려줌 | `if (!response.ok) throw ...`로 직접 던져 `catch` 하나에서 처리 |
| 다시 시도 버튼을 눌러도 반응이 없음 | 상태가 바뀔 때마다 `innerHTML`로 버튼을 새로 그려서, 예전 버튼에 걸어 둔 리스너가 사라짐 | 늘 그 자리에 있는 부모 `#projects-status`에 한 번만 거는 **이벤트 위임** |
| 키보드로 필터를 고르면 포커스가 사라짐 | 필터 버튼도 다시 그려지기 때문 | 다시 그린 뒤 같은 `data-filter`의 버튼을 찾아 `focus()` |
| 저장소 설명에 `<`가 있으면 화면이 깨질 수 있음 | API 문자열을 그대로 `innerHTML`에 넣으면 HTML로 해석됨 | `escapeHTML()`로 `& < > " '`를 바꾼 뒤 넣음. 사용자 입력(이름)은 `textContent`로 |
| 고정 헤더가 섹션 제목을 가림 | 앵커 이동 시 섹션 맨 위가 화면 맨 위로 감 | `html`에 `scroll-padding-top: var(--header-height)` |
| 새로고침 직후 잠깐 밝은 화면이 보임 | 스크립트를 `defer`로 불러와 HTML을 다 읽은 뒤 테마를 적용하기 때문 | 과제 조건(`defer`)을 지키기 위한 선택으로 남겨 둠 |
| 다크 모드에서 하프물범 외곽선이 배경에 묻힘 | 남색 외곽선·모자와 남색 밤 배경이 비슷함 | `--seal-halo` 변수로 다크 모드에서만 크림색 테두리 빛을 두르고, 맨 위로 버튼은 크림색으로 |
| 하프물범 모자만 까딱이게 하고 싶었음 | SVG `transform` 속성과 CSS `transform`이 같은 요소에 있으면 CSS가 덮어씀 | 바깥 `<g>`에는 기울기(속성), 안쪽 `<g class="seal__hat">`에는 애니메이션(CSS)으로 나눔 |

**배운 점**

- "이벤트 → 상태 → render" 모양을 지키니, 기능이 늘어도 버그를 찾을 곳이 상태 객체 하나로 좁혀졌습니다.
- 성공 화면만 만들면 반쪽입니다. 로딩·에러·빈 상태를 먼저 정해 두니 사용자가 "멈췄나?"라고 느낄 틈이 없어졌습니다.
- CSS 변수로 색을 모아 두니 이번처럼 캐릭터와 전체 색 테마를 통째로 바꿀 때도 변수 값만 고치면 됐습니다.

---

## 11. 예상 질문과 답

**Q1. 왜 React 같은 라이브러리를 쓰지 않았나요?**
과제 조건이기도 하고, React가 대신 해 주는 일(상태가 바뀌면 화면 다시 그리기)을 먼저 손으로 해 보려는 목적입니다. 5-6절의 `setProjectsState()` → `renderProjects()`가 React의 `setState` → 다시 렌더링에 해당합니다.

**Q2. `innerHTML`은 위험하다던데 왜 썼나요?**
카드 12개처럼 여러 요소를 한 번에 그릴 때 템플릿 리터럴 + `innerHTML`이 가장 읽기 쉽습니다. 대신 API에서 온 글자는 모두 `escapeHTML()`을 거치고, 사용자가 입력한 이름은 `textContent`로만 넣어 스크립트 삽입을 막았습니다.

**Q3. GitHub API 한도를 넘으면 어떻게 되나요?**
403 응답을 받아 걱정하는 하프물범과 함께 "요청 한도(시간당 60회)를 넘었습니다. 약 N분 뒤에 다시 시도해 주세요."를 보여 줍니다. N은 응답 헤더 `x-ratelimit-reset`으로 계산합니다. **다시 시도** 버튼으로 다시 부를 수 있습니다.

**Q4. 다크 모드 선택과 운영체제 설정이 다르면 무엇이 이기나요?**
버튼으로 고른 선택(localStorage)이 이깁니다. 한 번도 고르지 않았을 때만 운영체제 설정을 따르고, 그동안은 설정이 바뀌면 바로 따라갑니다(6-5절).

**Q5. Intersection Observer를 쓰는 이유는? scroll 이벤트로 해도 되지 않나요?**
scroll 이벤트로 하면 스크롤할 때마다 모든 요소의 위치를 계산해야 해서 무겁습니다. Intersection Observer는 브라우저가 "화면에 들어왔을 때"만 알려 주고, 한 번 나타난 요소는 `unobserve`로 관찰을 멈춰 더 가볍습니다.

**Q6. 반응형에서 카드 칸 수는 어떻게 바뀌나요?**
미디어 쿼리 없이 `repeat(auto-fit, minmax(min(100%, 300px), 1fr))` 한 줄로 바뀝니다. 카드 하나가 최소 300px이 되도록 들어가는 만큼 칸을 만들어, 1280px에서는 3열, 800px에서는 2열, 375px에서는 1열입니다.

**Q7. 폼은 어떻게 실제로 메일을 보내나요? 서버가 없는데요.**
Formspree라는 서비스가 서버 역할을 합니다. 검사를 통과하면 `fetch`로 `https://formspree.io/f/mjyrpbry`에 POST하고, Formspree가 계정에 등록된 메일로 보내 줍니다. 폼 ID는 공개되어도 되는 값입니다.

**Q8. 하프물범 그림은 어디서 가져왔나요?**
주인이 직접 만든 캐릭터 시트를 보고 SVG 경로로 다시 그렸습니다. 자세별로 `<symbol>`을 만들어 `<use>`로 재사용하고, 색은 CSS 변수로 바꿉니다. 장식이라 `aria-hidden="true"`입니다(9-3, 9-4절).

---

## 12. 스크린샷 모음

| 데스크톱 | 데스크톱 (다크 모드: 종이배 안에서 잠든 하프물범) |
| --- | --- |
| ![데스크톱 화면: 요즘의 나 카드 위에서 앞지느러미를 흔드는 종이배 모자 하프물범](screenshots/desktop.png) | ![데스크톱 다크 모드: 종이배 안에서 잠든 하프물범](screenshots/desktop-dark.png) |

| 모바일 | 모바일 메뉴 열림 | 모바일 (다크 모드) | 모바일 메뉴 열림 (다크 모드) |
| --- | --- | --- | --- |
| ![모바일 화면](screenshots/mobile.png) | ![모바일 햄버거 메뉴 열림](screenshots/mobile-menu.png) | ![모바일 다크 모드](screenshots/mobile-dark.png) | ![모바일 다크 모드 햄버거 메뉴 열림](screenshots/mobile-menu-dark.png) |

| 태블릿 | About | 타이핑 효과 (치는 중) |
| --- | --- | --- |
| ![태블릿 화면](screenshots/tablet.png) | ![About: 프로필 그림 아래 엎드려 설계도를 보는 하프물범](screenshots/about.png) | ![Hero 소개 문장이 한 글자씩 쳐지는 중](screenshots/typing.png) |

| Projects (전체) | 언어 필터 (Python) | 고른 언어의 저장소가 없을 때 |
| --- | --- | --- |
| ![GitHub 저장소 카드 목록과 언어 필터 버튼](screenshots/projects.png) | ![Python 필터를 눌러 Python 저장소만 보이는 화면](screenshots/projects-filter.png) | ![필터 결과가 없을 때 빼꼼 하프물범과 전체 보기 버튼](screenshots/projects-filter-empty.png) |

| 로딩 상태 | 에러 상태 (403) | 빈 상태 |
| --- | --- | --- |
| ![로딩 상태: 뒤뚱뒤뚱 걷는 하프물범](screenshots/state-loading.png) | ![에러 상태: 고개를 갸웃하는 하프물범과 다시 시도 버튼](screenshots/state-error.png) | ![빈 상태: 빼꼼 내다보는 하프물범](screenshots/state-empty.png) |

| 폼 에러 | 폼 전송 성공 |
| --- | --- |
| ![폼 에러: 입력 칸 아래 빨간 안내 문구](screenshots/form-error.png) | ![폼 성공: 뛰는 하프물범과 성공 메시지](screenshots/form-success.png) |

Projects의 로딩·에러·빈·필터 상태와 폼 스크린샷은 API 호출 한도를 아끼고 시험 메일을 보내지 않으려고, 브라우저에서 `fetch`를 가짜 응답(응답 보류, 403, 빈 배열, 미리 한 번 받아 둔 실제 저장소 응답, Formspree 성공 응답)으로 바꿔서 찍었습니다.

---

## 13. 부록: 배포와 내 정보로 바꾸기

### GitHub Pages 배포

1. 저장소 **Settings → Pages → Build and deployment**에서 Source를 **Deploy from a branch**, Branch를 `main` / `/ (root)`로 저장합니다.
2. `main`에 푸시하면 1~2분 뒤 https://dbdlf.github.io/portfolio/ 에 반영됩니다.

모든 경로를 상대 경로(`css/style.css`, `images/...`)로 썼기 때문에 `/portfolio/` 같은 하위 경로에서도 그대로 동작합니다.

### 내 정보로 바꾸기

| 바꿀 것 | 위치 |
| --- | --- |
| GitHub 아이디 | `js/main.js`의 `CONFIG.githubUsername`, `index.html` 푸터의 GitHub 링크 |
| 이름·소개 문구 | `index.html`의 Hero("요즘의 나" 카드 포함), About, 로드맵, `<title>`, `<meta name="description">` |
| 기술 스택 | `index.html`의 Skills 섹션 `li.tag` (배우는 중이면 `tag--learning` 클래스 추가) |
| 프로필 이미지 | `images/profile.svg`를 바꾸거나 새 파일을 넣고 `img`의 `src`·`alt` 수정 |
| 색 | `css/style.css`의 `:root`, `[data-theme="dark"]` 변수 |
| 문의 폼 받는 곳 | `js/main.js` 맨 위 `FORMSPREE_FORM_ID`, `index.html`의 `<form action>` (formspree.io에서 New Form → 주소 `https://formspree.io/f/<폼 ID>`의 ID) |
| 타이핑 문장 | `js/main.js`의 `TYPING_PHRASES`와 `index.html` `.hero__role`의 숨긴 전체 문장 |
