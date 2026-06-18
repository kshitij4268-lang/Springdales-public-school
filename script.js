// ============================================
// SPRING DALES SCHOOL - MAIN JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let sliderInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function startAutoSlide() {
    sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5500);
  }

  function resetTimer() {
    clearInterval(sliderInterval);
    startAutoSlide();
  }

  document.getElementById('prevSlide').addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    resetTimer();
  });
  document.getElementById('nextSlide').addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    resetTimer();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetTimer();
    });
  });

  startAutoSlide();


  // ===== MOBILE NAV =====
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  const navClose = document.getElementById('navClose');

  hamburger.addEventListener('click', () => {
    mainNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function closeNav() {
    mainNav.classList.remove('open');
    document.body.style.overflow = '';
    // Close all dropdowns
    document.querySelectorAll('.has-dropdown').forEach(d => d.classList.remove('open'));
  }

  navClose.addEventListener('click', closeNav);

  // Click outside nav to close
  document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('open') &&
        !mainNav.contains(e.target) &&
        e.target !== hamburger) {
      closeNav();
    }
  });

  // Mobile dropdown toggles
  document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = this.closest('.has-dropdown');
        const isOpen = parent.classList.contains('open');
        document.querySelectorAll('.has-dropdown').forEach(d => d.classList.remove('open'));
        if (!isOpen) parent.classList.add('open');
      }
    });
  });


  // ===== STICKY HEADER SHADOW =====
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.style.boxShadow = '0 4px 30px rgba(26,58,107,0.18)';
    } else {
      header.style.boxShadow = '0 2px 20px rgba(26,58,107,0.1)';
    }
  });


  // ===== SCROLL TO TOP BUTTON =====
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ===== STATS COUNTER ANIMATION =====
  const statNums = document.querySelectorAll('.stat-num');
  let statAnimated = false;

  function animateStats() {
    if (statAnimated) return;
    statNums.forEach(num => {
      const target = parseInt(num.getAttribute('data-target'));
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        num.textContent = Math.floor(current).toLocaleString();
      }, 16);
    });
    statAnimated = true;
  }

  // Intersection observer for stats
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) animateStats();
    }, { threshold: 0.3 });
    observer.observe(statsSection);
  }


  // ===== ACADEMICS TABS =====
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      const tabId = this.getAttribute('data-tab');
      const pane = document.getElementById(tabId);
      if (pane) pane.classList.add('active');
    });
  });


  // ===== GALLERY FILTER =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.getAttribute('data-filter');
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.opacity = '1';
          item.style.pointerEvents = 'all';
          item.style.transform = '';
        } else {
          item.style.opacity = '0.15';
          item.style.pointerEvents = 'none';
          item.style.transform = 'scale(0.97)';
        }
        item.style.transition = 'all 0.3s ease';
      });
    });
  });


  // ===== TESTIMONIALS SLIDER =====
  const track = document.querySelector('.testimonial-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const tPrev = document.getElementById('tPrev');
  const tNext = document.getElementById('tNext');
  let tIndex = 0;
  let visibleCards = getVisibleCards();

  function getVisibleCards() {
    return window.innerWidth <= 768 ? 1 : window.innerWidth <= 1100 ? 2 : 3;
  }

  function updateTestimonials() {
    visibleCards = getVisibleCards();
    const maxIndex = cards.length - visibleCards;
    tIndex = Math.min(tIndex, maxIndex);
    const cardWidth = 100 / visibleCards;
    track.style.transform = `translateX(-${tIndex * cardWidth}%)`;
    cards.forEach(card => {
      card.style.minWidth = `calc(${cardWidth}% - ${(visibleCards - 1) * 28 / visibleCards}px)`;
    });
  }

  tPrev.addEventListener('click', () => {
    if (tIndex > 0) { tIndex--; updateTestimonials(); }
  });
  tNext.addEventListener('click', () => {
    const maxIndex = cards.length - visibleCards;
    if (tIndex < maxIndex) { tIndex++; updateTestimonials(); }
  });

  window.addEventListener('resize', updateTestimonials);
  updateTestimonials();


  // ===== ADMISSION FORM =====
  const admissionForm = document.getElementById('admissionForm');
  const successModal = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');

  if (admissionForm) {
    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();
      successModal.classList.add('active');
    });
  }

  function closeModal() {
    successModal.classList.remove('active');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', () => {
    closeModal();
    admissionForm.reset();
  });

  successModal.addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });


  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = header.offsetHeight + 10;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
        if (mainNav.classList.contains('open')) closeNav();
      }
    });
  });


  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav ul > li > a[href^="#"]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + header.offsetHeight + 50;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);


  // ===== SCROLL REVEAL ANIMATION =====
  const revealEls = document.querySelectorAll('.why-card, .facility-card, .stat-item, .contact-card, .testimonial-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, (Array.from(revealEls).indexOf(entry.target) % 4) * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    revealObserver.observe(el);
  });

});
