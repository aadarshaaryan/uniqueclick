const footerReviewItems = document.querySelectorAll('.footer-review-item');
const initialActiveIndex = Array.from(footerReviewItems).findIndex((item) =>
  item.classList.contains('active')
);
let currentFooterReview = initialActiveIndex >= 0 ? initialActiveIndex : 0;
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