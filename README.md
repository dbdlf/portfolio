# 임유정 포트폴리오

AI 엔지니어를 목표로 공부하는 임유정(GitHub `dbdlf`)의 자기소개 웹사이트입니다.
외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만들었고, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것이 목표입니다.

## 1. 개요

- 디자인 콘셉트: 하얀 아기 **하프 물범**이 사는 **얼음 바다**. 얼음처럼 맑은 배경에 명조체 제목, 포인트 색은 깊은 북극 파랑, 아주 조금 연분홍(다크 모드는 극야의 밤)
  - Hero: 큰 명조체 인사말 + 한 글자씩 쳐지는 소개 문장(타이핑 효과) + 오른쪽에 살짝 기울어진 "요즘의 나" 카드 + 흘러가는 키워드 띠
  - About: 색 블록을 겹친 프로필 그림, 로드맵 타임라인(모바일은 세로, 데스크톱은 가로)
  - Skills: 표처럼 줄지어 놓은 기술 목록, Projects: 언어 필터 버튼 + 큰 번호(01, 02…)가 붙은 카드
  - Footer: 좌우명 "Una."를 크게
  - 캐릭터 **하프 물범**: 하얗고 동그란 아기 하프 물범을 직접 SVG로 그려 곳곳에 두었습니다(아래 7-6 참고).
- 섹션: Hero, About(소개 + 로드맵), Skills, Projects(GitHub API), Contact(문의 폼), Footer
- 반응형: 모바일 퍼스트, 768px(태블릿)·1024px(데스크톱) 브레이크포인트
- 인터랙션: 햄버거 메뉴, 부드러운 스크롤, 맨 위로 버튼, 스크롤 시 네비게이션 배경 변경, 다크 모드(로컬스토리지 저장, 저장값이 없으면 시스템 설정을 따름), 스크롤 등장 애니메이션
- GitHub API로 공개 저장소를 불러와 카드로 렌더링하고, 로딩 / 성공 / 에러 / 빈 상태를 각각 UI로 보여 줌. 언어별 필터 버튼으로 거를 수 있음
- 문의 폼 유효성 검사(필수값, 이메일 형식, 메시지 10자 이상) 후 **Formspree로 실제 전송**

### 보너스 과제 (모두 구현)

| 보너스 | 구현 | 위치 |
| --- | --- | --- |
| 언어별 필터 버튼 | 불러온 저장소의 언어로 버튼을 만들고 `filter()`로 거릅니다. "전체" 버튼, `aria-pressed`, 키보드 사용 가능, 고른 언어의 저장소가 없으면 빈 상태 + "전체 보기" | `js/main.js` `getLanguages`·`filterByLanguage`·`renderFilters` |
| 타이핑 효과 | Hero 소개 문장 3개를 한 글자씩 치고 지우며 돌립니다. 스크린 리더에는 숨긴 전체 문장을 읽히고, 움직임 줄이기 설정이면 첫 문장을 바로 보여 줍니다 | `js/main.js` 3-1절, `index.html` `.hero__role` |
| Formspree 실제 전송 | 라이브러리 없이 `fetch` POST(`Accept: application/json`)로 보냅니다. 보내는 중 / 성공 / 실패 상태를 보여 주고, 실패하면 Formspree의 오류 문구를 띄운 뒤 버튼을 다시 켭니다 | `js/main.js` 맨 위 `FORMSPREE_FORM_ID`, `sendToFormspree` |
| 시스템 다크 모드 감지 | localStorage에 저장된 선택이 없으면 `prefers-color-scheme`을 따르고, 시스템 설정이 바뀌면(`change` 이벤트) 바로 따라갑니다. 버튼으로 고른 선택이 항상 우선입니다 | `js/main.js` 2절 |

## 2. 배포 URL

- 사이트: https://dbdlf.github.io/portfolio/
- 저장소: https://github.com/dbdlf/portfolio

## 3. 사용 기술

