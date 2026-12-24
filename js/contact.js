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

// ================= CONTACT FORM -> CONFIRMATION CARD + WHATSAPP =================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const successUserName = document.getElementById('successUserName');
const successWaBtn = document.getElementById('successWaBtn');
const submitAnotherBtn = document.getElementById('submitAnotherBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim() || 'Not provided';
    const service = document.getElementById('service').value;
    const venue = document.getElementById('venue').value.trim();
    const date = document.getElementById('eventDate').value;
    const message = document.getElementById('message').value.trim() || 'No additional notes';

    const whatsappText =
      `Hello Unique Click Studio! I'd like to check availability:\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Email:* ${email}\n` +
      `*Service:* ${service}\n` +
      `*Venue/City:* ${venue}\n` +
      `*Event Date:* ${date}\n` +
      `*Details:* ${message}`;

    const waUrl = `https://wa.me/918709000182?text=${encodeURIComponent(whatsappText)}`;

    // Populate confirmation card & WhatsApp link
    if (successUserName) {
      successUserName.textContent = (name || 'GUEST').toUpperCase();
    }
    if (successWaBtn) {
      successWaBtn.href = waUrl;
    }

    // Swap form -> confirmation card
    contactForm.hidden = true;
    formSuccess.hidden = false;

    // Open WhatsApp immediately with pre-filled details
    window.open(waUrl, '_blank', 'noopener');
  });
}

if (submitAnotherBtn && contactForm && formSuccess) {
  submitAnotherBtn.addEventListener('click', () => {
    contactForm.reset();
    formSuccess.hidden = true;
    contactForm.hidden = false;
  });
}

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