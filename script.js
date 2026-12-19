/* ===== Данные: объект developer (лаб. 8) ===== */
const developer = {
  name: 'Nur4ik',
  position: 'Веб-разработчик',
  age: null,
  projectCount: 2,
  monthsLearning: 4,
  isAvailable: true
};

/* ===== Массив навыков (лаб. 9) ===== */
developer.skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'];
console.log('Все навыки:', developer.skills);
console.log('Первый навык:', developer.skills[0]);
console.log('Третий навык:', developer.skills[2]);
console.log('Последний навык:', developer.skills[developer.skills.length - 1]);

const oldSkill = developer.skills[2];
developer.skills[2] = 'TypeScript';
console.log('Навык до замены:', oldSkill);
console.log('Навык после замены:', developer.skills[2]);
developer.skills[2] = 'JavaScript';

console.log('Длина после push:', developer.skills.push('React'));
console.log('Удалённый навык:', developer.skills.pop());

for (let i = 0; i < developer.skills.length; i++) {
  console.log('Навык с индексом ' + i + ':', developer.skills[i]);
}

let skillIndex = 0;
while (skillIndex < developer.skills.length) {
  console.log('while:', developer.skills[skillIndex]);
  skillIndex++;
}

for (const skill of developer.skills) {
  console.log('for...of:', skill);
}

/* ===== Массив услуг (лаб. 9) ===== */
developer.services = [
  { value: 'landing', icon: '◈', title: 'Лендинги', description: 'Современные одностраничные сайты с понятной структурой.' },
  { value: 'responsive', icon: '▦', title: 'Адаптивная вёрстка', description: 'Аккуратные интерфейсы для телефона, планшета и компьютера.' },
  { value: 'interactive', icon: '⌘', title: 'Интерактивность', description: 'Кнопки, формы и динамические элементы — скоро на JavaScript.' }
];
console.log('Первая услуга:', developer.services[0].title);
console.log('Услуг в массиве:', developer.services.length);

/* ===== Объект, контакты, свойства (лаб. 8) ===== */
console.log('Имя:', developer.name);
console.log('Профессия:', developer.position);
console.log('typeof name:', typeof developer.name);
console.log('typeof age:', typeof developer.age);
console.log('typeof projectCount:', typeof developer.projectCount);
console.log('typeof isAvailable:', typeof developer.isAvailable);

developer.contacts = {
  email: 'student@example.com',
  phone: '',
  city: 'Кыргызстан'
};
console.log('Email:', developer.contacts.email);
console.log('Телефон:', developer.contacts.phone);
console.log('Город:', developer.contacts.city);
console.log(developer['name']);
console.log(developer['contacts']['city']);

console.log('Прежняя профессия:', developer['position']);
developer['position'] = 'JavaScript Developer';
developer['projectCount'] = developer['projectCount'] + 1;
developer['monthsLearning'] = developer['monthsLearning'] + 2;
console.log('Новые значения:', developer['position'], developer['projectCount'], developer['monthsLearning']);

developer.status = 'Учусь и работаю';
developer.contacts['telegram'] = '';
console.log(developer.status, developer.contacts.telegram);