| 구분 | 내용 |
| --- | --- |
| 마크업 | HTML5 시맨틱 태그 (`header` `nav` `main` `section` `article` `footer` `figure` `dl`) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes) |
| 스크립트 | JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 스프레드, `map`/`filter`/`forEach`, `fetch` + `async/await`, Intersection Observer, localStorage) |
| API | GitHub REST API `GET https://api.github.com/users/dbdlf/repos`, Formspree `POST https://formspree.io/f/mjyrpbry` |
| 글꼴 | Google Fonts: Noto Serif KR(제목), Noto Sans KR(본문), Instrument Serif(영문 장식·"Una.") |
| 도구 | VS Code + Live Server, Chrome DevTools, GitHub Pages |

외부 라이브러리·프레임워크·아이콘 폰트는 쓰지 않았습니다(웹 폰트는 과제에서 허용). 아이콘은 인라인 SVG입니다.
Google Fonts를 불러오지 못해도 시스템 글꼴(맑은 고딕, 바탕, Georgia 등)로 대신 표시됩니다.

## 4. 실행 방법

### VS Code + Live Server (권장)

1. VS Code에서 이 폴더를 엽니다.
2. 확장 프로그램 **Live Server**(ritwickdey.LiveServer)를 설치합니다. 폴더를 열면 `.vscode/extensions.json` 때문에 설치 권유가 뜹니다.
3. `index.html`에서 마우스 오른쪽 → **Open with Live Server**. 저장할 때마다 브라우저가 새로고침됩니다.

### 명령어로 로컬 서버 띄우기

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

## 5. 폴더 구조

```
.
├── index.html          # 메인 페이지 (시맨틱 마크업 + 하프 물범 SVG 스프라이트)
├── css/
│   └── style.css       # 모든 스타일 (변수 → 기본 → 컴포넌트 → 반응형 순)
├── js/
│   └── main.js         # 모든 동작 (defer로 연결)
├── images/
│   ├── profile.svg     # 프로필 일러스트
│   └── favicon.svg
├── screenshots/        # README용 스크린샷
└── README.md
```

## 6. 기능별 기준값

`js/main.js` 맨 위 `CONFIG`에서 바꿀 수 있습니다.

| 항목 | 값 | 설명 |
| --- | --- | --- |
| 네비게이션 배경 변경 | **60px** | 스크롤이 60px 이상이면 헤더에 `.scrolled`가 붙어 배경·그림자가 생깁니다. |
| 맨 위로 버튼 표시 | **300px** | 스크롤이 300px 이상이면 버튼에 `.show`가 붙습니다. |
| 스크롤 애니메이션 threshold | **0.2** | 요소가 20% 보이면 `.is-visible`을 붙이고 관찰을 멈춥니다. |
| 프로젝트 카드 수 | 최대 12개 | 포크를 뺀 저장소를 스타 수 → 최근 푸시 순으로 정렬하고, 언어 필터를 적용한 뒤 12개까지 보여 줍니다. |
| 다크 모드 저장 키 | `portfolio-theme` | 버튼으로 고르면 localStorage에 `light` / `dark`로 저장합니다. 저장값이 없으면 시스템 설정(`prefers-color-scheme`)을 따릅니다. |
| 타이핑 속도 | 글자당 **95ms** | `CONFIG.typingSpeed` |
| 지우는 속도 | 글자당 **45ms** | `CONFIG.deletingSpeed` |
| 문장을 다 친 뒤 멈춤 | **1800ms** | `CONFIG.typingHold`. 문장 목록은 `TYPING_PHRASES` |
| Formspree 폼 ID | `mjyrpbry` | 맨 위 `FORMSPREE_FORM_ID`. 비우면 실제 전송 없이 데모 성공 메시지만 보여 줍니다. |

## 7. 설계 이유

### 7-1. 시맨틱 태그를 쓴 기준

