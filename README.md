# 임유정 포트폴리오

AI 엔지니어를 목표로 공부하는 임유정(GitHub `dbdlf`)의 자기소개 웹사이트입니다.
외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만들었고, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것이 목표입니다.

## 1. 개요

- 디자인 콘셉트: 따뜻한 종이색 배경에 명조체 제목을 쓴 **매거진(에디토리얼)** 스타일, 포인트 색은 테라코타
  - 마스코트: 직접 그린 **흰 아기 하프물범**. 로고, 카드 위, 프로필, 문의, 푸터, 로딩·에러·빈 상태에 나온다
  - Hero: 큰 명조체 인사말 + 타이핑 효과 + 오른쪽에 살짝 기울어진 "요즘의 나" 카드(위에 엎드린 물범을 누르면 반응) + 흘러가는 키워드 띠
  - About: 색 블록을 겹친 프로필 그림, 로드맵 타임라인(모바일은 세로, 데스크톱은 가로)
  - Skills: 표처럼 줄지어 놓은 기술 목록, Projects: 큰 번호(01, 02…)가 붙은 카드
  - Footer: 좌우명 "Una."를 크게
- 섹션: Hero, About(소개 + 로드맵), Skills, Projects(GitHub API), Contact(문의 폼), Footer
- 반응형: 모바일 퍼스트, 768px(태블릿)·1024px(데스크톱) 브레이크포인트
- 인터랙션: 햄버거 메뉴, 부드러운 스크롤, 맨 위로 버튼, 스크롤 시 네비게이션 배경 변경, 다크 모드(로컬스토리지 저장), 스크롤 등장 애니메이션
- GitHub API로 공개 저장소를 불러와 카드로 렌더링하고, 로딩 / 성공 / 에러 / 빈 상태를 각각 UI로 보여 줌
- 문의 폼 유효성 검사(필수값, 이메일 형식, 메시지 10자 이상)
- 보너스 과제 4가지

  | 보너스 | 구현 |
  | --- | --- |
  | 언어별 필터 | 저장소 언어로 버튼을 만들고 `filter()`로 고른 언어의 카드만 표시 |
  | 타이핑 효과 | Hero 문구를 한 글자씩 쓰고 지우며 3개를 번갈아 표시 |
  | 폼 실제 전송 | Formspree로 전송하는 코드. **폼 ID를 넣어야 켜진다** (12절 참고) |
  | 시스템 다크 모드 감지 | `prefers-color-scheme`을 따르고, 직접 고른 테마가 있으면 그것이 우선 |

## 2. 배포 URL

- 사이트: https://dbdlf.github.io/portfolio/
- 저장소: https://github.com/dbdlf/portfolio

## 3. 사용 기술

| 구분 | 내용 |
| --- | --- |
| 마크업 | HTML5 시맨틱 태그 (`header` `nav` `main` `section` `article` `footer` `figure` `dl`) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes) |
| 스크립트 | JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 스프레드, `map`/`filter`/`forEach`, `fetch` + `async/await`, Intersection Observer, localStorage) |
| API | GitHub REST API `GET https://api.github.com/users/dbdlf/repos`, Formspree `POST https://formspree.io/f/{폼 ID}` |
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
├── index.html          # 메인 페이지 (시맨틱 마크업)
├── css/
│   └── style.css       # 모든 스타일 (변수 → 기본 → 컴포넌트 → 반응형 순)
├── js/
│   └── main.js         # 모든 동작 (defer로 연결)
├── images/
│   ├── profile.svg     # 프로필 그림 (목도리 두른 물범)
│   ├── favicon.svg     # 로고 겸 파비콘
│   └── seal-*.svg      # 상태별 물범 (ball 로딩, sad 에러, sleep 빈 상태, mail 문의, peek 푸터)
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
| 프로젝트 카드 수 | 최대 100개 | 포크를 뺀 저장소를 스타 수 → 최근 푸시 순으로 정렬합니다. (API 한 번에 받는 최대 개수) |
| 타이핑 속도 | 쓰기 110ms, 지우기 50ms | 문구를 다 쓰면 1.8초 멈춥니다. |
| 폼 전송 제한 시간 | 15초 | 넘으면 실패로 처리하고 적은 내용은 남겨 둡니다. |
| 다크 모드 저장 키 | `portfolio-theme` | localStorage에 `light` / `dark`로 저장합니다. |

