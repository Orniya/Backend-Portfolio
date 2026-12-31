import { PROFILE_LINKS, PROJECT_CATEGORIES, PROJECTS, SKILLS } from './data.js';

const THEME_STORAGE_KEY = 'orniya-theme';

/* ==========================================================================
   ICON SVG STRINGS
   ========================================================================== */

const ICONS = {
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"><circle cx="12" cy="12" r="4.5"></circle><line x1="12" y1="2" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"></line><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"></line><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"></line></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
};

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.hidden = false;

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 4500);
}

function initToast() {
  const closeBtn = document.getElementById('toast-close');
  const toast = document.getElementById('toast');
  if (!closeBtn || !toast) return;

  closeBtn.addEventListener('click', () => {
    toast.hidden = true;
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
  });
}

/* ==========================================================================
   THEME TOGGLE (LIGHT / DARK + LOCALSTORAGE + SYSTEM PREFERENCE)
   ========================================================================== */

function getCurrentTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  return current === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme, persist = false) {
  document.documentElement.setAttribute('data-theme', theme);

  const metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#111111' : '#FFFFFF');
  }

  const toggleBtn = document.getElementById('theme-toggle');
  const toggleIcon = document.getElementById('theme-toggle-icon');
  const toggleLabel = document.getElementById('theme-toggle-label');

  const isDark = theme === 'dark';
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }
  if (toggleIcon) {
    toggleIcon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
  }
  if (toggleLabel) {
    toggleLabel.textContent = isDark ? 'LIGHT' : 'DARK';
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures (e.g., restricted browsing mode)
    }
  }
}

function initThemeToggle() {
  applyTheme(getCurrentTheme(), false);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, true);
    });
  }

  // Respect system preference changes if the user hasn't saved a manual choice
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        saved = null;
      }
      if (saved !== 'dark' && saved !== 'light') {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleSystemChange);
    }
  }
}

/* ==========================================================================
   MOBILE NAVIGATION DRAWER
   ========================================================================== */

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-toggle');
  const menuIcon = document.getElementById('menu-toggle-icon');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  const setOpen = (isOpen) => {
    mobileNav.hidden = !isOpen;
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    if (menuIcon) {
      menuIcon.innerHTML = isOpen ? ICONS.close : ICONS.menu;
    }
  };

  menuBtn.addEventListener('click', () => {
    setOpen(mobileNav.hidden);
  });

  // Close when a mobile nav link is clicked
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Close on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  // Close when resizing up to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && !mobileNav.hidden) {
      setOpen(false);
    }
  });
}

/* ==========================================================================
   ACTIVE NAVIGATION SCROLL-SPY
   ========================================================================== */

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  if (sections.length === 0 || navLinks.length === 0) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('data-nav-link') === sectionId;
      link.classList.toggle('is-active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      rootMargin: '-25% 0px -55% 0px',
      threshold: [0.1, 0.25, 0.5, 0.75],
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   SAFE HTML ESCAPING HELPER
   ========================================================================== */

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   RENDER SKILLS
   ========================================================================== */

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = SKILLS.map(
    (group) => `
      <article class="skill-card">
        <div class="skill-card-head">
          <h3 class="skill-card-title">${escapeHtml(group.category)}</h3>
          <span class="skill-card-index">${escapeHtml(group.index)}</span>
        </div>
        <ul class="skill-tags" aria-label="${escapeHtml(group.category)} technologies">
          ${group.items
            .map((item) => `<li class="skill-tag">${escapeHtml(item)}</li>`)
            .join('')}
        </ul>
      </article>
    `
  ).join('');
}

/* ==========================================================================
   RENDER PROJECTS & FILTERING
   ========================================================================== */

