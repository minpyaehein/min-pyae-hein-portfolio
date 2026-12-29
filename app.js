const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
function updateThemeLabel() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeButton.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  themeButton.title = 'Switch to ' + next + ' mode';
}
updateThemeLabel();
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try { localStorage.setItem('portfolio-theme', theme); } catch {}
  updateThemeLabel();
});
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
matchMedia('(min-width: 801px)').addEventListener('change', closeMenu);
const links = [...document.querySelectorAll('.nav-link')];
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
const header = document.querySelector('.site-header');
let navigationTarget = null;
function setActiveNavigation(index) {
  links.forEach((link, i) => {
    link.classList.toggle('active', i === index);
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function selectNavigationTarget(hash) {
  const index = links.findIndex(link => link.getAttribute('href') === hash);
  if (index < 0) return false;
  navigationTarget = index;
  setActiveNavigation(index);
  return true;
}
function updateNavigation() {
  if (navigationTarget !== null) {
    setActiveNavigation(navigationTarget);
    return;
  }
  const threshold = header.offsetHeight + 24;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) index = i;
  });
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) index = sections.length - 1;
  setActiveNavigation(index);
}
// Keep the clicked destination active while the browser scrolls. Near the
// bottom, About may be visible without being able to reach the top edge.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor && selectNavigationTarget(anchor.getAttribute('href'))) closeMenu();
});
window.addEventListener('hashchange', () => {
  if (!selectNavigationTarget(window.location.hash)) {
    navigationTarget = null;
    updateNavigation();
  }
});
function resumeScrollNavigation() {
  if (navigationTarget === null) return;
  navigationTarget = null;
  updateNavigation();
}
window.addEventListener('wheel', resumeScrollNavigation, { passive: true });
window.addEventListener('touchmove', resumeScrollNavigation, { passive: true });
window.addEventListener('keydown', event => {
  const scrollKeys = ['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'];
  const spaceScroll = event.key === ' ' && !event.target?.closest?.('button, a, input, textarea, select, [contenteditable]');
  if (scrollKeys.includes(event.key) || spaceScroll) resumeScrollNavigation();
});
window.addEventListener('pointerdown', event => {
  if (event.clientX >= document.documentElement.clientWidth) resumeScrollNavigation();
});
let pending = false;
window.addEventListener('scroll', () => {
  if (!pending) {
    pending = true;
    requestAnimationFrame(() => { updateNavigation(); pending = false; });
  }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
if (!selectNavigationTarget(window.location.hash)) updateNavigation();
document.querySelector('#year').textContent = new Date().getFullYear();

const filterButtons = [...document.querySelectorAll('.filter-button')];
const featuredProjects = [...document.querySelectorAll('.featured-card')];
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    featuredProjects.forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
    });
  });
});

// The profile links remain available if the public GitHub API is unreachable.
async function loadRepositories() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://api.github.com/users/minpyaehein/repos?sort=updated&per_page=100', { signal: controller.signal });
    if (!response.ok) return;
    const featuredNames = new Set(['asset-management', 'aquaguard-ai', 'email-agentic-bot', 'nlp-analytics-agent', 'project-management']);
    const repositories = (await response.json()).filter(repo => !repo.fork && !repo.archived && !featuredNames.has(repo.name.toLowerCase())).slice(0, 6);
    if (!repositories.length) return;
    const grid = document.querySelector('#repository-grid');
    for (const repo of repositories) {
      const card = document.createElement('a');
      card.className = 'repo-card';
      card.href = repo.html_url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      const title = document.createElement('h4');
      title.textContent = repo.name;
      const description = document.createElement('p');
      description.textContent = repo.description || 'Public GitHub repository.';
      const meta = document.createElement('div');
      meta.className = 'repo-meta';
      meta.textContent = [repo.language, '★ ' + repo.stargazers_count].filter(Boolean).join('  ·  ');
      card.append(title, description, meta);
      grid.append(card);
    }
    document.querySelector('#repository-section').hidden = false;
  } catch {
    // Keep the direct GitHub link as the fallback.
  } finally {
    clearTimeout(timeout);
  }
}
loadRepositories();
