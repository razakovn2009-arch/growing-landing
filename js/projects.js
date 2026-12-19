/* ===== Лабораторная №15: проекты, фильтры и поиск ===== */
let projects = [];
const projectsList = document.getElementById('projects-list');
const emptyState = document.getElementById('empty-state');
const showMoreBtn = document.getElementById('show-more');
const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.getElementById('tech');
const sortSelect = document.getElementById('sort');
const favoritesToggle = document.getElementById('favorites-toggle');
const favoritesCount = document.getElementById('favorites-count');

let favorites = [];
try { favorites = JSON.parse(localStorage.getItem('favorites') ?? '[]'); }
catch (error) { favorites = []; }
if (!Array.isArray(favorites)) favorites = [];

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


export function setProjects(data) {
  projects = data;
  favorites = favorites.filter(id => projects.some(project => project.id === id));
  updateFavoritesCount(); updateProjects();
}
