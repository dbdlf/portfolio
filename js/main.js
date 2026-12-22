/* ==========================================================================
   포트폴리오 스크립트
   모든 기능은 같은 흐름을 따른다.
     사용자 이벤트 → 상태(state) 변경 → render 함수가 DOM을 상태에 맞게 다시 그림
   ========================================================================== */

'use strict';

/* 0. 설정값: 기준값을 바꾸고 싶으면 여기만 고친다 (README에도 적혀 있음) */
const CONFIG = {
  githubUsername: 'dbdlf',
  navScrollThreshold: 60, // 이 높이(px) 이상 스크롤하면 네비게이션 배경이 바뀐다
  scrollTopThreshold: 300, // 이 높이(px) 이상 스크롤하면 맨 위로 버튼이 나타난다
  revealThreshold: 0.2, // 요소가 20% 보이면 스크롤 애니메이션을 시작한다
  themeStorageKey: 'portfolio-theme',
  // Hero에서 한 글자씩 나타날 문구와 속도(ms)
  typingPhrases: ['AI Engineer, in progress.', 'Learning NLP & LLM.', 'From model to service.'],
  typingSpeed: 110,
  erasingSpeed: 50,
  typingPause: 1800,
  // Formspree에서 폼을 만들면 나오는 주소 https://formspree.io/f/abcdwxyz 의 마지막 부분.
  // 비워 두면 메일을 보내지 않는 데모로 동작한다. (공개되어도 되는 값이라 비밀 키가 아니다)
  formspreeId: '',
  formTimeout: 15000,
};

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
const projectFilters = document.querySelector('#project-filters');
const contactForm = document.querySelector('#contact-form');
const formSubmit = document.querySelector('#form-submit');
const formStatus = document.querySelector('#form-status');
const typingText = document.querySelector('#typing-text');
const sealButton = document.querySelector('#seal-button');
const sealBubble = document.querySelector('#seal-bubble');
const messageCount = document.querySelector('#message-count');
const yearEl = document.querySelector('#year');

/* 2. 다크 모드 -------------------------------------------------------------
   흐름: 토글 클릭 → themeState.saved 변경 + localStorage 저장 → renderTheme()
         시스템 설정 변경 → themeState.system 변경 → renderTheme()
   사용자가 직접 고른 값(saved)이 있으면 그것을, 없으면 시스템 설정을 따른다.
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

const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const toThemeName = (isDark) => (isDark ? 'dark' : 'light');

const savedTheme = readSavedTheme();
const themeState = {
  saved: ['light', 'dark'].includes(savedTheme) ? savedTheme : null,
  system: toThemeName(systemDarkQuery.matches),
};

const getTheme = () => themeState.saved ?? themeState.system;

const renderTheme = () => {
  const theme = getTheme();
  const isDark = theme === 'dark';

  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const setTheme = (theme) => {
  themeState.saved = theme;
  saveTheme(theme);
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark');
});

// 페이지를 보는 중에 시스템 테마가 바뀌면 바로 반영한다 (직접 고른 값이 없을 때만 화면이 바뀐다)
systemDarkQuery.addEventListener('change', ({ matches }) => {
  themeState.system = toThemeName(matches);
  renderTheme();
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
         → renderProjects()가 status에 맞는 화면을 그린다.
         필터 버튼 클릭 → filter 변경 → 고른 언어의 카드만 다시 그린다. */
const ALL_LANGUAGES = '전체';
const NO_LANGUAGE = '기타'; // GitHub가 언어를 알아내지 못한 저장소(문서 위주)

let projectsState = {
  status: 'idle', // 'idle' | 'loading' | 'success' | 'empty' | 'error'
  repos: [],
  filter: ALL_LANGUAGES,
  errorMessage: '',
};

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

// 프로젝트 객체 하나 → 카드 HTML 문자열 (템플릿 리터럴)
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

const getLanguage = ({ language }) => language ?? NO_LANGUAGE;

// 저장소 목록에서 언어별 개수를 세어, 많은 순서로 필터 버튼을 만든다
const renderFilters = () => {
  const { status, repos, filter } = projectsState;
  if (status !== 'success') {
    projectFilters.innerHTML = '';
    return;
  }

  const counts = new Map();
  repos.map(getLanguage).forEach((language) => {
    counts.set(language, (counts.get(language) ?? 0) + 1);
  });
  const languages = [...counts].sort(
    ([langA, countA], [langB, countB]) => (langA === NO_LANGUAGE) - (langB === NO_LANGUAGE) || countB - countA,
  );

  projectFilters.innerHTML = [[ALL_LANGUAGES, repos.length], ...languages]
    .map(
      ([language, count]) => `
        <button type="button" class="filter-btn" data-language="${escapeHTML(language)}" aria-pressed="${language === filter}">
          ${escapeHTML(language)} ${count}
        </button>`,
    )
    .join('');
};

