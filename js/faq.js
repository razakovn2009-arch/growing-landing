/* ===== Лабораторная №15: FAQ ===== */
export function initFAQ() {
const questions = document.querySelectorAll('.faq-question');
console.log('Вопросов FAQ найдено:', questions.length);
for (const question of questions) {
  console.log('Вопрос:', question.querySelector('.faq-text').textContent);
}

// 07. Проверяем связь aria-controls ↔ id ответа и aria-expanded
for (const question of questions) {
  const answerId = question.getAttribute('aria-controls');
  const answer = document.getElementById(answerId);
  console.log(
    'aria-controls="' + answerId + '" → ответ найден:', answer !== null,
    '| aria-expanded="' + question.getAttribute('aria-expanded') + '"'
  );
}

// 08. Открывает/закрывает один вопрос (видимость ответа задаёт CSS)
function toggleFaqItem(item) {
  item.classList.toggle('active');
}

// 09. Закрывает все вопросы, кроме текущего
function closeOtherFaqItems(currentItem) {
  for (const question of questions) {
    const item = question.closest('.faq-item');
    if (item !== currentItem) {
      item.classList.remove('active');
    }
  }
}

// 10. Синхронизирует значок (+ / −) и aria-expanded с состоянием
function updateFaqState() {
  for (const question of questions) {
    const isOpen = question.closest('.faq-item').classList.contains('active');
    question.querySelector('.icon').textContent = isOpen ? '−' : '+';
    question.setAttribute('aria-expanded', String(isOpen));
  }
}

// 08–10. Обработчик click для каждой кнопки FAQ
for (const question of questions) {
  question.addEventListener('click', () => {
    const item = question.closest('.faq-item');   // 08: родительский блок
    closeOtherFaqItems(item);                      // 09: закрыть остальные
    toggleFaqItem(item);                           // 08: открыть / закрыть текущий
    updateFaqState();                              // 10: значки и aria-expanded
  });
}


}
