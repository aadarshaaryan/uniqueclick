// ================= NAVBAR SCROLL EFFECT =================
const navbar = document.getElementById('navbar');

if (navbar) {
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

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

// ================= FAQ ACCORDION (when present) =================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  if (!button) return;
  button.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach((other) => other.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ================= FOOTER GOOGLE REVIEW SLIDER =================
const footerReviewItems = document.querySelectorAll('.footer-review-item');
const initialActiveReview = Array.from(footerReviewItems).findIndex((item) =>
  item.classList.contains('active')
);
let currentFooterReview = initialActiveReview >= 0 ? initialActiveReview : 0;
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
  if (!footerReviewItems.length) return;
  footerReviewTimer = setInterval(() => {
    showFooterReview((currentFooterReview + 1) % footerReviewItems.length);
  }, 5000);
}

if (footerReviewItems.length > 0) {
  resetFooterReviewTimer();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(footerReviewTimer);
    else resetFooterReviewTimer();
  });
}

// ================= SHARED SUBPAGE UTILITIES =================
function resolveSubpageAsset(src) {
  if (!src) return '';
  if (/^(https?:|\/|\.\.\/\.\.\/)/i.test(src)) return src;
  if (src.startsWith('../assets/')) return '../' + src;
  if (src.startsWith('assets/')) return '../../' + src;
  return src;
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
