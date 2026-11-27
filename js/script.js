/**
 * Catherine Jade Original — Portfolio Script
 * Pure Vanilla JavaScript (no frameworks or external libraries).
 * Handles:
 *  1. Dark / Light Theme Toggle persisted in localStorage
 *  2. Mobile Hamburger Navigation Drawer
 *  3. Scroll-Reveal Animations & Skill Bar Animation
 *  4. Works Page Category Filtering & Project Detail Modal
 *  5. Contact Form Client-Side Validation & Copy Email Action
 *  6. Resilient Image Error Fallback Handling
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'cjo-portfolio-theme';

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
      const labelEl = toggleBtn.querySelector('.theme-label');
      const sunIcon = toggleBtn.querySelector('.icon-sun');
      const moonIcon = toggleBtn.querySelector('.icon-moon');
      if (labelEl) {
        labelEl.textContent = isDark ? 'Light' : 'Dark';
      }
      if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'block' : 'none';
        moonIcon.style.display = isDark ? 'none' : 'block';
      }
    }
  }

  function initThemeToggle() {
    applyTheme(getPreferredTheme());
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage errors
      }
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Menu Toggle
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;

    function closeMenu() {
      mobileNav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked or viewport expands
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Reveal & Skill Bar Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const skillFills = document.querySelectorAll('.skill-fill');
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function fillSkillBar(el) {
      const target = el.getAttribute('data-level');
      if (target) {
        el.style.width = target + '%';
      }
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      skillFills.forEach(fillSkillBar);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('.skill-fill').forEach(fillSkillBar);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     4. Resilient Image Error Fallback
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    document.querySelectorAll('.project-media img').forEach(function (img) {
      img.addEventListener('error', function () {
        img.style.display = 'none';
        if (img.parentElement) {
          img.parentElement.classList.add('is-broken');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Works Page: Category Filtering & Project Detail Modal
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    'restaurant': {
      title: 'Restaurant Reservation Management System',
      category: 'Web',
      year: '2025',
      stack: 'MySQL · SQL · PHP · HTML/CSS',
      image: 'assets/images/resto.png',
      alt: 'Restaurant Reservation Management displayed on a laptop screen',
      summary:
        'A user-friendly restaurant reservation platform designed to simplify table bookings and improve the dining experience. It allows customers to browse available tables, make reservations in advance, and manage their bookings while helping restaurant staff organize reservations and monitor table availability.',
      highlights: [
        'Online table reservation and advance booking functionality',
        'Real-time table availability monitoring',
        'Organized reservation management for restaurant staff',
        'Reduced waiting time and improved dining experience'
      ],
      linkLabel: 'View GitHub Repository',
      linkUrl: 'https://github.com/catherinejadeoriginal-wvsulc/restaurant_reservation_management_system.git'
    },
    'scholarship': {
      title: 'Scholarhip Management System',
      category: 'Web',
      year: '2025',
      stack: 'MySQL · SQL · PHP · HTML/CSS',
      image: 'assets/images/school.png',
      alt: 'Scholarhip Management System shown on desktop monitor',
      summary:
        'A user-friendly scholarship platform designed to simplify the application process and student monitoring. It allows students to apply for scholarships, submit requirements, and track their application status while helping administrators manage applications and student records.',
      highlights: [
        'Online scholarship application',
        'Digital submission of requirements',
        'Application status tracking ',
        'Parent access to monitor their childs scholarship progress'
      ],
      linkLabel: 'View GitHub Repository',
      linkUrl: 'https://github.com/catherinejadeoriginal-wvsulc/scholarship_system.git'
    },
    'one_page': {
      title: 'First One Page Design',
      category: 'Design',
      year: '2024',
      stack: 'HTML · CSS',
      image: 'assets/images/onepage.png',
      alt: 'AutoFlow automated workflow system displayed on an ultrawide screen',
      summary:
        'A simple and responsive one-page website built using HTML and CSS. Designed to present content in a clean, organized layout with a focus on visual appeal and user-friendly navigation.',
      highlights: [
        'Pure HTML and CSS implementation',
        'Responsive design for different screen sizes',
        'Custom styling and visual elements'
      ],
      linkLabel: 'View Project Live',
      linkUrl: 'https://catherineoriginal.netlify.app/'
    },
    'simple-calculator': {
      title: 'Simple Calculator',
      category: 'Web',
      year: '2024',
      stack: 'HTML · CSS · JavaScript',
      image: 'assets/images/kalkyu.png',
      alt: 'Simple calculator interface',
      summary:
        'A basic web-based calculator built using HTML, CSS, and JavaScript. Designed to perform basic arithmetic operations through a simple and interactive interface.',
      highlights: [
        'Basic arithmetic operations',
        'Interactive calculator buttons',
        'JavaScript-based calculations',
        'Responsive design for different screen sizes'
      ],
      linkLabel: 'View Project Live',
      linkUrl: 'https://jadefunctionalcalcu.netlify.app/'
    },
    'neural_runner': {
      title: 'Neural Runner',
      category: 'Other',
      year: '2026',
      stack: 'Typescript · CSS · HTML',
      image: 'assets/images/neural.png',
      alt: 'Architectural interface schematic of Neural Runner',
      summary:
        'An interactive endless runner game inspired by Google offline Dinosaur Game. It allows players to control the character using keyboard inputs or facial expressions detected through a webcam, powered by Google Teachable Machine.',
      highlights: [
        'Dinosaur-style endless runner gameplay',
        'Keyboard-based game controls',
        'Webcam-based facial expression detection',
        'Interactive and engaging gameplay'
      ],
      linkLabel: 'View Project Live',
      linkUrl: 'https://neural-runner-xbiq.vercel.app/'
    },
    'color-visualizer': {
      title: 'Color Visualizer',
      category: 'Other',
      year: '2026',
      stack: 'Typescript',
      image: 'assets/images/visulizer.png',
      alt: 'Color visualizer interface',
      summary:
        'An interactive visualizer that allows users to create colorful particle effects and paint using hand gestures detected through a webcam or a cursor as an alternative. It also provides customization options for color palettes, particle effects, and visual layers.',
      highlights: [
        'Webcam-based hand gesture detection',
        'Touchless gesture-controlled painting',
        'Customizable color palettes',
        'Interactive particle effects and visual layers',
        'Adjustable visual and diagnostic layers'
      ],
      linkLabel: 'View Project Live',
      linkUrl: 'https://color-visualizer-2ohslinj0.vercel.app/'
    },
    'chess-game': {
      title: '16-bit Chess Game',
      category: 'Other',
      year: '2026',
      stack: 'Typescript',
      image: 'assets/images/chess.png',
      alt: '16-bit chess game interface',
      summary:
        'A retro-style chess game that allows players to compete against another human, a built-in AI, or Gemma 3 AI. Built with LM Studio integration, it also features customizable chessboard colors for a more personalized gaming experience.',
      highlights: [
        'Retro 16-bit chess interface',
        'Human vs. Human gameplay',
        'Human vs. AI gameplay',
        'Gemma 3 AI integration through LM Studio',
        'Interactive chess gameplay'
      ],
      linkLabel: 'View Project Live',
      linkUrl: 'https://chessgame-pmwnysyq2-catherinejadeoriginal-wvsulcs-projects.vercel.app/'
    }
  };

  function initWorksPage() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');
    const countLabel = document.getElementById('filter-count');
    const emptyState = document.getElementById('works-empty');

    if (filterButtons.length && projectCards.length) {
      function applyFilter(category) {
        let visibleCount = 0;

        filterButtons.forEach(function (btn) {
          const isMatch = btn.getAttribute('data-filter') === category;
          btn.classList.toggle('is-active', isMatch);
          btn.setAttribute('aria-pressed', String(isMatch));
        });

        projectCards.forEach(function (card) {
          const cardCat = card.getAttribute('data-category');
          const shouldShow = category === 'all' || cardCat === category;
          card.classList.toggle('is-hidden', !shouldShow);
          if (shouldShow) {
            visibleCount += 1;
            card.classList.add('is-visible');
          }
        });

        if (countLabel) {
          countLabel.textContent =
            'Showing ' + visibleCount + (visibleCount === 1 ? ' project' : ' projects');
        }
        if (emptyState) {
          emptyState.classList.toggle('is-visible', visibleCount === 0);
        }
      }

      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const filterValue = btn.getAttribute('data-filter') || 'all';
          applyFilter(filterValue);
        });
      });

      // Apply initial query string filter if present (e.g., works.html?category=Web)
      const params = new URLSearchParams(window.location.search);
      const initialCat = params.get('category');
      if (initialCat && ['all', 'Web', 'Design', 'Others'].includes(initialCat)) {
        applyFilter(initialCat);
      } else {
        applyFilter('all');
      }
    }

    // Project Detail Modal
    const modalBackdrop = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalMeta = document.getElementById('modal-meta');
    const modalSummary = document.getElementById('modal-summary');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalStack = document.getElementById('modal-stack');
    const modalLink = document.getElementById('modal-link');
    const modalMedia = document.getElementById('modal-media');

    if (!modalBackdrop) return;

    let lastFocusedElement = null;

    function openProjectModal(projectId) {
      const data = PROJECT_DETAILS[projectId];
      if (!data) return;

      lastFocusedElement = document.activeElement;

      if (modalTitle) modalTitle.textContent = data.title;
      if (modalMeta) modalMeta.textContent = data.category + ' · ' + data.year;
      if (modalSummary) modalSummary.textContent = data.summary;
      if (modalStack) modalStack.textContent = data.stack;
      if (modalLink) {
        modalLink.textContent = data.linkLabel;
        modalLink.setAttribute('href', data.linkUrl);
      }

      if (modalHighlights) {
        modalHighlights.innerHTML = '';
        data.highlights.forEach(function (point) {
          const li = document.createElement('li');
          li.textContent = point;
          modalHighlights.appendChild(li);
        });
      }

      if (modalMedia) {
        if (data.image) {
          modalMedia.style.display = 'block';
          modalMedia.innerHTML =
            '<img src="' +
            data.image +
            '" alt="' +
            data.alt +
            '" referrerpolicy="no-referrer">';
        } else {
          modalMedia.style.display = 'none';
          modalMedia.innerHTML = '';
        }
      }

      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeProjectModal() {
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    document.querySelectorAll('[data-project-id]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const id = trigger.getAttribute('data-project-id');
        if (id) openProjectModal(id);
      });
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Contact Form Validation & Copy Email Action
     ------------------------------------------------------------------------ */
  function initContactPage() {
    const form = document.getElementById('contact-form');
    const successBox = document.getElementById('form-success');
    const resetBtn = document.getElementById('reset-form-btn');
    const copyBtn = document.getElementById('copy-email-btn');

    if (copyBtn) {
      const email = 'catherinejade.original@wvsu.edu.ph';
      let copyResetTimer = null;

      function showCopyStatus(message) {
        copyBtn.textContent = message;
        if (copyResetTimer) {
          clearTimeout(copyResetTimer);
        }
        copyResetTimer = setTimeout(function () {
          copyBtn.textContent = 'Copy email address';
        }, 2200);
      }

      function fallbackCopy() {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.top = '-9999px';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();

        let copied = false;
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(helper);

        // If the browser still refuses clipboard access, show the address so
        // the visitor can copy it manually.
        showCopyStatus(copied ? 'Email copied' : email);
      }

      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            showCopyStatus('Email copied');
          }).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
      });
    }

    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    function setFieldError(input, errorMessage) {
      const group = input ? input.closest('.form-group') : null;
      const errorEl = group ? group.querySelector('.form-error') : null;
      if (!group || !errorEl) return false;

      if (errorMessage) {
        group.classList.add('has-error');
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = errorMessage;
        return false;
      } else {
        group.classList.remove('has-error');
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
        return true;
      }
    }

    function validateName() {
      const val = nameInput.value.trim();
      if (!val) return setFieldError(nameInput, 'Please enter your name.');
      if (val.length < 2) return setFieldError(nameInput, 'Name must be at least 2 characters.');
      return setFieldError(nameInput, '');
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val) return setFieldError(emailInput, 'Please enter your email address.');
      if (!emailPattern.test(val)) {
        return setFieldError(emailInput, 'Please enter a valid email address (e.g. name@example.com).');
      }
      return setFieldError(emailInput, '');
    }

    function validateSubject() {
      const val = subjectInput.value.trim();
      if (!val) return setFieldError(subjectInput, 'Please add a short subject.');
      if (val.length < 3) return setFieldError(subjectInput, 'Subject must be at least 3 characters.');
      return setFieldError(subjectInput, '');
    }

    function validateMessage() {
      const val = messageInput.value.trim();
      if (!val) return setFieldError(messageInput, 'Please write your message.');
      if (val.length < 10) {
        return setFieldError(messageInput, 'Message should be at least 10 characters.');
      }
      return setFieldError(messageInput, '');
    }

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const validName = validateName();
      const validEmail = validateEmail();
      const validSubject = validateSubject();
      const validMessage = validateMessage();

      if (!validName || !validEmail || !validSubject || !validMessage) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const senderName = nameInput.value.trim();
      const successNameEl = document.getElementById('success-sender-name');
      if (successNameEl) {
        successNameEl.textContent = senderName;
      }

      form.style.display = 'none';
      if (successBox) {
        successBox.classList.add('is-visible');
        successBox.focus();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        [nameInput, emailInput, subjectInput, messageInput].forEach(function (input) {
          setFieldError(input, '');
        });
        if (successBox) successBox.classList.remove('is-visible');
        form.style.display = 'flex';
        nameInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileMenu();
    initScrollReveal();
    initImageFallbacks();
    initWorksPage();
    initContactPage();
    initFooterYear();
  });
})();
