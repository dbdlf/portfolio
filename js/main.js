/* ==========================================================================
   포트폴리오 스크립트
   모든 기능은 같은 흐름을 따른다.
     사용자 이벤트 → 상태(state) 변경 → render 함수가 DOM을 상태에 맞게 다시 그림
   ========================================================================== */

'use strict';

/* Formspree 폼 ID ------------------------------------------------------------
   https://formspree.io 에서 폼을 만들면 주소가 https://formspree.io/f/<폼 ID> 모양으로 나온다.
   그 <폼 ID> 부분만 아래 따옴표 안에 붙여 넣으면 문의 폼이 실제로 메일을 보낸다.
   비워 두면 실제 전송 없이 "데모 성공 메시지"만 보여 준다. (README 참고) */
const FORMSPREE_FORM_ID = 'mjyrpbry'; // 공개되어도 되는 값이다(비밀값 아님). 받는 메일 주소는 Formspree 계정에만 있다

/* 0. 설정값: 기준값을 바꾸고 싶으면 여기만 고친다 (README에도 적혀 있음) */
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

// Hero에서 한 글자씩 쳐지는 문장들 (스크린 리더에는 index.html의 숨긴 글로 한 번에 읽힌다)
const TYPING_PHRASES = ['AI Engineer, in progress.', 'NLP · LLM을 공부하는 중.', '모델부터 서비스까지.'];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

/* 1. DOM 요소 선택 -------------------------------------------------------- */
const root = document.documentElement;
const header = document.querySelector('#site-header');
const navMenu = document.querySelector('#nav-menu');
const hamburger = document.querySelector('#hamburger');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopButton = document.querySelector('#scroll-top');
const projectsSection = document.querySelector('#projects');
const projectsMeta = document.querySelector('#projects-meta');
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const formSuccessText = document.querySelector('#form-success-text');
const formError = document.querySelector('#form-error');
const formSubmit = document.querySelector('#form-submit');
const projectFilters = document.querySelector('#project-filters');
const typingText = document.querySelector('#typing-text');
const messageCount = document.querySelector('#message-count');
const yearEl = document.querySelector('#year');

/* 2. 다크 모드 -------------------------------------------------------------
   흐름: 토글 클릭 → themeState.theme 변경 + localStorage 저장 → renderTheme()
         시스템 설정 변경(prefers-color-scheme) → 저장된 선택이 없을 때만 themeState 변경 → renderTheme()
   CSS는 [data-theme="dark"]의 변수 값만 바꾸므로 전체 화면 색이 한 번에 바뀐다. */
const readSavedTheme = () => {
  try {
    return localStorage.getItem(CONFIG.themeStorageKey);
  } catch {
    return null; // 저장소를 쓸 수 없는 환경(일부 사생활 보호 모드)
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(CONFIG.themeStorageKey, theme);
  } catch {
    // 저장에 실패해도 화면 전환은 그대로 동작한다
  }
};

// 운영체제(브라우저)의 다크 모드 설정
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');

const savedTheme = readSavedTheme();
const hasSavedTheme = savedTheme === 'dark' || savedTheme === 'light';

const themeState = {
  theme: hasSavedTheme ? savedTheme : getSystemTheme(),
  source: hasSavedTheme ? 'user' : 'system', // 'user'(버튼으로 고름) | 'system'(시스템 설정을 따름)
};

const renderTheme = () => {
  const { theme } = themeState;
  const isDark = theme === 'dark';

  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const setTheme = (theme, source = 'user') => {
  themeState.theme = theme;
  themeState.source = source;
  if (source === 'user') saveTheme(theme); // 버튼으로 고른 것만 저장하고, 저장된 선택이 시스템 설정보다 우선한다
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  setTheme(themeState.theme === 'dark' ? 'light' : 'dark');
});

// 사용자가 아직 직접 고르지 않았다면 시스템 설정이 바뀔 때 따라간다
systemDarkQuery.addEventListener('change', ({ matches }) => {
  if (themeState.source === 'system') setTheme(matches ? 'dark' : 'light', 'system');
});

renderTheme();

