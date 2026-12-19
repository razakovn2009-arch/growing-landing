/* ===== Лабораторная №15: тема ===== */
export function initTheme() {
const themeBtn = document.querySelector('.theme-toggle');
console.log('Кнопка темы:', themeBtn);

// 05. Обновляет иконку (солнце/луна), aria-label и aria-pressed
function updateThemeButton() {
  const isDark = document.body.classList.contains('dark');
  themeBtn.textContent = isDark ? '☀️' : '🌙';
  themeBtn.setAttribute(
    'aria-label',
    isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
  );
  themeBtn.setAttribute('aria-pressed', String(isDark));
}

/* ===================================================== */
/* ===== Лабораторная №14: начало интеграции =========== */
/* ===== JSON, Storage, таймеры и асинхронность ========= */
/* ===================================================== */
/* Новые функции Lab 14 встроены в существующие блоки ниже. */

// Lab 14: restore the selected theme before the first interaction.
document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
updateThemeButton();

// 03. Обработчик click; 04. toggle класса dark; 05. обновление кнопки
themeBtn.addEventListener('click', (event) => {
  console.log('Событие:', event.type, event.target);   // 03
  document.body.classList.toggle('dark');               // 04
  updateThemeButton();                                  // 05
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});


}