console.log('"name" in developer:', 'name' in developer);
console.log('"portfolioUrl" in developer:', 'portfolioUrl' in developer);
console.log('"contacts" in developer:', 'contacts' in developer);
console.log('"email" in developer.contacts:', 'email' in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('middleName есть:', 'middleName' in developer, developer.middleName === undefined);
console.log('telegram есть:', 'telegram' in developer.contacts, developer.contacts.telegram === null);

developer.tempNote = 'временная заметка';
delete developer.tempNote;
console.log('"tempNote" in developer:', 'tempNote' in developer);
console.log(developer.tempNote);

/* ===== Вывод данных на страницу (лаб. 8) ===== */
document.querySelector('#developer-name').textContent = developer.name + ' 👋';
document.querySelector('#developer-position').textContent = developer.position;
document.querySelector('#developer-city').textContent = 'Город: ' + developer.contacts.city;
document.querySelector('#developer-email').textContent = 'Email: ' + developer.contacts.email;

developer.skillsCount = developer.skills.length;
document.querySelector('#skills-count').textContent = developer.skillsCount;
document.querySelector('#stat-projects').textContent = developer.projectCount;
document.querySelector('#stat-experience').textContent = developer.monthsLearning;
document.querySelector('#stat-skills').textContent = developer.skillsCount;

const availability = document.querySelector('#developer-availability');
if (developer.isAvailable === true) {
  availability.textContent = 'Открыт к новым проектам';
} else {
  availability.textContent = 'Сейчас не принимаю проекты';
}

/* ===================================================== */
/* ===== Лабораторная №10: функции в JavaScript ========= */
/* ===================================================== */

// 01. Function Declaration без параметров
function sayHello() {
  console.log('Привет, Growing Landing!');
}
sayHello();
sayHello();

// 02. Параметр name; "Айбек" и "Алина" — аргументы
function greet(name) {
  console.log('Привет, ' + name);
}
greet('Айбек');
greet('Алина');

// 03. Два параметра и return
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log('Итого:', total); // 1500

// 04. return для дальнейших вычислений
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log('Цена со скидкой:', finalPrice); // 850

// 05. console.log() против return
function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber();
const b = returnNumber();
console.log('printNumber вернула:', a); // undefined
console.log('returnNumber вернула:', b); // 10

// 06. Область видимости: developer — внешний, info — локальная
function getDeveloperInfo() {
  const info = 'Разработчик: ' + developer.name;
  return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined

// 07. Function Expression
const getProjectCount = function () {
  return developer.projectCount;
};
console.log('Проектов:', getProjectCount());

// 08. Arrow Function (неявный return)
const getExperience = () => developer.monthsLearning;
console.log('Месяцев обучения:', getExperience());

// 09. Три способа объявления
function first() {
  return 'JavaScript';
}
const second = function () {
  return 'JavaScript';
};
const third = () => 'JavaScript';
console.log(first(), second(), third());
// Function Declaration "поднимается" (hoisting): JS создаёт её до выполнения кода,
// поэтому её можно вызвать выше объявления. Функции в const создаются, только когда
// выполнение доходит до их строки, и раньше недоступны (ошибка инициализации).

// 10. Массив как аргумент
function showSkills(skills) {
  console.log('Навыки разработчика:');
  for (let i = 0; i < skills.length; i++) {
    console.log('- ' + skills[i]);
  }
}
showSkills(developer.skills);

// 11. Создаёт и возвращает один бейдж навыка
function createSkillTag(skill) {
  const tag = document.createElement('span');
  tag.classList.add('skill-tag');
  tag.textContent = skill;
  return tag;
}

// 12. Выводит все навыки на страницу
function renderSkills(skills) {
  const container = document.querySelector('#skills-list');
  container.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
}

// 13. Создаёт и возвращает карточку услуги из пяти элементов
function createServiceCard(service, index) {
  const card = document.createElement('article');
  card.classList.add('service-card');

  const icon = document.createElement('span');
  icon.classList.add('service-icon');
  icon.textContent = service.icon;

  const number = document.createElement('span');
  number.classList.add('card-number');
  number.textContent = String(index + 1).padStart(2, '0');

  const title = document.createElement('h3');
  title.textContent = service.title;

  const description = document.createElement('p');
  description.textContent = service.description;

  const orderButton = document.createElement('button');
  orderButton.classList.add('btn', 'service-order');
  orderButton.type = 'button';
  orderButton.dataset.service = service.value;
  orderButton.textContent = 'Заказать';

  const arrow = document.createElement('span');
  arrow.classList.add('card-arrow');
  arrow.textContent = '↗';

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);
  card.appendChild(orderButton);
  return card;
}

// 14. Выводит все карточки услуг на страницу
function renderServices(services) {
  const container = document.querySelector('#services-list');
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

// 15. Четвёртая услуга (push один раз, до рендеринга) и проверка повторного вывода
if (developer.services.length === 3) {
  developer.services.push({
    value: 'web-app',
    icon: '⚙',
    title: 'Веб-приложения',
    description: 'Разработка интерактивных веб-приложений.'
  });
}
renderSkills(developer.skills);
renderServices(developer.services);

developer.services[0].title = 'Лендинги под ключ';
renderServices(developer.services); // карточки обновились, дублей нет


/* ===================================================== */
/* ===== Лабораторная №11: события и интерактивность ==== */
/* ===================================================== */

// 01. Проверка исходной страницы: JS подключён, нужные блоки найдены
console.log('Лабораторная №11: script.js подключён');
console.log('Кнопка темы найдена:', document.querySelector('.theme-toggle') !== null);
console.log('Блок FAQ найден:', document.querySelector('.faq') !== null);
console.log('Блок отзывов найден:', document.querySelector('.testimonial-slider') !== null);

/* ----- Переключатель темы (задания 02–05) ----- */

// 02. Находим кнопку темы через querySelector()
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

/* ----- FAQ-аккордеон (задания 06–10) ----- */

// 06. Находим все вопросы и проходим по NodeList циклом for...of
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

/* ----- Слайдер отзывов (задания 11–15) ----- */

// 11. Массив из трёх учебных отзывов (не реальные) и текущий индекс
const reviews = [
  {
    text: 'Отличный ресурс для обучения веб-разработке. Всё понятно и по шагам!',
    author: 'Азамат И.',
    rating: 5
  },
  {
    text: 'Нравится практический подход. Сразу применяю знания на проекте Growing Landing.',
    author: 'Айгерим Т.',
    rating: 5
  },
  {
    text: 'Удобные уроки и реальные примеры. Рекомендую всем начинающим!',
    author: 'Максат И.',
    rating: 5
  }
];
let currentIndex = 0;
console.log('Текущий отзыв:', reviews[currentIndex]);

// 12. Элементы слайдера и функция renderSlide()
const reviewText = document.querySelector('.testimonial-text');
const authorName = document.querySelector('.author-name');
const authorAvatar = document.querySelector('.author-avatar');
const ratingEl = document.querySelector('.rating');
const counterEl = document.querySelector('.slider-count');

function renderSlide() {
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
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// 14. Предыдущий отзыв по кругу: 0 → 2 → 1 → 0
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// 15. Подключаем кнопки, показываем первый отзыв и проверяем компоненты
const btnPrev = document.querySelector('.slider-prev');
const btnNext = document.querySelector('.slider-next');
btnPrev.addEventListener('click', prevSlide);
btnNext.addEventListener('click', nextSlide);
renderSlide();
const reviewSlider = document.querySelector('.testimonial-slider');
let intervalId = null;
function startSlider() {
  if (intervalId !== null) return;
  intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}
reviewSlider.addEventListener('mouseenter', stopSlider);
reviewSlider.addEventListener('mouseleave', startSlider);
startSlider();
console.log('Лабораторная №11: тема, FAQ и слайдер подключены');


/* ===================================================== */
/* ===== Лабораторная №12: методы массивов и портфолио == */
/* ===================================================== */

// Картинка проекта создаётся в коде (SVG в виде data-URI): внешние файлы не нужны,
// поэтому в консоли не бывает ошибок загрузки изображений.
function makeProjectImage(title, category) {
  const colors = {
    landing: ['#6c47ff', '#b69cff'],
    shop: ['#1faa59', '#7ee0a5'],
    app: ['#e8590c', '#ffb27a']
  };
  const label = { landing: 'LANDING', shop: 'SHOP', app: 'APP' };
  const c1 = colors[category][0];
  const c2 = colors[category][1];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/>' +
    '</linearGradient></defs>' +
    '<rect width="320" height="200" fill="url(#g)"/>' +
    '<rect x="40" y="36" width="240" height="128" rx="12" fill="#ffffff" fill-opacity=".92"/>' +
    '<rect x="40" y="36" width="240" height="22" rx="12" fill="#14122b" fill-opacity=".85"/>' +
    '<circle cx="56" cy="47" r="4" fill="#ff6b6b"/><circle cx="70" cy="47" r="4" fill="#ffd93d"/>' +
    '<circle cx="84" cy="47" r="4" fill="#6bcb77"/>' +
    '<rect x="58" y="76" width="110" height="10" rx="5" fill="' + c1 + '"/>' +
    '<rect x="58" y="96" width="180" height="7" rx="3.5" fill="#d3d0e8"/>' +
    '<rect x="58" y="110" width="150" height="7" rx="3.5" fill="#d3d0e8"/>' +
    '<rect x="58" y="130" width="64" height="18" rx="9" fill="' + c1 + '"/>' +
    '<text x="160" y="186" font-family="Arial, sans-serif" font-size="13" font-weight="700" ' +
    'fill="#ffffff" text-anchor="middle">' + title + ' · ' + label[category] + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// 01. Массив проектов: 12 объектов (4 landing, 4 shop, 4 app), все свойства заполнены.
// React есть только у shop и app — у landing его нет (для проверки Empty State).
const projects = [
  { id: 1,  title: 'Travel Landing',   description: 'Лендинг туристического сервиса.',          category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'],          rating: 5, year: 2025, image: makeProjectImage('Travel Landing', 'landing') },
  { id: 2,  title: 'Coffee House',     description: 'Одностраничный сайт кофейни с меню.',       category: 'landing', technologies: ['HTML', 'CSS'],                        rating: 4, year: 2024, image: makeProjectImage('Coffee House', 'landing') },
  { id: 3,  title: 'Growing Landing',  description: 'Лендинг для продвижения продукта.',         category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'],          rating: 5, year: 2026, image: makeProjectImage('Growing Landing', 'landing') },
  { id: 4,  title: 'Fitness Promo',    description: 'Промо-страница фитнес-клуба.',              category: 'landing', technologies: ['HTML', 'CSS'],                        rating: 3, year: 2023, image: makeProjectImage('Fitness Promo', 'landing') },
  { id: 5,  title: 'Smart Shop',       description: 'Интернет-магазин с корзиной и оплатой.',    category: 'shop',    technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 4, year: 2025, image: makeProjectImage('Smart Shop', 'shop') },
  { id: 6,  title: 'Book Store',       description: 'Магазин книг с каталогом и фильтрами.',     category: 'shop',    technologies: ['HTML', 'CSS', 'JavaScript'],          rating: 5, year: 2024, image: makeProjectImage('Book Store', 'shop') },
  { id: 7,  title: 'Sneaker Market',   description: 'Магазин кроссовок с карточками товаров.',   category: 'shop',    technologies: ['HTML', 'CSS', 'React'],               rating: 4, year: 2026, image: makeProjectImage('Sneaker Market', 'shop') },
  { id: 8,  title: 'Flower Delivery',  description: 'Сайт доставки цветов.',                     category: 'shop',    technologies: ['HTML', 'CSS'],                        rating: 3, year: 2023, image: makeProjectImage('Flower Delivery', 'shop') },
  { id: 9,  title: 'Task Manager',     description: 'Приложение для списка задач.',              category: 'app',     technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2025, image: makeProjectImage('Task Manager', 'app') },
  { id: 10, title: 'Weather App',      description: 'Приложение с прогнозом погоды.',            category: 'app',     technologies: ['HTML', 'CSS', 'JavaScript'],          rating: 4, year: 2024, image: makeProjectImage('Weather App', 'app') },
  { id: 11, title: 'Budget Tracker',   description: 'Учёт доходов и расходов.',                  category: 'app',     technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2026, image: makeProjectImage('Budget Tracker', 'app') },
  { id: 12, title: 'Notes App',        description: 'Приложение для быстрых заметок.',           category: 'app',     technologies: ['HTML', 'CSS', 'JavaScript'],          rating: 3, year: 2023, image: makeProjectImage('Notes App', 'app') }
];
console.log('Лабораторная №12: проектов в массиве:', projects.length);

// 02. Ссылки на элементы страницы (HTML-структура раздела добавлена в index.html)
const projectsList = document.getElementById('projects-list');
const emptyState = document.getElementById('empty-state');
const showMoreBtn = document.getElementById('show-more');
const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.getElementById('tech');
const sortSelect = document.getElementById('sort');
const favoritesToggle = document.getElementById('favorites-toggle');
const favoritesCount = document.getElementById('favorites-count');

// Lab 14: JSON serialization is text; parsing restores the project array.
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log('JSON projects:', typeof jsonProjects, restoredProjects.length);

// 04. map(): новый массив названий (исходные объекты не меняются)
const projectTitles = projects.map(project => project.title);
console.log('Названия проектов:', projectTitles);
console.log('Длина совпадает с projects.length:', projectTitles.length === projects.length);

// 05. find(): поиск по ID. Для отсутствующего ID результат — undefined,
// поэтому перед обращением к свойствам его нужно проверить.
const foundProject = projects.find(project => project.id === 7);
console.log('Проект с id 7:', foundProject);
const missingProject = projects.find(project => project.id === 99);
console.log('Проект с id 99:', missingProject); // undefined
// missingProject.title вызвало бы TypeError: у undefined нет свойств
if (missingProject === undefined) {
  console.log('Проект с id 99 не найден — к свойствам не обращаемся');
} else {
  console.log(missingProject.title);
}

// 06. some() + includes(): результат — логическое значение, а не массив
const hasReact = projects.some(project => project.technologies.includes('React'));
const hasVue = projects.some(project => project.technologies.includes('Vue'));
console.log('Есть проект с React:', hasReact); // true
console.log('Есть проект с Vue:', hasVue);     // false

// 07. Создаёт и возвращает одну карточку проекта (без HTML-строк)
/* Lab 14 — избранные проекты и сохранение ID. */
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem('favorites') ?? '[]'); }
catch (error) { favorites = []; }
if (!Array.isArray(favorites)) favorites = [];
favorites = favorites.filter(id => projects.some(project => project.id === id));
let onlyFavorites = false;
function updateFavoritesCount() {
  favoritesCount.textContent = favorites.length;
}
function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id];
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateFavoritesCount();
  updateProjects();
}
updateFavoritesCount();

function createProjectCard(project) {
  const card = document.createElement('article');
  card.classList.add('project-card');

  const img = document.createElement('img');
  img.src = project.image;
  img.alt = project.title;
  img.classList.add('project-card__image');

  const body = document.createElement('div');
  body.classList.add('project-card__body');

  const head = document.createElement('div');
  head.classList.add('project-card__head');

  const title = document.createElement('h3');
  title.classList.add('project-card__title');
  title.textContent = project.title;

  const rating = document.createElement('span');
  rating.classList.add('project-card__rating');
  rating.textContent = '★ ' + project.rating;

  const favoriteButton = document.createElement('button');
  favoriteButton.type = 'button';
  favoriteButton.classList.add('favorite-button');
  favoriteButton.textContent = favorites.includes(project.id) ? '♥' : '♡';
  favoriteButton.setAttribute('aria-pressed', String(favorites.includes(project.id)));
  favoriteButton.setAttribute('aria-label', `Избранное: ${project.title}`);
  favoriteButton.addEventListener('click', () => toggleFavorite(project.id));

  const desc = document.createElement('p');
  desc.classList.add('project-card__desc');
  desc.textContent = project.description;

  const footer = document.createElement('div');
  footer.classList.add('project-card__footer');

  const techList = document.createElement('div');
  techList.classList.add('project-card__techs');
  project.technologies.forEach(tech => {
    const tag = document.createElement('span');
    tag.classList.add('tech-tag');
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const year = document.createElement('span');
  year.classList.add('project-card__year');
  year.textContent = project.year;

  head.appendChild(title);
  head.appendChild(rating);
  head.appendChild(favoriteButton);
  footer.appendChild(techList);
  footer.appendChild(year);
  body.appendChild(head);
  body.appendChild(desc);
  body.appendChild(footer);
  card.appendChild(img);
  card.appendChild(body);

  return card;
}

// 08. Выводит первые limit карточек; контейнер очищается перед каждым выводом
function renderProjects(list, limit = 4) {
  projectsList.textContent = '';
  const visibleProjects = list.slice(0, limit);
  visibleProjects.forEach(project => {
    projectsList.appendChild(createProjectCard(project));
  });
}

// 09. Фильтр по категории: all — все проекты, иначе filter()
function filterProjects(list, category = 'all') {
  if (category === 'all') {
    return list;
  }
  return list.filter(project => project.category === category);
}

// 10. Фильтр по технологии: all — без ограничения, иначе includes() по массиву
function filterByTechnology(list, technology = 'all') {
  if (technology === 'all') {
    return list;
  }
  return list.filter(project => project.technologies.includes(technology));
}

// 11. Сортировка: сначала копия через Spread, исходный массив не меняется
function sortProjects(list, sortBy = 'default') {
  const result = [...list];
  switch (sortBy) {
    case 'name-asc':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'name-desc':
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'rating-desc':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'year-desc':
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break; // исходный порядок
  }
  return result;
}

// 15. Единое состояние интерфейса
let category = 'all';
let technology = 'all';
let sortBy = 'default';
let limit = 4;
let query = '';

/* Lab 14 — восстановление категории, технологии и сортировки. */
const savedFilters = (() => {
  try { return JSON.parse(localStorage.getItem('filters') ?? '{}'); }
  catch (error) { return {}; }
})();
const validCategories = ['all', 'landing', 'shop', 'app'];
const validTechnologies = ['all', 'HTML', 'CSS', 'JavaScript', 'React'];
const validSorts = ['default', 'name-asc', 'name-desc', 'rating-desc', 'year-desc'];
category = validCategories.includes(savedFilters.category) ? savedFilters.category : category;
technology = validTechnologies.includes(savedFilters.technology) ? savedFilters.technology : technology;
sortBy = validSorts.includes(savedFilters.sortBy) ? savedFilters.sortBy : sortBy;
techSelect.value = technology;
sortSelect.value = sortBy;
categoryButtons.forEach(button => {
  const active = button.dataset.category === category;
  button.classList.toggle('active', active);
  button.setAttribute('aria-pressed', String(active));
});
function saveFilters() {
  localStorage.setItem('filters', JSON.stringify({ category, technology, sortBy }));
}

// 12. Счётчик: найдено из всего и сколько показано (меньшее из count и limit)
function updateCounter(count) {
  document.getElementById('count').textContent = count;
  document.getElementById('total').textContent = projects.length;
  document.getElementById('visible').textContent = Math.min(count, limit);
}

// 13. «Показать ещё»: лимит +4 и повторное обновление интерфейса
function showMore() {
  limit += 4;
  updateProjects();
}

// 14. Empty State и кнопка «Показать ещё»
function updateEmptyState(list) {
  const isEmpty = list.length === 0;
  emptyState.classList.toggle('hidden', !isEmpty);
  showMoreBtn.classList.toggle('hidden', limit >= list.length);
}

// 15. Единое обновление: каждый этап получает результат предыдущего
function updateProjects() {
  let result = searchProjects(projects, query);         // 1. текстовый поиск
  result = filterProjects(result, category);            // 2. категория
  result = filterByTechnology(result, technology);      // 3. технология
  result = sortProjects(result, sortBy);                // 4. сортировка
  if (onlyFavorites) result = result.filter(project => favorites.includes(project.id));
  renderProjects(result, limit);                        // 4. карточки
  updateCounter(result.length);                         // 5. счётчик
  updateEmptyState(result);                             // 6. пустое состояние и кнопка
}

// Проверка повторного вывода (задание 08): дублей карточек нет
renderProjects(projects);
renderProjects(projects);
console.log('Карточек после двух вызовов renderProjects:', projectsList.children.length); // 4

// 15. Обработчики: изменяют состояние, сбрасывают limit и вызывают updateProjects()
categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    category = btn.dataset.category;
    saveFilters();
    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener('change', () => {
  technology = techSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener('change', () => {
  sortBy = sortSelect.value;
  saveFilters();
  limit = 4;
  updateProjects();
});

showMoreBtn.addEventListener('click', showMore);
favoritesToggle.addEventListener('click', () => {
  onlyFavorites = !onlyFavorites;
  favoritesToggle.setAttribute('aria-pressed', String(onlyFavorites));
  favoritesToggle.classList.toggle('active', onlyFavorites);
  limit = 4;
  updateProjects();
});

// Начальный вызов после подключения событий
updateProjects();
console.log('Исходный порядок id:', projects.map(project => project.id).join(', '));
console.log('Лабораторная №12: портфолио подключено');


/* ===================================================== */
/* ===== Лабораторная №13: поиск, форма и RegExp ======== */
/* ===================================================== */

const searchInput = document.getElementById('project-search');
const clearSearchButton = document.getElementById('clear-search');

// Ищет фрагмент запроса в названии, описании и технологиях.
function searchProjects(list, searchQuery = '') {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (normalizedQuery === '') {
    return list;
  }
  return list.filter(project =>
    project.title.toLowerCase().includes(normalizedQuery) ||
    project.description.toLowerCase().includes(normalizedQuery) ||
    project.technologies.some(tech => tech.toLowerCase().includes(normalizedQuery))
  );
}

/* Lab 14 — отложенное обновление поиска (Debounce). */
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}
const delayedProjectUpdate = debounce(updateProjects, 300);

searchInput.addEventListener('input', () => {
  query = searchInput.value;
  limit = 4;
  if (query.trim() === '') updateProjects();
  else delayedProjectUpdate();
});

clearSearchButton.addEventListener('click', () => {
  searchInput.value = '';
  query = '';
  limit = 4;
  updateProjects();
  searchInput.focus();
});

/* Форма обратной связи: шесть независимых проверок и локальная отправка. */
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const phoneInput = document.getElementById('contact-phone');
const serviceSelect = document.getElementById('contact-service');
const messageInput = document.getElementById('contact-message');
const agreementInput = document.getElementById('contact-agreement');
const messageCount = document.getElementById('message-count');
const formStatus = document.getElementById('form-status');
/* Lab 14 — Promise, состояния формы и асинхронная отправка. */
const statusText = document.getElementById('status-text');
const spinner = formStatus.querySelector('.spinner');
const sendBtn = document.getElementById('send-btn');
let sending = false;

function setState(type, message = '') {
  formStatus.classList.remove('loading', 'success', 'error', 'form-success');
  formStatus.classList.add(type);
  formStatus.hidden = type === 'idle';
  spinner.hidden = type !== 'loading';
  statusText.textContent = message;
  sendBtn.disabled = type === 'loading';
}

function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve('Заявка принята!');
      else reject(new Error('Ошибка отправки. Попробуйте ещё раз.'));
    }, 2000);
  });
}

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const phoneError = document.getElementById('phone-error');
const serviceError = document.getElementById('service-error');
const messageError = document.getElementById('message-error');
const agreementError = document.getElementById('agreement-error');