/* 3. 햄버거 메뉴 --------------------------------------------------------- */
const isMenuOpen = () => navMenu.classList.contains('active');

const syncMenuAria = () => {
  const open = isMenuOpen();
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  syncMenuAria();
};

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  syncMenuAria();
});

// Esc 키, 메뉴 바깥 클릭, 태블릿 이상으로 화면이 넓어지면 메뉴를 닫는다
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen()) {
    closeMenu();
    hamburger.focus();
  }
});

document.addEventListener('click', (event) => {
  if (isMenuOpen() && !event.target.closest('.navbar')) {
    closeMenu();
  }
});

window.matchMedia('(min-width: 768px)').addEventListener('change', ({ matches }) => {
  if (matches) closeMenu();
});

/* 3-1. Hero 타이핑 효과 -----------------------------------------------------
   흐름: 타이머 → typingState(몇 번째 문장, 몇 글자, 지우는 중인지) 변경 → renderTyping()
   움직임 줄이기 설정이면 첫 문장을 바로 다 보여 주고 멈춘다. */
const typingState = {
  phraseIndex: 0,
  charCount: 0,
  deleting: false,
};

const renderTyping = () => {
  const { phraseIndex, charCount } = typingState;
  typingText.textContent = TYPING_PHRASES[phraseIndex].slice(0, charCount);
};

const tickTyping = () => {
  const phrase = TYPING_PHRASES[typingState.phraseIndex];
  let delay = typingState.deleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

  if (!typingState.deleting) {
    typingState.charCount += 1;
    if (typingState.charCount >= phrase.length) {
      typingState.deleting = true;
      delay = CONFIG.typingHold;
    }
  } else {
    typingState.charCount -= 1;
    if (typingState.charCount <= 0) {
      typingState.deleting = false;
      typingState.phraseIndex = (typingState.phraseIndex + 1) % TYPING_PHRASES.length;
      delay = CONFIG.typingSpeed * 4;
    }
  }

  renderTyping();
  window.setTimeout(tickTyping, delay);
};

if (prefersReducedMotion) {
  typingState.charCount = TYPING_PHRASES[0].length;
  renderTyping();
} else {
  renderTyping();
  window.setTimeout(tickTyping, CONFIG.typingSpeed * 6);
}

/* 4. 부드러운 스크롤 ------------------------------------------------------
   앵커의 기본 동작(즉시 점프)을 막고 scrollIntoView로 부드럽게 이동한다. */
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

/* 5. 스크롤에 따른 네비게이션 배경 & 맨 위로 버튼 --------------------------
   흐름: scroll 이벤트 → 현재 스크롤 위치(상태) 계산 → 클래스 토글로 화면 반영 */
let scrollTicking = false;

const renderScrollState = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= CONFIG.navScrollThreshold);
  scrollTopButton.classList.toggle('show', scrollY >= CONFIG.scrollTopThreshold);
  scrollTicking = false;
};

window.addEventListener(
  'scroll',
  () => {
    // 스크롤 이벤트는 아주 자주 발생하므로, 한 프레임에 한 번만 그린다
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(renderScrollState);
  },
  { passive: true },
);

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior });
});

renderScrollState();

/* 6. 스크롤 애니메이션 (Intersection Observer) --------------------------- */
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

const observeReveal = (elements) => {
  elements.forEach((element) => {
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add('is-visible');
    }
  });
};

observeReveal(document.querySelectorAll('.reveal'));

/* 7. GitHub 프로젝트 ------------------------------------------------------
   흐름: fetch 시작 → status: loading → 응답에 따라 success / empty / error
         → renderProjects()가 status에 맞는 화면을 그린다. */
let projectsState = {
  status: 'idle', // 'idle' | 'loading' | 'success' | 'empty' | 'error'
  repos: [], // 포크를 뺀 모든 저장소 (스타 수 → 최근 푸시 순)
  errorMessage: '',
  activeLanguage: 'all', // 언어 필터: 'all'(전체) 또는 'Python' 같은 언어 이름
};

const ALL_LANGUAGES = 'all';

const setProjectsState = (nextState) => {
  projectsState = { ...projectsState, ...nextState };
  renderProjects();
};

