document.addEventListener('DOMContentLoaded', () => {
  /* Header con estado de scroll */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menú mobile */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Selector de color del producto */
  const swatches = document.querySelectorAll('.color-swatch');
  const selectedLabel = document.querySelector('.selected-color');
  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('is-active'));
      swatch.classList.add('is-active');

      const targetId = swatch.getAttribute('data-target');
      document.querySelectorAll('.color-bike img').forEach((img) => {
        img.classList.toggle('is-active', img.id === targetId);
      });

      if (selectedLabel) {
        selectedLabel.textContent = swatch.getAttribute('data-color-name') || '';
      }
    });
  });

  /* FAQ acordeón */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* Video: toggle de sonido */
  const soundBtn = document.querySelector('.video-sound');
  const videoEl = document.querySelector('.video-real');
  if (soundBtn && videoEl) {
    soundBtn.addEventListener('click', () => {
      videoEl.muted = !videoEl.muted;
      const isMuted = videoEl.muted;
      soundBtn.setAttribute('aria-pressed', String(!isMuted));
      soundBtn.setAttribute('aria-label', isMuted ? 'Activar sonido' : 'Silenciar');
      soundBtn.innerHTML = isMuted
        ? '<i class="bi bi-volume-mute-fill"></i>'
        : '<i class="bi bi-volume-up-fill"></i>';
    });
  }

  /* Reveal on scroll */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