## 7. 설계 이유

### 7-1. 시맨틱 태그를 쓴 기준

- 페이지 전체에 한 번만 나오는 영역은 `header`(로고·메뉴), `main`(본문), `footer`(저작권·링크)로 나눴습니다.
- 메뉴 목록은 `nav` 안의 `ul`로 두어 "이것은 내비게이션"임을 스크린 리더와 검색 엔진이 알 수 있게 했습니다.
- 메뉴에서 이동하는 단위(About, Skills…)는 각각 제목(`h2`)을 가진 `section`입니다. `aria-labelledby`로 제목과 연결했습니다.
- 혼자 떼어 내도 의미가 통하는 덩어리(기술 카드, 프로젝트 카드)는 `article`입니다.
- 프로필 사진은 `figure`, "관심 분야: 프론트엔드" 같은 이름-값 쌍은 `dl/dt/dd`로 표현했습니다.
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
라이트 모드는 종이색(#F6F2EB)에 테라코타(#C0492B), 다크 모드는 따뜻한 먹색(#14120F)에 밝은 살구색(#F0875F)을 씁니다. 푸터는 `--color-footer-*` 변수로 두 테마 모두 어둡게 둡니다.

처음 방문하면 `matchMedia('(prefers-color-scheme: dark)')`로 시스템 설정을 따르고, 보는 중에 시스템 설정이 바뀌어도 바로 반영합니다. 버튼으로 직접 고른 값은 localStorage에 저장되어 시스템 설정보다 우선합니다(`saved ?? system`).

### 7-5. Hero 레이아웃

모바일·태블릿에서는 글 → "요즘의 나" 카드 순으로 쌓고, 1024px 이상에서는 `grid-template-columns: 1.4fr 1fr`로 나란히 둡니다.
이름(`임유정`)은 `white-space: nowrap`으로 두 줄로 쪼개지지 않게 하고, 제목 크기는 `clamp()`로 화면 폭에 맞춥니다.
키워드 띠는 같은 단어 묶음을 두 번 이어 붙인 뒤 `translateX(-50%)`까지 반복 이동시켜 끊김 없이 흘러가게 했습니다. 움직임 줄이기 설정이 켜져 있으면 멈춥니다.
타이핑 문구도 이 설정에서는 첫 문구를 그대로 보여 줍니다. 글자가 계속 바뀌는 부분은 스크린 리더에 읽히지 않게 하고, 대신 고정 문장을 읽어 줍니다.

## 8. 이벤트 → 상태 → 렌더링 흐름

모든 기능을 "상태 객체 + render 함수" 모양으로 만들었습니다. React의 `useState` + 다시 그리기와 같은 생각입니다.

| # | 이벤트 | 상태 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 `click`, 시스템 테마 `change` | `themeState.saved` / `system` + localStorage | `renderTheme()`이 `data-theme`, `aria-pressed` 변경 → CSS 변수 값이 바뀌어 전체 색 변경 |
| 2 | 페이지 로드 / 다시 시도 `click` → `fetch` | `projectsState.status` (`loading` → `success` / `empty` / `error`) | `renderProjects()`가 `switch(status)`로 스피너, 카드 목록, 빈 상태, 에러+재시도 버튼 중 하나를 그림 |
| 3 | 폼 `input` / `focusout` / `submit` | `formState.values`, `errors`, `touched`, `status` (`idle` → `sending` → `success` / `error`) | `renderField()`가 에러 문구·빨강/초록 테두리·`aria-invalid` 표시/숨김, `renderFormStatus()`가 버튼 잠금과 결과 문구 표시 |
| 4 | 창 `scroll` | 현재 `scrollY` | `renderScrollState()`가 헤더 `.scrolled`, 맨 위로 버튼 `.show` 토글 |
| 5 | 햄버거 `click` | 메뉴의 `.active` 클래스 | `classList.toggle('active')` + `aria-expanded` 갱신 |
| 6 | 언어 필터 `click` | `projectsState.filter` | `renderFilteredProjects()`가 고른 언어의 카드만 다시 그리고 `aria-pressed` 갱신 |
| 7 | 타이머 (`setTimeout`) | `typingState` (문구 번호, 글자 수, 지우는 중인지) | `renderTyping()`이 글자를 다시 그림 |
| 8 | 물범 `click` | `sealState` (쓰다듬은 횟수, 웃는 중인지) | `renderSeal()`이 말풍선 문구와 표정 변경 |

코드에서 쓰인 위치:

- **DOM 선택**: `querySelector`, `querySelectorAll`
- **이벤트 연결**: 모두 `addEventListener` (HTML에 `onclick` 없음). `click`, `submit`, `scroll`, `input`, `focusout`, `keydown`
- **기본 동작 막기**: 앵커 클릭(즉시 점프 대신 부드러운 스크롤), 폼 `submit`(새로고침 대신 검사·성공 메시지)에서 `event.preventDefault()`
- **내용 변경**: 사용자 입력은 `textContent`(안전), 카드·상태 UI는 템플릿 리터럴 + `innerHTML`
- **클래스 조작**: `classList.add` / `remove` / `toggle`
- **화살표 함수**: 이벤트 핸들러, 검증 함수, 배열 콜백 전부
- **구조분해 할당**: `toProject({ name, html_url: url, stargazers_count: stars, ... })`, `const { status, repos } = projectsState`, `({ isIntersecting, target })`
- **배열 메서드**: `filter`(포크 제외, 언어 필터) → `sort` → `map`(데이터 → 카드 HTML) → `join`, `forEach`(요소 순회, 필드 순회), `find`(첫 번째 에러 칸 찾기)
- **비동기**: `async/await` + `try/catch`. `response.ok`가 아니면 직접 `throw`해서 `catch` 하나에서 모든 실패를 처리합니다.

## 9. 오류 처리

| 상황 | 화면 |
| --- | --- |
| 요청 중 | 구르는 물범 스피너 + "프로젝트를 불러오는 중..." (섹션에 `aria-busy="true"`) |
| 403 / 429 (레이트 리밋) | "프로젝트를 불러올 수 없습니다" + 남은 시간 안내(`X-RateLimit-Reset` 헤더로 계산) + **다시 시도** 버튼 |
| 404 | 사용자 이름을 찾을 수 없다는 안내 + 다시 시도 |
| 네트워크 끊김 (`TypeError`) | 인터넷 연결 확인 안내 + 다시 시도 |
| 저장소 0개 | "표시할 프로젝트가 없습니다" |
| 문의 전송 실패·시간 초과 | 폼 아래 에러 문구, 적은 내용은 그대로 유지 |

- GitHub API는 인증 없이 **시간당 60회**만 호출할 수 있습니다. 개발 중에 새로고침을 너무 자주 하면 에러 상태가 나옵니다(정상 동작입니다).
- 저장소 설명 같은 API 문자열은 `escapeHTML()`로 특수문자를 바꾼 뒤 `innerHTML`에 넣어, 설명에 `<script>`가 들어 있어도 실행되지 않습니다.
- 다시 시도 버튼은 렌더링 때마다 새로 만들어지므로, 버튼이 아니라 부모 `#projects-status`에 한 번만 리스너를 거는 **이벤트 위임**을 썼습니다.
- `CONFIG.formspreeId`가 비어 있는 동안 문의 폼은 메일을 보내지 않고, 성공 문구에도 "실제로 전송되지는 않습니다"라고 표시합니다.

## 10. 스크린샷

| 데스크톱 | 데스크톱 (다크 모드) |
| --- | --- |
| ![데스크톱 화면](screenshots/desktop.png) | ![데스크톱 다크 모드](screenshots/desktop-dark.png) |

| 모바일 | 모바일 (다크 모드) | 모바일 메뉴 열림 | 태블릿 |
| --- | --- | --- | --- |
| ![모바일 화면](screenshots/mobile.png) | ![모바일 다크 모드](screenshots/mobile-dark.png) | ![모바일 햄버거 메뉴](screenshots/mobile-menu-dark.png) | ![태블릿 화면](screenshots/tablet.png) |

| 로딩 상태 | 에러 상태 | 빈 상태 |
| --- | --- | --- |
| ![로딩 상태](screenshots/state-loading.png) | ![에러 상태](screenshots/state-error.png) | ![빈 상태](screenshots/state-empty.png) |

에러·빈·로딩 상태 스크린샷은 Chrome DevTools 프로토콜로 GitHub 응답을 가짜(403, 빈 배열, 응답 보류)로 바꿔서 찍었습니다.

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

## 12. 문의 폼 메일 연결과 내 정보로 바꾸기

### 문의 폼을 메일로 받기 (Formspree)

1. https://formspree.io 에 가입하고 새 폼을 만듭니다. 받을 이메일 주소는 Formspree 안에서만 설정합니다.
2. 폼 주소 `https://formspree.io/f/abcdwxyz`에서 마지막 부분(`abcdwxyz`)을 복사합니다.
3. `js/main.js`의 `CONFIG.formspreeId`에 넣습니다.

폼 ID는 브라우저에 공개되는 값이라 비밀 키가 아닙니다. 이메일 주소는 코드에 적지 않습니다.

### 바꿀 곳

| 바꿀 것 | 위치 |
| --- | --- |
| GitHub 아이디 | `js/main.js`의 `CONFIG.githubUsername`, `index.html` 푸터의 GitHub 링크 |
| 이름·소개 문구 | `index.html`의 Hero("요즘의 나" 카드 포함), About, 로드맵, `<title>`, `<meta name="description">` |
| 기술 스택 | `index.html`의 Skills 섹션 `li.tag` (배우는 중이면 `tag--learning` 클래스 추가) |
| 타이핑 문구 | `js/main.js`의 `CONFIG.typingPhrases` |
| 흘러가는 키워드 | `index.html`의 `.marquee__track` (끊김 없이 돌도록 같은 묶음을 두 번 적는다) |
| 프로필 이미지 | `images/profile.svg`를 바꾸거나 새 파일을 넣고 `img`의 `src`·`alt` 수정 |
| 색 | `css/style.css`의 `:root`, `[data-theme="dark"]` 변수 |

> 소개·로드맵·기술 스택은 GitHub 프로필 README(`about_me.py`, `roadmap.md`, `ls ./...`)의 내용을 옮겨 왔고, 디자인은 따로 만들었습니다. 물범 그림은 모두 이 사이트를 위해 그린 SVG입니다.

## 13. 트러블슈팅

| 증상 | 원인과 해결 |
| --- | --- |
| Projects에 "요청 한도를 넘었습니다"가 나온다 | 시간당 60회 제한입니다. 안내된 시간만큼 기다린 뒤 **다시 시도**를 누릅니다. |
| 새로고침하면 다크 모드가 풀린다 | `file://`로 열었거나 사생활 보호 모드에서 localStorage가 막힌 경우입니다. Live Server로 엽니다. |
| 새로고침 직후 잠깐 밝은 화면이 보인다 | 스크립트를 `defer`로 불러와 HTML을 다 읽은 뒤 테마를 적용하기 때문입니다. 과제 조건(defer)을 지키기 위한 선택입니다. |
| 스크롤해도 섹션이 나타나지 않는다 | 브라우저 탭이 백그라운드에 있으면 Intersection Observer가 늦게 동작할 수 있습니다. 탭을 앞으로 가져오면 나타납니다. |