// API 응답의 글자를 HTML로 넣기 전에 특수문자를 바꿔 스크립트 삽입을 막는다
const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);

const isHttpUrl = (value) => /^https?:\/\//i.test(value ?? '');

const dateFormatter = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

// GitHub 응답 객체에서 필요한 값만 구조분해 할당으로 꺼낸다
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
  name,
  description,
  url,
  homepage: isHttpUrl(homepage) ? homepage : '',
  language,
  stars,
  forks,
  pushedAt,
});

const icons = {
  external: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14zM5 5h6v2H6v11h11v-5h2v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>',
  star: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
  fork: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3a3 3 0 0 0-1 5.83V9a4 4 0 0 0 4 4h1v2.17a3 3 0 1 0 2 0V13h1a4 4 0 0 0 4-4v-.17A3 3 0 1 0 16 8.83V9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-.17A3 3 0 0 0 7 3zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm10 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-5 12a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
};

// 하프 물범 캐릭터 SVG: index.html의 스프라이트 부품(몸 + 앞지느러미 + 표정)을 <use>로 조립한다. 장식이므로 aria-hidden
// extra에는 공 같은 소품 SVG를 넣는다
const createSeal = ({ face = 'calm', flippers = 'down', className = '', extra = '' } = {}) => `
  <svg class="seal ${className}" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    ${extra}
    <use href="#seal-body" width="120" height="120"/>
    <use href="#seal-flippers-${flippers}" width="120" height="120"/>
    <use href="#seal-face-${face}" width="120" height="120"/>
  </svg>`;

// 로딩 때 하프 물범이 머리 위에 올려 균형을 잡는 공
const sealBall = `
  <g class="seal__ball">
    <circle class="s-ball" cx="60" cy="3" r="10"/>
    <path class="s-ball-band" d="M57 -6.5q-3 9.5 0 19h6q3-9.5 0-19z"/>
  </g>`;

// 프로젝트 객체 하나 → 카드 HTML 문자열 (템플릿 리터럴). index는 01, 02… 번호 표시에 쓴다
const createProjectCard = ({ name, description, url, homepage, language, stars, forks, pushedAt }, index) => `
  <article class="project-card reveal">
    <div class="project-card__top">
      <span class="project-card__index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <a class="project-card__ext" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(name)} 저장소 열기 (새 창)">${icons.external}</a>
    </div>
    <h3 class="project-card__title">
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
    </h3>
    <p class="project-card__desc${description ? '' : ' project-card__desc--empty'}">
      ${description ? escapeHTML(description) : '아직 설명이 없는 저장소입니다.'}
    </p>
    <ul class="project-card__meta">
      ${language ? `<li><span class="lang-dot" data-lang="${escapeHTML(language)}"></span>${escapeHTML(language)}</li>` : ''}
      <li>${icons.star}<span class="visually-hidden">Stars:</span> ${stars}</li>
      <li>${icons.fork}<span class="visually-hidden">Forks:</span> ${forks}</li>
    </ul>
    <footer class="project-card__footer">
      <time datetime="${escapeHTML(pushedAt)}">업데이트 ${dateFormatter.format(new Date(pushedAt))}</time>
      <div class="project-card__links">
        ${homepage ? `<a class="project-card__link" href="${escapeHTML(homepage)}" target="_blank" rel="noopener noreferrer">데모</a>` : ''}
        <a class="project-card__link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">코드 보기</a>
      </div>
    </footer>
  </article>
`;