// 고른 언어의 카드만 그린다. 버튼은 새로 만들지 않고 눌림 표시만 바꿔서 키보드 초점을 지킨다
const renderFilteredProjects = () => {
  const { repos, filter } = projectsState;
  const visibleRepos = repos.filter((repo) => filter === ALL_LANGUAGES || getLanguage(repo) === filter);

  projectFilters.querySelectorAll('.filter-btn').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === filter));
  });
  projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');
  projectsMeta.textContent =
    filter === ALL_LANGUAGES
      ? `GitHub의 공개 저장소 ${repos.length}개를 스타 수 순으로 보여 줍니다. (포크 제외)`
      : `${filter} 저장소 ${visibleRepos.length}개를 보여 줍니다. (전체 ${repos.length}개)`;
  observeReveal(projectsGrid.querySelectorAll('.reveal'));
};

const renderProjects = () => {
  const { status, errorMessage } = projectsState;
  projectsSection.setAttribute('aria-busy', String(status === 'loading'));
  renderFilters();

  switch (status) {
    case 'loading':
      projectsGrid.innerHTML = '';
      projectsStatus.innerHTML = `
        <div class="state state--loading">
          <img class="spinner" src="images/seal-ball.svg" alt="데굴데굴 구르는 아기 하프물범" width="72" height="72">
          <p class="state__title">프로젝트를 불러오는 중...</p>
        </div>`;
      break;

    case 'error':
      projectsGrid.innerHTML = '';
      projectsStatus.innerHTML = `
        <div class="state state--error" role="alert">
          <img class="state__seal" src="images/seal-sad.svg" alt="울고 있는 아기 하프물범" width="120" height="107">
          <p class="state__title">프로젝트를 불러올 수 없습니다</p>
          <p class="state__desc">${escapeHTML(errorMessage)}</p>
          <button type="button" class="btn btn--primary" data-action="retry">다시 시도</button>
        </div>`;
      break;

    case 'empty':
      projectsGrid.innerHTML = '';
      projectsStatus.innerHTML = `
        <div class="state state--empty">
          <img class="state__seal" src="images/seal-sleep.svg" alt="엎드려 자는 아기 하프물범" width="120" height="66">
          <p class="state__title">표시할 프로젝트가 없습니다</p>
          <p class="state__desc">공개 저장소가 생기면 여기에 카드로 나타납니다.</p>
        </div>`;
      projectsMeta.textContent = '아직 공개된 저장소가 없습니다.';
      break;

    case 'success':
      projectsStatus.innerHTML = '';
      renderFilteredProjects();
      break;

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
      .map(toProject);

    setProjectsState({ status: repos.length > 0 ? 'success' : 'empty', repos, filter: ALL_LANGUAGES });
  } catch (error) {
    const message =
      error instanceof TypeError
        ? '네트워크에 연결할 수 없습니다. 인터넷 연결을 확인해 주세요.'
        : error.message;
    setProjectsState({ status: 'error', repos: [], errorMessage: message });
  }
};

// 다시 시도 버튼은 render 때마다 새로 그려지므로, 부모에 한 번만 이벤트를 건다 (이벤트 위임)
projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="retry"]')) {
    fetchProjects();
  }
});

projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;

  projectsState = { ...projectsState, filter: button.dataset.language };
  renderFilteredProjects();
});

fetchProjects();

/* 8. 문의 폼 유효성 검사 & 전송 --------------------------------------------
   흐름: input/submit 이벤트 → formState(values, errors, touched) 변경
         → renderField()가 에러 문구와 테두리 색을 상태에 맞게 표시/숨김
         검사 통과 → status: sending → Formspree 응답에 따라 success / error
         → renderFormStatus()가 버튼과 결과 문구를 그린다. */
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
  status: 'idle', // 'idle' | 'sending' | 'success' | 'error'
  statusMessage: '',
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

const renderFormStatus = () => {
  const { status, statusMessage } = formState;
  const isSending = status === 'sending';

  formSubmit.disabled = isSending;
  formSubmit.textContent = isSending ? '보내는 중...' : '보내기';
  formStatus.textContent = statusMessage; // textContent라서 이름에 태그가 섞여 있어도 안전하다
  formStatus.classList.toggle('show', Boolean(statusMessage));
  formStatus.classList.toggle('is-error', status === 'error');
};

const setFormStatus = (status, statusMessage = '') => {
  formState.status = status;
  formState.statusMessage = statusMessage;
  renderFormStatus();
};