function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle('invalid', message !== '');
  input.classList.toggle('valid', message === '');
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function validateName() {
  const value = nameInput.value.trim();
  const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
  return showResult(nameInput, nameError,
    valid ? '' : 'Введите имя длиной 2–50 символов: только буквы, пробелы и дефис.');
}

function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError,
    valid ? '' : 'Введите email в формате name@example.com.');
}

function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');
  const valid = phoneRe.test(phone);
  return showResult(phoneInput, phoneError,
    valid ? '' : 'Введите номер Кыргызстана: +996 и 9 цифр.');
}

// Код +996 вводится вручную; маска применяется только к национальной части.
function formatPhoneNumber(rawValue) {
  if (!rawValue.startsWith('+996')) return rawValue;

  const digits = rawValue.slice(4).replace(/\D/g, '').slice(0, 9);
  let result = '+996';
  if (digits.length > 0) result += ` (${digits.slice(0, 3)}`;
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  return result;
}

phoneInput.addEventListener('input', () => {
  phoneInput.value = formatPhoneNumber(phoneInput.value);
  phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
  validatePhone();
});

// Backspace на разделителе удаляет предыдущую цифру, а не только знак маски.
phoneInput.addEventListener('keydown', event => {
  const caret = phoneInput.selectionStart;
  if (event.key !== 'Backspace' || caret !== phoneInput.selectionEnd || caret <= 4) {
    return;
  }

  const previousCharacter = phoneInput.value[caret - 1];
  if (!/[\s()-]/.test(previousCharacter)) return;

  event.preventDefault();
  let digits = phoneInput.value.slice(4).replace(/\D/g, '');
  const digitsBeforeCaret = phoneInput.value.slice(4, caret).replace(/\D/g, '').length;
  const removeIndex = Math.max(0, digitsBeforeCaret - 1);
  digits = digits.slice(0, removeIndex) + digits.slice(removeIndex + 1);
  phoneInput.value = formatPhoneNumber(`+996${digits}`);
  phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
  validatePhone();
});