function buildProjectCardHtml(project) {
  const isFeatured = Boolean(project.featured);
  const techTags = project.technologies
    .map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`)
    .join('');

  const featureItems = project.features
    .map((feat) => `<li class="project-feature-item">${escapeHtml(feat)}</li>`)
    .join('');

  const hasPlaceholders = project.links.some((link) => !link.url);

  const actionButtons = project.links
    .map((link) => {
      const btnClass = link.type === 'primary' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      if (link.url) {
        return `
          <a href="${escapeHtml(link.url)}" class="${btnClass}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(link.label)}</span>
            ${ICONS.arrowUpRight}
          </a>
        `;
      }
      return `
        <button
          type="button"
          class="${btnClass}"
          data-placeholder-label="${escapeHtml(link.placeholderName)}"
        >
          <span>${escapeHtml(link.label)}</span>
          ${ICONS.arrowUpRight}
        </button>
      `;
    })
    .join('');

  const placeholderHint = hasPlaceholders
    ? `<span class="project-action-meta">Placeholder link${project.links.length > 1 ? 's' : ''} — add final URL in js/data.js</span>`
    : '';

  if (isFeatured) {
    return `
      <article class="project-card project-card-featured">
        <div class="project-card-top">
          <span class="project-number">PROJECT ${escapeHtml(project.number)}</span>
          <span class="project-category-label">${escapeHtml(project.categoryLabel)}</span>
        </div>

        <div class="project-body-split">
          <div>
            <h4 class="project-title">${escapeHtml(project.title)}</h4>
            <p class="project-description">${escapeHtml(project.description)}</p>
            <p class="project-subheading">Technology Stack</p>
            <ul class="project-tech-list" aria-label="${escapeHtml(project.title)} technologies">
              ${techTags}
            </ul>
          </div>

          <div>
            <p class="project-subheading">Key Features</p>
            <ul class="project-features">
              ${featureItems}
            </ul>
          </div>
        </div>

        <div class="project-actions">
          ${actionButtons}
          ${placeholderHint}
        </div>
      </article>
    `;
  }

  return `
    <article class="project-card">
      <div class="project-card-top">
        <span class="project-number">PROJECT ${escapeHtml(project.number)}</span>
        <span class="project-category-label">${escapeHtml(project.categoryLabel)}</span>
      </div>

      <h4 class="project-title">${escapeHtml(project.title)}</h4>
      <p class="project-description">${escapeHtml(project.description)}</p>

      <p class="project-subheading">Technology Stack</p>
      <ul class="project-tech-list" aria-label="${escapeHtml(project.title)} technologies">
        ${techTags}
      </ul>

      <p class="project-subheading">Key Features</p>
      <ul class="project-features">
        ${featureItems}
      </ul>

      <div class="project-actions">
        ${actionButtons}
        ${placeholderHint}
      </div>
    </article>
  `;
}

function renderProjects(activeFilter = 'all') {
  const container = document.getElementById('projects-container');
  if (!container) return;

  const groupsToShow = PROJECT_CATEGORIES.filter(
    (category) => activeFilter === 'all' || category.id === activeFilter
  );

  container.innerHTML = groupsToShow
    .map((category) => {
      const groupProjects = PROJECTS.filter(
        (project) => project.category === category.id
      );
      if (groupProjects.length === 0) return '';

      return `
        <div class="project-group" aria-labelledby="group-${escapeHtml(category.id)}">
          <div class="project-group-heading">
            <h3 class="project-group-title" id="group-${escapeHtml(category.id)}">
              ${escapeHtml(category.label)}
            </h3>
            <span class="project-group-count">
              ${groupProjects.length} ${groupProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>
          <div class="projects-grid">
            ${groupProjects.map(buildProjectCardHtml).join('')}
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-placeholder-label]').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-placeholder-label') || 'This link';
      showToast(`Placeholder: add your ${name} in js/data.js.`);
    });
  });
}

function initProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  if (filterButtons.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter') || 'all';
      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
      renderProjects(filter);
    });
  });
}

/* ==========================================================================
   PROFILE SOCIAL LINKS & EMAIL COPY
   ========================================================================== */

function initProfileLinks() {
  const linkConfig = {
    github: {
      name: 'GitHub',
      url: PROFILE_LINKS.github,
      display: PROFILE_LINKS.github
        ? PROFILE_LINKS.github.replace(/^https?:\/\//, '')
        : 'github.com/<your-username>',
      placeholderHint: 'Placeholder link · Replace in js/data.js',
    },
    linkedin: {
      name: 'LinkedIn',
      url: PROFILE_LINKS.linkedin,
      display: PROFILE_LINKS.linkedin
        ? PROFILE_LINKS.linkedin.replace(/^https?:\/\//, '')
        : 'linkedin.com/in/<your-profile>',
      placeholderHint: 'Placeholder link · Replace in js/data.js',
    },
    telegram: {
      name: 'Telegram',
      url: PROFILE_LINKS.telegramUrl,
      display: PROFILE_LINKS.telegramHandle || '@your_username',
      placeholderHint: 'Placeholder handle & URL · Replace in js/data.js',
    },
  };

  Object.entries(linkConfig).forEach(([key, config]) => {
    const displayEl = document.querySelector(`[data-link-display="${key}"]`);
    if (displayEl) {
      displayEl.textContent = config.display;
    }

    const metaEl = document.querySelector(`[data-link-meta="${key}"]`);
    if (metaEl) {
      metaEl.textContent = config.url ? 'Open profile' : config.placeholderHint;
    }

    const linkElements = document.querySelectorAll(`[data-link-key="${key}"]`);
    linkElements.forEach((el) => {
      if (config.url) {
        el.setAttribute('href', config.url);
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
        el.setAttribute('aria-label', `${config.name} profile`);
      } else {
        el.addEventListener('click', (event) => {
          event.preventDefault();
          showToast(
            `Placeholder: add your ${config.name} URL inside PROFILE_LINKS in js/data.js.`
          );
        });
      }
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  if (!copyBtn || !copyLabel) return;

  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const email = PROFILE_LINKS.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      copyLabel.textContent = 'Copied!';
      showToast(`Email address copied: ${email}`);

      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyLabel.textContent = 'Copy Address';
      }, 2500);
    } catch {
      showToast(`Copy failed — email: ${email}`);
    }
  });
}

function initYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   INITIALIZE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initToast();
  initThemeToggle();
  initMobileMenu();
  renderSkills();
  renderProjects('all');
  initProjectFilters();
  initProfileLinks();
  initCopyEmail();
  initScrollSpy();
  initYear();
});