const resetForm = () => {
  contactForm.reset();
  FIELDS.forEach((field) => {
    formState.values[field] = '';
    formState.errors[field] = '';
    formState.touched[field] = false;
    renderField(field);
  });
  renderCharCount();
};

// Formspree로 보낸다. Accept 헤더를 넣어야 안내 페이지로 넘어가지 않고 JSON으로 답이 온다
const sendMessage = async (formData) => {
  const response = await fetch(`https://formspree.io/f/${CONFIG.formspreeId}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
    signal: AbortSignal.timeout(CONFIG.formTimeout),
  });
  if (!response.ok) {
    throw new Error(`Formspree 응답 오류 (HTTP ${response.status})`);
  }
};

// 입력할 때마다 값을 상태에 반영하고, 이미 한 번 건드린 칸이면 바로 다시 검사한다
contactForm.addEventListener('input', (event) => {
  const { name: field, value } = event.target;
  if (!FIELDS.includes(field)) return;

  formState.values[field] = value;
  validateField(field);
  if (['success', 'error'].includes(formState.status)) setFormStatus('idle');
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

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출 동작)을 막는다
  if (formState.status === 'sending') return; // 두 번 보내지 않는다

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

  if (!CONFIG.formspreeId) {
    resetForm();
    setFormStatus('success', `${name}님, 입력을 확인했습니다. 감사합니다! (아직 메일 연결 전이라 실제로 전송되지는 않습니다)`);
    return;
  }

  const formData = new FormData(contactForm);
  setFormStatus('sending');
  try {
    await sendMessage(formData);
    resetForm();
    setFormStatus('success', `${name}님, 메시지를 보냈습니다. 감사합니다!`);
  } catch (error) {
    console.warn('메시지 전송 실패:', error);
    // 적은 내용은 지우지 않고 그대로 둔다
    setFormStatus('error', '메시지를 보내지 못했습니다. 적은 내용은 그대로 있으니 잠시 뒤에 다시 보내 주세요.');
  }
});

/* 9. 타이핑 효과 -----------------------------------------------------------
   흐름: 타이머 → typingState(문구 번호, 글자 수, 지우는 중인지) 변경 → 글자 다시 그리기 */
const typingState = { phraseIndex: 0, length: 0, isErasing: false };

const renderTyping = () => {
  // Array.from으로 나누면 한글·이모지도 한 글자씩 정확히 잘린다
  const letters = Array.from(CONFIG.typingPhrases[typingState.phraseIndex]);
  typingText.textContent = letters.slice(0, typingState.length).join('');
};

const stepTyping = () => {
  const { typingPhrases, typingSpeed, erasingSpeed, typingPause } = CONFIG;
  const fullLength = Array.from(typingPhrases[typingState.phraseIndex]).length;
  let delay = typingState.isErasing ? erasingSpeed : typingSpeed;

  if (!typingState.isErasing && typingState.length === fullLength) {
    typingState.isErasing = true; // 다 썼으면 잠시 보여 준 뒤 지우기 시작
    delay = typingPause;
  } else if (typingState.isErasing && typingState.length === 0) {
    typingState.isErasing = false; // 다 지웠으면 다음 문구로
    typingState.phraseIndex = (typingState.phraseIndex + 1) % typingPhrases.length;
  } else {
    typingState.length += typingState.isErasing ? -1 : 1;
  }

  renderTyping();
  setTimeout(stepTyping, delay);
};

// 움직임 줄이기 설정이면 HTML에 적힌 첫 문구를 그대로 둔다
if (!prefersReducedMotion) stepTyping();

/* 10. 물범 쓰다듬기 --------------------------------------------------------
   흐름: 물범 클릭 → sealState 변경 → 말풍선 문구와 표정 변경 */
const SEAL_LINES = ['뀨!', '기분 좋아요', '한 번 더 해 주세요', '프로젝트도 보고 가세요'];
const sealState = { petCount: 0, isHappy: false };
let sealTimer = null;

const renderSeal = () => {
  const { petCount, isHappy } = sealState;
  sealButton.classList.toggle('is-happy', isHappy);
  if (petCount > 0) sealBubble.textContent = SEAL_LINES[(petCount - 1) % SEAL_LINES.length];
};

sealButton.addEventListener('click', () => {
  sealState.petCount += 1;
  sealState.isHappy = true;
  renderSeal();

  clearTimeout(sealTimer);
  sealTimer = setTimeout(() => {
    sealState.isHappy = false;
    renderSeal();
  }, 1600);
});

/* 11. 기타 ------------------------------------------------------------------ */
yearEl.textContent = new Date().getFullYear();