function validateService() {
  const valid = serviceSelect.value !== '';
  return showResult(serviceSelect, serviceError,
    valid ? '' : 'Выберите услугу.');
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  const valid = length >= 10 && length <= 500;
  return showResult(messageInput, messageError,
    valid ? '' : 'Сообщение должно содержать от 10 до 500 символов.');
}

function validateAgreement() {
  const valid = agreementInput.checked;
  return showResult(agreementInput, agreementError,
    valid ? '' : 'Подтвердите согласие, чтобы отправить заявку.');
}

/* Lab 14 — восстановление и сохранение черновика сообщения. */
messageInput.value = localStorage.getItem('draft') ?? '';
messageCount.textContent = `${messageInput.value.length}/500`;
messageInput.addEventListener('input', () => {
  localStorage.setItem('draft', messageInput.value);
  messageCount.textContent = `${messageInput.value.length}/500`;
  if (messageInput.value.trim() !== '') validateMessage();
});

const serviceMessageTemplates = {
  landing: 'Здравствуйте, хочу заказать лендинги под ключ.',
  responsive: 'Здравствуйте, хочу заказать адаптивную вёрстку.',
  interactive: 'Здравствуйте, хочу заказать интерактивность на сайте.',
  'web-app': 'Здравствуйте, хочу заказать веб-приложение.'
};
let generatedServiceMessage = '';

