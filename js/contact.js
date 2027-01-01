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
      `Hello Soulmate Cinematics Studio! I'd like to check availability:\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Email:* ${email}\n` +
      `*Service:* ${service}\n` +
      `*Venue/City:* ${venue}\n` +
      `*Event Date:* ${date}\n` +
      `*Details:* ${message}`;

    const waUrl = `https://wa.me/918409457513?text=${encodeURIComponent(whatsappText)}`;

    if (successUserName) {
      successUserName.textContent = (name || 'GUEST').toUpperCase();
    }
    if (successWaBtn) {
      successWaBtn.href = waUrl;
    }

    if (formSuccess) {
      contactForm.hidden = true;
      formSuccess.hidden = false;
    }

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