// 저장소 목록에 나온 언어들을 많이 쓴 순서로 뽑는다 (언어가 없는 저장소는 '전체'에서만 보인다)
const getLanguages = (repos) => {
  const languages = [...new Set(repos.map(({ language }) => language).filter(Boolean))];
  const countOf = (language) => repos.filter((repo) => repo.language === language).length;
  return languages
    .map((language) => ({ language, count: countOf(language) }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
};

// 현재 필터에 맞는 저장소만 filter()로 고른다
const filterByLanguage = (repos, activeLanguage) =>
  activeLanguage === ALL_LANGUAGES ? repos : repos.filter(({ language }) => language === activeLanguage);

const createFilterButton = ({ value, label, count, active }) => `
  <button type="button" class="filter-btn" data-filter="${escapeHTML(value)}" aria-pressed="${active}">
    ${escapeHTML(label)}<span class="filter-btn__count">${count}</span>
  </button>`;

const renderFilters = () => {
  const { status, repos, activeLanguage } = projectsState;
  projectFilters.hidden = status !== 'success';
  if (status !== 'success') {
    projectFilters.innerHTML = '';
    return;
  }

  const buttons = [
    { value: ALL_LANGUAGES, label: '전체', count: repos.length },
    ...getLanguages(repos).map(({ language, count }) => ({ value: language, label: language, count })),
  ];
  projectFilters.innerHTML = buttons
    .map((button) => createFilterButton({ ...button, active: button.value === activeLanguage }))
    .join('');
};

const renderProjects = () => {
  const { status, repos, errorMessage, activeLanguage } = projectsState;
  projectsSection.setAttribute('aria-busy', String(status === 'loading'));
  renderFilters();

  switch (status) {
    case 'loading':
      projectsGrid.innerHTML = '';
      projectsMeta.textContent = 'GitHub에 공개된 저장소를 불러옵니다.';
      projectsStatus.innerHTML = `
        <div class="state state--loading">
          <div class="seal-bob" aria-hidden="true">
            ${createSeal({ face: 'calm', flippers: 'up', className: 'seal--bob', extra: sealBall })}
            <span class="seal-bob__water"></span>
          </div>
          <p class="state__title">프로젝트를 불러오는 중...</p>
        </div>`;
      break;

    case 'error':
      projectsGrid.innerHTML = '';
      projectsMeta.textContent = 'GitHub에서 저장소 목록을 받아 오지 못했습니다.';
      projectsStatus.innerHTML = `
        <div class="state state--error" role="alert">
          ${createSeal({ face: 'sad', className: 'seal--sad' })}
          <p class="state__title">프로젝트를 불러올 수 없습니다</p>
          <p class="state__desc">${escapeHTML(errorMessage)}</p>
          <button type="button" class="btn btn--primary" data-action="retry">다시 시도</button>
        </div>`;
      break;

    case 'empty':
      projectsGrid.innerHTML = '';
      projectsStatus.innerHTML = `
        <div class="state state--empty">
          <div class="state__seal">
            ${createSeal({ face: 'calm', className: 'seal--empty' })}
            <span class="state__bubble" aria-hidden="true">?</span>
          </div>
          <p class="state__title">표시할 프로젝트가 없습니다</p>
          <p class="state__desc">공개 저장소가 생기면 여기에 카드로 나타납니다.</p>
        </div>`;
      projectsMeta.textContent = '아직 공개된 저장소가 없습니다.';
      break;

    case 'success': {
      const matched = filterByLanguage(repos, activeLanguage);
      const visible = matched.slice(0, CONFIG.maxProjects);

      // 고른 언어의 저장소가 하나도 없을 때의 빈 상태
      if (visible.length === 0) {
        projectsGrid.innerHTML = '';
        projectsStatus.innerHTML = `
          <div class="state state--empty">
            <div class="state__seal">
              ${createSeal({ face: 'calm', className: 'seal--empty' })}
              <span class="state__bubble" aria-hidden="true">?</span>
            </div>
            <p class="state__title">표시할 프로젝트가 없습니다</p>
            <p class="state__desc">${escapeHTML(activeLanguage)}(으)로 만든 공개 저장소가 아직 없습니다.</p>
            <button type="button" class="btn btn--ghost" data-filter="${ALL_LANGUAGES}">전체 보기</button>
          </div>`;
        projectsMeta.textContent = `${activeLanguage} 저장소가 없습니다.`;
        break;
      }

      projectsStatus.innerHTML = '';
      projectsGrid.innerHTML = visible.map((repo, index) => createProjectCard(repo, index)).join('');
      projectsMeta.textContent =
        activeLanguage === ALL_LANGUAGES
          ? `GitHub의 공개 저장소 ${repos.length}개 중 ${visible.length}개를 스타 수 순으로 보여 줍니다. (포크 제외)`
          : `${activeLanguage} 저장소 ${matched.length}개를 보여 줍니다.`;
      observeReveal(projectsGrid.querySelectorAll('.reveal'));
      break;
    }

    default:
      projectsStatus.innerHTML = '';
      projectsGrid.innerHTML = '';
  }
};

// 실패 원인에 맞는 안내 문구를 만든다
const createResponseError = (response) => {
  const remaining = response.headers.get('x-ratelimit-remaining');
  const resetAt = Number(response.headers.get('x-ratelimit-reset'));

  if (response.status === 403 || response.status === 429) {
    if (remaining === '0' && resetAt) {
      const minutes = Math.max(1, Math.ceil((resetAt * 1000 - Date.now()) / 60000));
      return new Error(`GitHub API 요청 한도(시간당 60회)를 넘었습니다. 약 ${minutes}분 뒤에 다시 시도해 주세요.`);
    }
    return new Error('GitHub API 요청 한도를 넘었거나 접근이 거부되었습니다. 잠시 뒤에 다시 시도해 주세요.');
  }
  if (response.status === 404) {
    return new Error(`GitHub 사용자 "${CONFIG.githubUsername}"를 찾을 수 없습니다.`);
  }
  return new Error(`GitHub 서버가 오류를 돌려주었습니다. (HTTP ${response.status})`);
};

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

    const data = await response.json();
    const repos = data
      .filter(({ fork }) => !fork) // 직접 만든 저장소만
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
      .map(toProject); // 개수 제한(maxProjects)은 언어 필터를 적용한 뒤 render에서 한다

    setProjectsState({ status: repos.length > 0 ? 'success' : 'empty', repos });
  } catch (error) {
    const message =
      error instanceof TypeError
        ? '네트워크에 연결할 수 없습니다. 인터넷 연결을 확인해 주세요.'
        : error.message;
    setProjectsState({ status: 'error', repos: [], errorMessage: message });
  }
};

