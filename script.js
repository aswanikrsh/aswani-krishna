
/* ASWANI KRISHNA C — Portfolio interactions + progressive GSAP enhancements */
(() => {
  'use strict';

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.nav-link').forEach(link =>
    link.addEventListener('click', () => {
      nav?.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    })
  );


  // ==========================================
  // AUTOMATIC COPYRIGHT YEAR
  // ==========================================

  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==========================================
  // SCROLL PROGRESS INDICATOR
  // ==========================================

  const progress = document.querySelector('.scroll-progress');
  let ticking = false;

  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress) {
      progress.style.width =
        `${max > 0 ? window.scrollY / max * 100 : 0}%`;
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });

  updateScroll();


  // ==========================================
  // ACCESSIBILITY AND POINTER DETECTION
  // ==========================================

  const reduceMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finePointer =
    window.matchMedia('(pointer:fine)').matches;


  // ==========================================
  // ACTIVE NAVIGATION STATE
  // ==========================================

  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-link')];

  if ('IntersectionObserver' in window) {

    const sectionObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          links.forEach(link => {

            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );

          });

        }

      });

    }, {
      rootMargin: '-38% 0px -52% 0px'
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // ==========================================
  // EXISTING TYPEWRITER EFFECT
  // ==========================================

  const typingTarget = document.querySelector('.typing-word');

  const expertiseWords = [
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Computer Vision'
  ];

  if (typingTarget) {

    if (reduceMotion) {

      typingTarget.textContent = expertiseWords[0];

      typingTarget.setAttribute(
        'aria-label',
        expertiseWords[0]
      );

    } else {

      let wordIndex = 0;
      let charIndex = expertiseWords[0].length;
      let deleting = true;

      typingTarget.textContent = expertiseWords[0];

      const typeNext = () => {

        const currentWord = expertiseWords[wordIndex];

        if (deleting) {

          charIndex = Math.max(0, charIndex - 1);

          typingTarget.textContent =
            currentWord.slice(0, charIndex);

          if (charIndex === 0) {

            deleting = false;

            wordIndex =
              (wordIndex + 1) % expertiseWords.length;

            window.setTimeout(typeNext, 260);

            return;
          }

          window.setTimeout(typeNext, 42);

        } else {

          const nextWord = expertiseWords[wordIndex];

          charIndex = Math.min(
            nextWord.length,
            charIndex + 1
          );

          typingTarget.textContent =
            nextWord.slice(0, charIndex);

          if (charIndex === nextWord.length) {

            typingTarget.setAttribute(
              'aria-label',
              nextWord
            );

            deleting = true;

            window.setTimeout(typeNext, 1550);

            return;
          }

          window.setTimeout(typeNext, 78);

        }

      };

      window.setTimeout(typeNext, 1700);

    }

  }


  // ==========================================
  // PROJECT GITHUB NAVIGATION ENHANCEMENT
  // ==========================================

  /*
    Project repository links are maintained in index.html.

    Each project card contains:
    <a class="project-card-link"
       href="YOUR_GITHUB_REPOSITORY_URL"
       target="_blank"
       rel="noopener noreferrer">

    This enhancement keeps the existing card interactions
    and provides keyboard-accessible link behaviour.
  */

  document.querySelectorAll('.project-card').forEach(card => {

    const projectLink = card.querySelector('.project-card-link');

    if (!projectLink) return;

    // Keep the project card available to keyboard users.
    projectLink.setAttribute('aria-label',
      projectLink.getAttribute('aria-label') ||
      'View project GitHub repository'
    );

  });


  // ==========================================
  // POINTER-FOLLOWING GLOW AND SUBTLE CARD TILT
  // ==========================================

  if (!reduceMotion && finePointer) {

    document.querySelectorAll('.project-card').forEach(card => {

      card.addEventListener('pointermove', event => {

        const rect = card.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        card.style.setProperty(
          '--pointer-x',
          `${x * 100}%`
        );

        card.style.setProperty(
          '--pointer-y',
          `${y * 100}%`
        );

        card.style.setProperty(
          '--tilt-x',
          `${(-(y - .5) * 1.2).toFixed(2)}deg`
        );

        card.style.setProperty(
          '--tilt-y',
          `${((x - .5) * 1.2).toFixed(2)}deg`
        );

      });

      card.addEventListener('pointerleave', () => {

        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');

      });

    });

  }


  // ==========================================
  // GSAP PROGRESSIVE ANIMATION ENHANCEMENTS
  // ==========================================

  function initGsap() {

    if (
      reduceMotion ||
      !window.gsap ||
      !window.ScrollTrigger
    ) {

      document.querySelectorAll(
        '.reveal, .reveal-item, .title-line'
      ).forEach(el => {
        el.classList.add('is-visible');
      });

      return;

    }

    const gsap = window.gsap;

    gsap.registerPlugin(window.ScrollTrigger);

    gsap.config({
      nullTargetWarn: false
    });


    // ========================================
    // PREPARE REVEAL ELEMENTS
    // ========================================

    document.querySelectorAll(
      '.reveal, .reveal-item, .title-line'
    ).forEach(el => {

      el.classList.add('gsap-ready');

      el.classList.remove('is-visible');

    });


    // ========================================
    // HERO ANIMATION
    // ========================================

    const hero = gsap.timeline({
      defaults: {
        ease: 'power3.out'
      }
    });

    hero
      .from('.hero-copy .eyebrow', {
        y: 18,
        autoAlpha: 0,
        duration: .7
      })

      .from('.hero-title .title-line', {
        yPercent: 115,
        autoAlpha: 0,
        duration: .95,
        stagger: .13
      }, '-=.35')

      .from(
        '.hero-role, .hero-description, .hero-actions, .social-links',
        {
          y: 22,
          autoAlpha: 0,
          duration: .7,
          stagger: .12
        },
        '-=.48'
      )

      .from('.hero-art', {
        scale: .96,
        autoAlpha: 0,
        duration: 1.1
      }, '-=1.05');


    // ========================================
    // SECTION REVEAL ANIMATIONS
    // ========================================

    gsap.utils.toArray(
      'main section:not(.hero) .section-kicker, ' +
      '.section-topline, ' +
      '.about-heading, ' +
      '.about-body, ' +
      '.about-bottom, ' +
      '.contact-panel'
    ).forEach(el => {

      gsap.from(el, {

        y: 28,
        autoAlpha: 0,
        duration: .85,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }

      });

    });


    // ========================================
    // SKILLS, PROJECTS AND TIMELINE ANIMATIONS
    // ========================================

    gsap.utils.toArray(
      '.skill-group, .project-card, .timeline-item'
    ).forEach((el, index) => {

      gsap.from(el, {

        y: 34,
        autoAlpha: 0,
        duration: .75,
        delay: (index % 3) * .07,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: el,
          start: 'top 91%',
          once: true
        }

      });

    });


    // ========================================
    // HERO ART GLOW ANIMATION
    // ========================================

    gsap.to('.art-glow', {

      scale: 1.12,
      opacity: .9,
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'

    });


    // ========================================
    // PROJECT CARD TILT RESET
    // ========================================

    if (finePointer) {

      gsap.utils.toArray('.project-card').forEach(card => {

        card.addEventListener('pointerleave', () => {

          gsap.to(card, {

            rotateX: 0,
            rotateY: 0,
            duration: .45,
            ease: 'power2.out'

          });

        });

      });

    }


    // ========================================
    // REFRESH SCROLLTRIGGER AFTER PAGE LOAD
    // ========================================

    window.addEventListener(
      'load',
      () => window.ScrollTrigger.refresh(),
      { once: true }
    );

  }


  // ==========================================
  // INITIALIZE GSAP
  // ==========================================

  // defer scripts load in document order;
  // run after the GSAP CDN scripts have resolved.

  initGsap();

})();
