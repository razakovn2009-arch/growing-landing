/* ===== Лабораторная №15: загрузка локальных данных и Retry ===== */
import { loadJSON } from './api.js';
import { setProjects } from './projects.js';
import { setServices } from './services.js';
import { setReviews } from './reviews.js';

let loading = false;
const sections = [
  { id: 'projects', selector: '#projects-list', set: setProjects },
  { id: 'services', selector: '#services-list', set: setServices },
  { id: 'reviews', selector: '.testimonial-slider', set: setReviews }
];
async function loadContent() {
  return Promise.all([loadJSON('projects.json'), loadJSON('services.json'), loadJSON('reviews.json')]);
}
function showState(section, state, message = '') {
  const status = document.getElementById(section.id + '-status');
  const retry = document.getElementById(section.id + '-retry');
  const list = document.querySelector(section.selector);
  status.textContent = message;
  status.hidden = state === 'success';
  retry.hidden = state !== 'error';
  retry.disabled = loading;
  list.hidden = state !== 'success';
  if (section.id === 'projects' && state !== 'success') {
    document.getElementById('empty-state').hidden = true;
    document.getElementById('show-more').hidden = true;
  }
}
export async function reload() {
  if (loading) return;
  loading = true;
  sections.forEach(section => showState(section, 'loading', 'Загрузка…'));
  try {
    const data = await loadContent();
    sections.forEach((section, i) => {
      section.set(data[i]);
      showState(section, data[i].length ? 'success' : 'empty', data[i].length ? '' : 'Нет данных.');
    });
    document.getElementById('empty-state').hidden = false;
    document.getElementById('show-more').hidden = false;
  } catch (error) {
    sections.forEach(section => showState(section, 'error', 'Ошибка загрузки: ' + error.message));
  } finally {
    loading = false;
    sections.forEach(section => { document.getElementById(section.id + '-retry').disabled = false; });
  }
}
export function initContent() {
  sections.forEach(section => document.getElementById(section.id + '-retry').addEventListener('click', reload));
}