- 페이지 전체에 한 번만 나오는 영역은 `header`(로고·메뉴), `main`(본문), `footer`(저작권·링크)로 나눴습니다.
- 메뉴 목록은 `nav` 안의 `ul`로 두어 "이것은 내비게이션"임을 스크린 리더와 검색 엔진이 알 수 있게 했습니다.
- 메뉴에서 이동하는 단위(About, Skills…)는 각각 제목(`h2`)을 가진 `section`입니다. `aria-labelledby`로 제목과 연결했습니다.
- 혼자 떼어 내도 의미가 통하는 덩어리(기술 카드, 프로젝트 카드)는 `article`입니다.
- 프로필 사진은 `figure`, "요즘의 나" 카드의 "전공: 인공지능" 같은 이름-값 쌍은 `dl/dt/dd`로 표현했습니다.
- `div`는 순수하게 배치만을 위한 곳(그리드 감싸기 등)에만 썼습니다.

### 7-2. Flexbox와 Grid를 고른 기준

- **Flexbox = 한 줄(1차원) 정렬.** 네비게이션처럼 "로고는 왼쪽, 메뉴는 오른쪽"으로 한 방향에 놓고 남는 공간을 나눌 때 씁니다. 태그 목록, 버튼 묶음, 카드 안의 세로 배치도 Flexbox입니다.
- **Grid = 행과 열(2차원) 배치.** 프로젝트 카드처럼 가로·세로 줄을 함께 맞춰야 할 때 씁니다.
  `grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr))` 한 줄로 화면 폭에 따라 1열 → 2열 → 3열이 자동으로 바뀌어 미디어 쿼리가 필요 없습니다.
  `min(100%, 300px)`은 아주 좁은 화면에서 카드가 화면 밖으로 넘치지 않게 합니다.

### 7-3. 모바일 퍼스트

기본 CSS는 모바일 기준(한 줄 배치, 햄버거 메뉴)이고 `@media (min-width: 768px)`, `@media (min-width: 1024px)`에서 넓은 화면용 규칙만 덧붙입니다. 작은 화면에 필요 없는 규칙을 덮어쓰는 일이 줄어듭니다.

### 7-4. 다크 모드

