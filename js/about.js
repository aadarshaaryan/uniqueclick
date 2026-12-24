// ================= NAVBAR SCROLL EFFECT =================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ================= MOBILE FULL-SCREEN MENU =================
const mobileMenu = document.getElementById('mobile-menu');
const btnMenuOpen = document.getElementById('btn-menu-open');
const btnMenuClose = document.getElementById('btn-menu-close');

function openMobileMenu() {
  if (!mobileMenu || !btnMenuOpen) return;
  mobileMenu.classList.add('open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  btnMenuOpen.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
}

function closeMobileMenu() {
  if (!mobileMenu || !btnMenuOpen) return;
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  btnMenuOpen.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

if (btnMenuOpen && btnMenuClose && mobileMenu) {
  btnMenuOpen.addEventListener('click', openMobileMenu);
  btnMenuClose.addEventListener('click', closeMobileMenu);

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });
}

// ================= FAQ ACCORDION =================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach((other) => other.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ================= TESTIMONIALS SLIDER =================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  currentSlide = index;
}

function nextSlide() {
  if (!slides.length) return;
  showSlide((currentSlide + 1) % slides.length);
}

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.slide));
    resetInterval();
  });
});

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5500);
}

if (slides.length > 0) {
  resetInterval();
}
