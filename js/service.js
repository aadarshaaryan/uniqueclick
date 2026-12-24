// ================= NAVBAR SCROLL EFFECT =================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ================= MOBILE HAMBURGER MENU =================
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

if (btnMenuOpen) {
  btnMenuOpen.addEventListener('click', openMobileMenu);
}

if (btnMenuClose) {
  btnMenuClose.addEventListener('click', closeMobileMenu);
}

document.querySelectorAll('.mobile-nav-links a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) {
    closeMobileMenu();
  }
});

// ================= FOOTER GOOGLE REVIEW SLIDER (SMOOTH OPACITY) =================
const footerReviewItems = document.querySelectorAll('.footer-review-item');
let currentFooterReview = 1; // matches initial .active review (Apoorva & Prince)
let footerReviewTimer;

function showFooterReview(index) {
  footerReviewItems.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
  currentFooterReview = index;
}

function nextFooterReview() {
  if (!footerReviewItems.length) return;
  showFooterReview((currentFooterReview + 1) % footerReviewItems.length);
  resetFooterReviewTimer();
}

function prevFooterReview() {
  if (!footerReviewItems.length) return;
  showFooterReview((currentFooterReview - 1 + footerReviewItems.length) % footerReviewItems.length);
  resetFooterReviewTimer();
}

function resetFooterReviewTimer() {
  clearInterval(footerReviewTimer);
  footerReviewTimer = setInterval(() => {
    showFooterReview((currentFooterReview + 1) % footerReviewItems.length);
  }, 5000);
}

if (footerReviewItems.length > 0) {
  resetFooterReviewTimer();
}