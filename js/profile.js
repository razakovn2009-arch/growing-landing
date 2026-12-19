/* ===== Лабораторная №15: профиль и навыки прежних работ ===== */
export function initProfile() {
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


renderSkills(developer.skills);
}