// 다시 시도·전체 보기 버튼은 render 때마다 새로 그려지므로, 부모에 한 번만 이벤트를 건다 (이벤트 위임)
projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="retry"]')) {
    fetchProjects();
    return;
  }
  const showAll = event.target.closest('[data-filter]');
  if (showAll) setProjectsState({ activeLanguage: ALL_LANGUAGES });
});

// 언어 필터: 버튼 클릭 → activeLanguage 상태 변경 → renderProjects()가 filter() 결과로 다시 그림
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  const { filter } = button.dataset;
  setProjectsState({ activeLanguage: filter });
  // 버튼을 새로 그렸으므로, 키보드로 누른 사람이 같은 버튼에 그대로 머물게 포커스를 되돌린다
  [...projectFilters.querySelectorAll('[data-filter]')].find((el) => el.dataset.filter === filter)?.focus();
});

fetchProjects();

/* 8. 문의 폼 유효성 검사 ---------------------------------------------------
   흐름: input/submit 이벤트 → formState(values, errors, touched) 변경
         → renderField()가 에러 문구와 테두리 색을 상태에 맞게 표시/숨김
   전송: FORMSPREE_FORM_ID가 있으면 fetch POST로 실제 전송(보내는 중 → 성공 / 실패), 없으면 데모 성공 메시지 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN = 10;
const FIELDS = ['name', 'email', 'message'];

const validators = {
  name: (value) => {
    if (!value) return '이름을 입력해 주세요.';
    if (value.length < 2) return '이름은 2자 이상 입력해 주세요.';
    return '';
  },
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않습니다. 예: name@example.com';
    return '';
  },
  message: (value) => {
    if (!value) return '메시지를 입력해 주세요.';
    if (value.length < MESSAGE_MIN) return `메시지는 ${MESSAGE_MIN}자 이상 입력해 주세요. (지금 ${value.length}자)`;
    return '';
  },
};

const createEmptyFields = (initialValue) =>
  Object.fromEntries(FIELDS.map((field) => [field, initialValue]));

const formState = {
  values: createEmptyFields(''),
  errors: createEmptyFields(''),
  touched: createEmptyFields(false),
  submitted: false,
  sentForReal: false, // Formspree로 실제 전송했는지
  sending: false,
  submitError: '',
};

const validateField = (field) => {
  formState.errors[field] = validators[field](formState.values[field].trim());
};

const renderField = (field) => {
  const input = contactForm.elements[field];
  const errorEl = document.querySelector(`#${field}-error`);
  const { touched, errors } = formState;
  const message = touched[field] ? errors[field] : '';
  const isValid = touched[field] && !errors[field];

  errorEl.textContent = message;
  input.classList.toggle('is-invalid', Boolean(message));
  input.classList.toggle('is-valid', isValid);
  input.setAttribute('aria-invalid', String(Boolean(message)));
};

const renderCharCount = () => {
  const { length } = formState.values.message;
  messageCount.textContent = `${length} / 500`;
};

const renderFormSuccess = (name = '') => {
  if (formState.submitted) {
    formSuccessText.textContent = formState.sentForReal
      ? `${name}님, 메시지를 보냈습니다. 확인하고 답장드릴게요. 감사합니다!`
      : `${name}님, 메시지가 접수되었습니다. 감사합니다! (데모 폼이라 실제로 전송되지는 않습니다)`;
    formSuccess.classList.add('show');
  } else {
    formSuccessText.textContent = '';
    formSuccess.classList.remove('show');
  }
};

const renderSubmitState = () => {
  const { sending, submitError } = formState;
  formSubmit.disabled = sending;
  formSubmit.textContent = sending ? '보내는 중...' : '보내기';
  contactForm.setAttribute('aria-busy', String(sending));
  formError.textContent = submitError;
};

// 입력할 때마다 값을 상태에 반영하고, 이미 한 번 건드린 칸이면 바로 다시 검사한다
contactForm.addEventListener('input', (event) => {
  const { name: field, value } = event.target;
  if (!FIELDS.includes(field)) return;

  formState.values[field] = value;
  validateField(field);
  if (formState.submitted) {
    formState.submitted = false;
    renderFormSuccess();
  }
  if (formState.submitError) {
    formState.submitError = '';
    renderSubmitState();
  }
  if (field === 'message') renderCharCount();
  renderField(field);
});

// 칸을 벗어날 때(focusout) 처음으로 "건드린 칸"으로 표시한다
contactForm.addEventListener('focusout', (event) => {
  const { name: field } = event.target;
  if (!FIELDS.includes(field) || !formState.values[field]) return;

  formState.touched[field] = true;
  validateField(field);
  renderField(field);
});

// Formspree로 실제 전송한다. 실패하면 이유를 담은 Error를 던진다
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

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출 동작)을 막는다
  if (formState.sending) return;

  FIELDS.forEach((field) => {
    formState.touched[field] = true;
    validateField(field);
    renderField(field);
  });

  const firstInvalid = FIELDS.find((field) => formState.errors[field]);
  if (firstInvalid) {
    contactForm.elements[firstInvalid].focus();
    return;
  }

  const name = formState.values.name.trim();

  if (FORMSPREE_FORM_ID) {
    formState.sending = true;
    formState.submitError = '';
    renderSubmitState();
    try {
      await sendToFormspree();
      formState.sentForReal = true;
    } catch (error) {
      formState.submitError =
        error instanceof TypeError
          ? '네트워크에 연결할 수 없어 메시지를 보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.'
          : error.message;
      return; // 입력한 내용은 그대로 두어 다시 보낼 수 있게 한다
    } finally {
      formState.sending = false;
      renderSubmitState();
    }
  } else {
    formState.sentForReal = false;
  }

  // 성공: 상태를 처음으로 되돌리고 성공 메시지를 그린다
  contactForm.reset();
  FIELDS.forEach((field) => {
    formState.values[field] = '';
    formState.errors[field] = '';
    formState.touched[field] = false;
    renderField(field);
  });
  formState.submitted = true;
  renderCharCount();
  renderFormSuccess(name); // textContent로 넣으므로 따로 이스케이프할 필요가 없다
});

/* 9. 기타 ------------------------------------------------------------------ */
yearEl.textContent = new Date().getFullYear();
