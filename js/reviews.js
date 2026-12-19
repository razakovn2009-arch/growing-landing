/* ===== Лабораторная №15: отзывы ===== */
let reviews = [];
let currentIndex = 0;
let intervalId = null;
const reviewText = document.querySelector('.testimonial-text');
const authorName = document.querySelector('.author-name');
const authorAvatar = document.querySelector('.author-avatar');
const ratingEl = document.querySelector('.rating');
const counterEl = document.querySelector('.slider-count');

function renderSlide() {
  if (!reviews.length) return;
  const review = reviews[currentIndex];

  reviewText.textContent = review.text;
  authorName.textContent = review.author;
  authorAvatar.textContent = review.author.charAt(0);

  ratingEl.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  ratingEl.setAttribute('aria-label', 'Рейтинг: ' + review.rating + ' из 5');

  counterEl.textContent =
    String(currentIndex + 1).padStart(2, '0') + ' / ' +
    String(reviews.length).padStart(2, '0');
}

// 13. Следующий отзыв по кругу: 0 → 1 → 2 → 0
function nextSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// 14. Предыдущий отзыв по кругу: 0 → 2 → 1 → 0
function prevSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// 15. Подключаем кнопки, показываем первый отзыв и проверяем компоненты

function startSlider() {
  if (intervalId !== null || !reviews.length) return;
  intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() { clearInterval(intervalId); intervalId = null; }
export function setReviews(data) {
  stopSlider(); reviews = data; currentIndex = 0; renderSlide(); startSlider();
}
export function initReviews() {
  document.querySelector('.slider-prev').addEventListener('click', prevSlide);
  document.querySelector('.slider-next').addEventListener('click', nextSlide);
  const slider = document.querySelector('.testimonial-slider');
  slider.addEventListener('mouseenter', stopSlider);
  slider.addEventListener('mouseleave', startSlider);
}
