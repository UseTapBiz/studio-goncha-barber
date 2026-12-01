/* ==========================================================================
   Carousel / Gallery — Studio Goncha Barber
   Carrossel acessível com navegação por teclado, touch/swipe e autoplay opcional
   ========================================================================== */

(function() {
  'use strict';

  const track = document.querySelector('[data-gallery-track]');
  const prevBtn = document.querySelector('[data-gallery-prev]');
  const nextBtn = document.querySelector('[data-gallery-next]');
  const dotsContainer = document.querySelector('[data-gallery-dots]');
  const slides = track ? track.querySelectorAll('[data-gallery-slide]') : [];

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 5000;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Criar dots
  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'gallery__dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Slide ${index + 1}`);
      dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  // Atualizar posição do track
  function updateTrack() {
    const translateX = -currentIndex * 100;
    track.style.transform = `translateX(${translateX}%)`;
  }

  // Atualizar botões de navegação
  function updateNavButtons() {
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;
  }

  // Atualizar dots
  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.gallery__dot');
    dots.forEach((dot, index) => {
      const isActive = index === currentIndex;
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      dot.classList.toggle('gallery__dot--active', isActive);
    });
  }

  // Ir para slide específico
  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;
    updateTrack();
    updateNavButtons();
    updateDots();
    resetAutoplay();
  }

  // Próximo slide
  function nextSlide() {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
  }

  // Slide anterior
  function prevSlide() {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
  }

  // Autoplay
  function startAutoplay() {
    if (isReducedMotion || slides.length <= 1) return;
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Event listeners: botões
  if (prevBtn) {
    prevBtn.addEventListener('click', prevSlide);
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', nextSlide);
  }

  // Pausar autoplay no hover/foco
  const gallery = document.querySelector('[data-gallery]');
  if (gallery) {
    gallery.addEventListener('mouseenter', stopAutoplay);
    gallery.addEventListener('mouseleave', startAutoplay);
    gallery.addEventListener('focusin', stopAutoplay);
    gallery.addEventListener('focusout', startAutoplay);
  }

  // Touch/swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  }

  function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    startAutoplay();
  }

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }

  if (track) {
    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchend', handleTouchEnd, { passive: true });
  }

  // Navegação por teclado
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('[data-gallery]')) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      }
    }
  });

  // Inicialização
  createDots();
  updateNavButtons();
  startAutoplay();

  // Reagir a mudanças de prefers-reduced-motion
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  motionQuery.addEventListener('change', (e) => {
    if (e.matches) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  // Expor API pública para debug/testes se necessário
  window.StudioGonchaGallery = {
    goToSlide,
    nextSlide,
    prevSlide,
    getCurrentIndex: () => currentIndex,
    getSlideCount: () => slides.length
  };
})();