색은 모두 `:root`의 CSS 변수로만 씁니다. `[data-theme="dark"]`에서 **같은 변수 이름에 다른 값**을 넣어 두었기 때문에, JS는 `<html data-theme="dark">` 속성 하나만 바꾸면 전체 색이 한 번에 바뀝니다.
라이트 모드는 "얼음 바다의 낮"으로 얼음처럼 맑은 배경(#F3F8FC)에 짙은 남색 글자(#0E2236), 깊은 북극 파랑(#1D5F8F)과 청록(#0E6A74)을 씁니다. 다크 모드는 "극야"로 아주 어두운 남색 배경(#0B1320)에 얼음빛 하늘색(#8CC8F0)을 씁니다. 키워드 띠의 별표, 하프 물범의 볼과 공에만 연분홍(`--color-coral`)을 조금 넣었습니다. 푸터는 `--color-footer-*` 변수로 두 테마 모두 어둡게 둡니다.

**시스템 설정 따르기(보너스)**: 처음 방문해 아직 버튼을 누르지 않았다면 운영체제의 다크 모드 설정(`prefers-color-scheme`)을 따르고, 설정이 바뀌면 `change` 이벤트로 바로 따라갑니다. 버튼으로 고르면 그 선택을 localStorage에 저장하고, 그 뒤로는 저장된 선택이 시스템 설정보다 우선합니다.

색을 고를 때 WCAG AA 대비(본문 4.5:1 이상)를 계산해 확인했습니다.

| 조합 | 라이트 | 다크 |
| --- | --- | --- |
| 본문 글자 / 배경 | 15.1 : 1 | 16.3 : 1 |
| 흐린 글자(`--color-text-muted`) / 배경 | 6.2 : 1 | 8.4 : 1 |
| 버튼·선택된 필터 글자 / 버튼(`--color-primary`) | 6.8 : 1 | 9.9 : 1 |
| 포인트 색 글자 / 배경 | 6.4 : 1 | 10.3 : 1 |
| "배우는 중" 태그 글자 / 태그 배경 | 5.3 : 1 | 7.8 : 1 |

### 7-5. Hero 레이아웃

모바일·태블릿에서는 글 → "요즘의 나" 카드 순으로 쌓고, 1024px 이상에서는 `grid-template-columns: 1.4fr 1fr`로 나란히 둡니다.
이름(`임유정`)은 `white-space: nowrap`으로 두 줄로 쪼개지지 않게 하고, 제목 크기는 `clamp()`로 화면 폭에 맞춥니다.
키워드 띠는 같은 단어 묶음을 두 번 이어 붙인 뒤 `translateX(-50%)`까지 반복 이동시켜 끊김 없이 흘러가게 했습니다. 움직임 줄이기 설정이 켜져 있으면 멈춥니다.

### 7-6. 캐릭터 하프 물범

이 사이트만을 위해 직접 그린 하얀 아기 **하프 물범**입니다(기존 캐릭터나 그림을 따라 그리거나 내려받지 않았습니다). 둥근 머리가 그대로 몸으로 이어지는 하얀 몸, 고른 두께의 짙은 테두리, 양옆으로 떨어진 작고 까만 눈, 작은 코와 w 모양 입, 연분홍 볼만 있는 단순하고 납작한 그림체입니다. 하얀 몸이 밝은 배경에 묻히지 않도록 짙은 테두리와 옅은 그림자를 넣었습니다.

| 위치 | 모습 | 연결된 상태 |
| --- | --- | --- |
| Hero "요즘의 나" 카드 위 | 앞지느러미를 흔든다 / 다크 모드에서는 달빛 아래 얼음 위에서 꾸벅꾸벅 졸며 "zZ" | `data-theme` (다크 모드 상태) |
| About 프로필 그림 옆 | 앉아 있다가 그림에 마우스를 올리면 통통 | hover |
| Projects 로딩 | 스피너 대신 물 위에서 둥실거리며 머리 위 공의 균형을 잡는다 | `projectsState.status === 'loading'` |
| Projects 에러 | 눈물을 글썽이며 고개를 갸웃 + **다시 시도** 버튼 | `'error'` |
| Projects 빈 상태 | 물음표 말풍선 | `'empty'`, 또는 고른 언어의 저장소가 없을 때 |
| 문의 폼 성공 | 짝짝 박수 치며 튀어 오른다 | `formState.submitted` |
| 맨 위로 버튼 | 지느러미를 번쩍 든 하프 물범 + 작은 위쪽 화살표, 마우스를 올리면 솟구치듯 점프 | 스크롤 300px 이상 |

- **SVG 스프라이트**: `index.html` 맨 위의 숨긴 `<svg class="sprite">`에 몸, 표정 4개(calm·happy·sad·sleepy), 앞지느러미 3개(내림·번쩍·박수)를 `<symbol>`로 넣어 두고, 쓰는 곳에서 `<use href="#seal-body">` 등으로 조립합니다. JS가 그리는 상태 UI는 `createSeal({ face, flippers, extra })` 템플릿 리터럴 함수로 같은 부품을 씁니다(`extra`에는 로딩 때의 공을 넣습니다).
- **색**: 부품마다 클래스(`.s-skin`, `.s-belly` 등)만 있고 색은 `--seal-*` CSS 변수에서 옵니다. `[data-theme="dark"]`에서 변수 값만 바꿔 다크 모드에서도 같은 팔레트를 유지합니다.
- **접근성**: 하프 물범은 모두 장식이라 `aria-hidden="true"`이고, 상태의 의미는 옆의 글("프로젝트를 불러오는 중..." 등)이 전달합니다. 움직임 줄이기(`prefers-reduced-motion`) 설정이 켜져 있으면 모든 애니메이션이 멈춥니다.

### 7-7. 언어 필터

- 필터 버튼은 HTML에 미리 적지 않고, GitHub에서 받은 저장소의 `language` 값으로 만듭니다(`new Set`으로 중복 제거 → 저장소 수가 많은 순). 첫 버튼은 항상 "전체"입니다.
- 버튼을 누르면 `projectsState.activeLanguage`만 바꾸고, `renderProjects()`가 `repos.filter(({ language }) => language === activeLanguage)` 결과로 카드를 다시 그립니다. 고른 버튼은 `aria-pressed="true"`로 표시하고, 다시 그린 뒤에도 키보드 포커스가 같은 버튼에 남습니다.
- 언어가 비어 있는 저장소는 "전체"에서만 보입니다. 고른 언어의 저장소가 없으면(예: 다시 불러왔더니 그 언어가 사라짐) 빈 상태와 "전체 보기" 버튼을 보여 줍니다.

### 7-8. 타이핑 효과

- 화면에 보이는 글(`#typing-text`)은 `aria-hidden="true"`이고, 같은 문장들을 `.visually-hidden`으로 한 번에 넣어 두어 스크린 리더가 글자 하나하나를 읽지 않게 했습니다.
- `setTimeout` 타이머 → `typingState`(몇 번째 문장, 몇 글자, 지우는 중인지) 변경 → `renderTyping()`이 `textContent`를 바꾸는 흐름입니다.
- 줄 높이(`min-height`)를 잡아 두어 글자 수가 바뀌어도 아래 내용이 흔들리지 않습니다. 움직임 줄이기 설정이면 첫 문장을 다 보여 주고 멈춥니다.

### 7-9. Formspree 문의 폼

- 문의 폼은 [Formspree](https://formspree.io)로 실제 메일을 보냅니다. 폼 ID `mjyrpbry`가 연결되어 있고, 시험 전송한 메일이 주인 메일함에 도착하는 것까지 확인했습니다(별도 확인 절차 없이 바로 동작).
- 폼 ID는 브라우저에 그대로 보이는 공개 값입니다(비밀값이 아닙니다). 받는 메일 주소는 Formspree 계정에만 있습니다.
- 흐름: `submit` → `preventDefault()` → 기존 유효성 검사 → 통과하면 `formState.sending = true`(버튼 "보내는 중..." + 비활성) → `fetch('https://formspree.io/f/mjyrpbry', { method: 'POST', body: FormData, headers: { Accept: 'application/json' } })` → 성공이면 입력값을 비우고 박수 치는 하프 물범 + 성공 메시지, 실패면 Formspree가 돌려준 오류 문구(또는 네트워크 안내)를 버튼 아래에 띄우고 입력값은 그대로 둡니다.
- 받은 메일 제목은 `_subject` 필드로 "포트폴리오 문의: 이름"이 됩니다. JavaScript가 꺼진 환경에서도 보낼 수 있도록 `<form action="https://formspree.io/f/mjyrpbry" method="POST">`도 적어 두었습니다.
- 내 Formspree 폼으로 바꾸려면: formspree.io에 가입 → **New Form** → 받는 메일 주소 입력 → 만들어진 주소 `https://formspree.io/f/<폼 ID>`에서 `<폼 ID>`를 복사 → `js/main.js` 맨 위 `FORMSPREE_FORM_ID`와 `index.html`의 `form action`에 붙여 넣습니다. `FORMSPREE_FORM_ID`를 빈 문자열로 두면 실제 전송 없이 데모 성공 메시지만 보여 줍니다.

## 8. 이벤트 → 상태 → 렌더링 흐름

모든 기능을 "상태 객체 + render 함수" 모양으로 만들었습니다. React의 `useState` + 다시 그리기와 같은 생각입니다.

| # | 이벤트 | 상태 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 `click` / 시스템 설정 `change` | `themeState.theme` (`light`/`dark`), `themeState.source` (`user`/`system`) + localStorage | `renderTheme()`이 `data-theme`, `aria-pressed` 변경 → CSS 변수 값이 바뀌어 전체 색 변경 |
| 2 | 페이지 로드 / 다시 시도 `click` → `fetch` | `projectsState.status` (`loading` → `success` / `empty` / `error`) | `renderProjects()`가 `switch(status)`로 공을 올린 하프 물범(로딩), 카드 목록, 빈 상태, 에러+재시도 버튼 중 하나를 그리고 안내 문구(`#projects-meta`)도 상태에 맞게 바꿈 |
| 3 | 언어 필터 버튼 `click` | `projectsState.activeLanguage` | `renderProjects()`가 `filter()` 결과로 카드·필터 버튼(`aria-pressed`)·안내 문구를 다시 그림 |
| 4 | 폼 `input` / `focusout` / `submit` → Formspree `fetch` | `formState.values`, `errors`, `touched`, `sending`, `submitError`, `submitted` | `renderField()`가 에러 문구·빨강/초록 테두리·`aria-invalid`, `renderSubmitState()`가 "보내는 중..."·오류 문구, `renderFormSuccess()`가 성공 메시지 |
| 5 | 타이머(`setTimeout`) | `typingState` (문장 번호, 글자 수, 지우는 중) | `renderTyping()`이 Hero 문장을 한 글자씩 바꿈 |
| 6 | 창 `scroll` | 현재 `scrollY` | `renderScrollState()`가 헤더 `.scrolled`, 맨 위로 버튼 `.show` 토글 |
| 7 | 햄버거 `click` | 메뉴의 `.active` 클래스 | `classList.toggle('active')` + `aria-expanded` 갱신 |

코드에서 쓰인 위치:

- **DOM 선택**: `querySelector`, `querySelectorAll`
- **이벤트 연결**: 모두 `addEventListener` (HTML에 `onclick` 없음). `click`, `submit`, `scroll`, `input`, `focusout`, `keydown`, `change`(matchMedia)
- **기본 동작 막기**: 앵커 클릭(즉시 점프 대신 부드러운 스크롤), 폼 `submit`(페이지 이동 대신 검사 → `fetch` 전송)에서 `event.preventDefault()`
- **내용 변경**: 사용자 입력은 `textContent`(안전), 카드·상태 UI는 템플릿 리터럴 + `innerHTML`
- **클래스 조작**: `classList.add` / `remove` / `toggle`
- **화살표 함수**: 이벤트 핸들러, 검증 함수, 배열 콜백 전부
- **구조분해 할당**: `toProject({ name, html_url: url, stargazers_count: stars, ... })`, `const { status, repos } = projectsState`, `({ isIntersecting, target })`
- **배열 메서드**: `filter`(포크 제외, 언어 필터) → `sort` → `slice` → `map`(데이터 → 카드·필터 버튼 HTML) → `join`, `forEach`(요소 순회, 필드 순회), `find`(첫 번째 에러 칸 찾기)
- **비동기**: `async/await` + `try/catch`. `response.ok`가 아니면 직접 `throw`해서 `catch` 하나에서 모든 실패를 처리합니다.

## 9. 오류 처리

| 상황 | 화면 |
| --- | --- |
| 요청 중 | 공의 균형을 잡는 하프 물범 + "프로젝트를 불러오는 중..." (섹션에 `aria-busy="true"`) |
| 403 / 429 (레이트 리밋) | 눈물 글썽이는 하프 물범 + "프로젝트를 불러올 수 없습니다" + 남은 시간 안내(`X-RateLimit-Reset` 헤더로 계산) + **다시 시도** 버튼 |
| 404 | 사용자 이름을 찾을 수 없다는 안내 + 다시 시도 |
| 네트워크 끊김 (`TypeError`) | 인터넷 연결 확인 안내 + 다시 시도 |
| 저장소 0개 | 물음표 말풍선 하프 물범 + "표시할 프로젝트가 없습니다" |
| 고른 언어의 저장소 0개 | 같은 빈 상태 + "○○(으)로 만든 공개 저장소가 아직 없습니다" + **전체 보기** 버튼 |
| 문의 폼 전송 실패 | Formspree가 돌려준 오류 문구(예: 이메일 형식) 또는 "네트워크에 연결할 수 없어…"를 버튼 아래 빨간 상자로 표시, 입력값 유지, 버튼 다시 활성화 |

- GitHub API는 인증 없이 **시간당 60회**만 호출할 수 있습니다. 개발 중에 새로고침을 너무 자주 하면 에러 상태가 나옵니다(정상 동작입니다).
- 저장소 설명 같은 API 문자열은 `escapeHTML()`로 특수문자를 바꾼 뒤 `innerHTML`에 넣어, 설명에 `<script>`가 들어 있어도 실행되지 않습니다.
- 다시 시도 버튼은 렌더링 때마다 새로 만들어지므로, 버튼이 아니라 부모 `#projects-status`에 한 번만 리스너를 거는 **이벤트 위임**을 썼습니다.
- 문의 폼은 Formspree로 실제 전송합니다. `FORMSPREE_FORM_ID`를 비우면 실제로 보내지 않는 데모로 돌아가고, 성공 메시지에도 그렇게 적힙니다.

## 10. 스크린샷

| 데스크톱 | 데스크톱 (다크 모드: 극야에 하프 물범이 졸아요) |
| --- | --- |
| ![데스크톱 화면: 요즘의 나 카드 위에서 앞지느러미를 흔드는 하프 물범](screenshots/desktop.png) | ![데스크톱 다크 모드: 달빛 아래 얼음 위에서 졸고 있는 하프 물범](screenshots/desktop-dark.png) |

| 모바일 | 모바일 메뉴 열림 | 모바일 (다크 모드) | 모바일 메뉴 열림 (다크 모드) |
| --- | --- | --- | --- |
| ![모바일 화면](screenshots/mobile.png) | ![모바일 햄버거 메뉴 열림](screenshots/mobile-menu.png) | ![모바일 다크 모드](screenshots/mobile-dark.png) | ![모바일 다크 모드 햄버거 메뉴 열림](screenshots/mobile-menu-dark.png) |

| 태블릿 | About | 타이핑 효과 (치는 중) |
| --- | --- | --- |
| ![태블릿 화면](screenshots/tablet.png) | ![About: 프로필 그림 옆에 앉은 하프 물범](screenshots/about.png) | ![Hero 소개 문장이 한 글자씩 쳐지는 중](screenshots/typing.png) |

| Projects (전체) | 언어 필터 (Python) | 고른 언어의 저장소가 없을 때 |
| --- | --- | --- |
| ![GitHub 저장소 카드 목록과 언어 필터 버튼](screenshots/projects.png) | ![Python 필터를 눌러 Python 저장소만 보이는 화면](screenshots/projects-filter.png) | ![필터 결과가 없을 때 빈 상태와 전체 보기 버튼](screenshots/projects-filter-empty.png) |

| 로딩 상태 | 에러 상태 (403) | 빈 상태 |
| --- | --- | --- |
| ![로딩 상태: 머리 위 공의 균형을 잡는 하프 물범](screenshots/state-loading.png) | ![에러 상태: 눈물 글썽이는 하프 물범과 다시 시도 버튼](screenshots/state-error.png) | ![빈 상태: 물음표를 띄운 하프 물범](screenshots/state-empty.png) |

| 폼 에러 | 폼 전송 성공 |
| --- | --- |
| ![폼 에러: 입력 칸 아래 빨간 안내 문구](screenshots/form-error.png) | ![폼 성공: 박수 치는 하프 물범과 성공 메시지](screenshots/form-success.png) |

Projects의 로딩·에러·빈·필터 상태와 폼 성공 스크린샷은 API 호출 한도(시간당 60회)를 아끼고 시험 메일을 여러 번 보내지 않으려고 브라우저에서 `fetch`를 잠시 가짜 응답(응답 보류, 403, 빈 배열, 미리 받아 둔 실제 저장소 응답, Formspree 성공 응답)으로 바꿔서 찍었습니다. 실제 GitHub API 호출(카드 12개)과 실제 Formspree 전송(1회)도 따로 확인했습니다.

## 11. GitHub Pages 배포

1. GitHub에 `portfolio` 저장소를 만들고 이 폴더의 파일을 올립니다.

   Windows (PowerShell) / macOS / Linux 공통:

   ```powershell
   git init
   git add index.html css js images screenshots README.md .gitattributes .vscode
   git commit -m "feat: 포트폴리오 사이트 첫 버전"
   git branch -M main
   git remote add origin https://github.com/dbdlf/portfolio.git
   git push -u origin main
   ```

2. 저장소 **Settings → Pages → Build and deployment**에서 Source를 **Deploy from a branch**, Branch를 `main` / `/ (root)`로 저장합니다.
3. 1~2분 뒤 `https://dbdlf.github.io/portfolio/`에서 열리는지 확인하고, 이 README의 배포 URL을 실제 주소로 고칩니다.

모든 경로를 상대 경로(`css/style.css`, `images/...`)로 썼기 때문에 `/portfolio/` 같은 하위 경로에서도 그대로 동작합니다.

## 12. 내 정보로 바꾸기

| 바꿀 것 | 위치 |
| --- | --- |
| GitHub 아이디 | `js/main.js`의 `CONFIG.githubUsername`, `index.html` 푸터의 GitHub 링크 |
| 이름·소개 문구 | `index.html`의 Hero("요즘의 나" 카드 포함), About, 로드맵, `<title>`, `<meta name="description">` |
| 기술 스택 | `index.html`의 Skills 섹션 `li.tag` (배우는 중이면 `tag--learning` 클래스 추가) |
| 흘러가는 키워드 | `index.html`의 `.marquee__track` (끊김 없이 돌도록 같은 묶음을 두 번 적는다) |
| 프로필 이미지 | `images/profile.svg`를 바꾸거나 새 파일을 넣고 `img`의 `src`·`alt` 수정 |
| 색 | `css/style.css`의 `:root`, `[data-theme="dark"]` 변수 |
| 문의 폼 받는 곳 | `js/main.js` 맨 위 `FORMSPREE_FORM_ID`, `index.html`의 `<form action>` (7-9 참고) |
| 타이핑 문장 | `js/main.js`의 `TYPING_PHRASES`와 `index.html` `.hero__role`의 숨긴 전체 문장 |

> 소개·로드맵·기술 스택은 GitHub 프로필 README(`about_me.py`, `roadmap.md`, `ls ./...`)의 내용을 옮겨 왔고, 디자인은 따로 만들었습니다. 프로필 그림은 직접 그린 SVG 일러스트입니다.

## 13. 트러블슈팅

| 증상 | 원인과 해결 |
| --- | --- |
| Projects에 "요청 한도를 넘었습니다"가 나온다 | 시간당 60회 제한입니다. 안내된 시간만큼 기다린 뒤 **다시 시도**를 누릅니다. |
| 새로고침하면 다크 모드가 풀린다 | `file://`로 열었거나 사생활 보호 모드에서 localStorage가 막힌 경우입니다. Live Server로 엽니다. |
| 새로고침 직후 잠깐 밝은 화면이 보인다 | 스크립트를 `defer`로 불러와 HTML을 다 읽은 뒤 테마를 적용하기 때문입니다. 과제 조건(defer)을 지키기 위한 선택입니다. |
| 문의 폼에서 "메시지를 보내지 못했습니다"가 나온다 | Formspree가 거절한 경우입니다(월 전송 한도 초과, 폼 비활성화 등). 빨간 상자의 문구를 확인하고 Formspree 대시보드를 봅니다. |
| 다크 모드가 시스템 설정을 따르지 않는다 | 한 번이라도 버튼으로 고르면 그 선택이 저장되어 우선합니다. 개발자 도구에서 localStorage의 `portfolio-theme`를 지우면 다시 시스템 설정을 따릅니다. |
| 스크롤해도 섹션이 나타나지 않는다 | 브라우저 탭이 백그라운드에 있으면 Intersection Observer가 늦게 동작할 수 있습니다. 탭을 앞으로 가져오면 나타납니다. |