function fillServiceMessage() {
  const template = serviceMessageTemplates[serviceSelect.value];
  const currentMessage = messageInput.value.trim();
  if (!template || (currentMessage !== '' && currentMessage !== generatedServiceMessage)) return;

  messageInput.value = template;
  generatedServiceMessage = template;
  messageCount.textContent = `${messageInput.value.length}/500`;
  validateMessage();
}

serviceSelect.addEventListener('change', fillServiceMessage);

// Кнопки карточек передают выбранную услугу по dataset прямо в форму.
document.querySelectorAll('.service-order').forEach(button => {
  button.addEventListener('click', () => {
    serviceSelect.value = button.dataset.service;
    validateService();
    fillServiceMessage();
    contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nameInput.focus();
  });
});

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (sending) return;
  setState('idle');

  const nameValid = validateName();
  const emailValid = validateEmail();
  const phoneValid = validatePhone();
  const serviceValid = validateService();
  const messageValid = validateMessage();
  const agreementValid = validateAgreement();
  if (!(nameValid && emailValid && phoneValid && serviceValid && messageValid && agreementValid)) {
    return;
  }

  const data = Object.fromEntries(new FormData(contactForm).entries());
  console.log('Заявка обработана локально:', data);
  sending = true;
  sendBtn.disabled = true;
  setState('loading', 'Отправляем заявку…');
  try {
    const result = await sendForm(Math.random() > 0.3);
    contactForm.reset();
    messageInput.value = '';
    messageCount.textContent = '0/500';
    [
      [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
      [serviceSelect, serviceError], [messageInput, messageError], [agreementInput, agreementError]
    ].forEach(([input, error]) => {
      error.textContent = '';
      input.classList.remove('invalid', 'valid');
      input.removeAttribute('aria-invalid');
    });
    localStorage.removeItem('draft');
    setState('success', result);
  } catch (error) {
    setState('error', error.message);
  } finally {
    sending = false;
    sendBtn.disabled = false;
  }
});

/* Lab 14 — счётчик загрузок в SessionStorage. */
// SessionStorage lasts only for this browser tab and survives its reloads.
const sessionViews = Number(sessionStorage.getItem('pageViews') ?? '0') + 1;
sessionStorage.setItem('pageViews', String(sessionViews));
document.getElementById('session-views').textContent = ` · Просмотров в этой вкладке: ${sessionViews}`;

console.log('Лабораторная №13: поиск и форма подключены');
