/* ===== Лабораторная №15: Blog, авторы и комментарии ===== */
import { requestJSON } from './api.js';
const base = 'https://jsonplaceholder.typicode.com';
const search = document.getElementById('blog-search');
const authorSelect = document.getElementById('blog-author');
const list = document.getElementById('blog-list');
const status = document.getElementById('blog-status');
const retry = document.getElementById('blog-retry');
const more = document.getElementById('blog-more');
let posts = [], users = [], limit = 6, loading = false;

function showState(state, message = '') {
  status.textContent = message;
  status.hidden = state === 'success';
  retry.hidden = state !== 'error';
  retry.disabled = loading;
  list.hidden = state !== 'success';
  more.hidden = true;
}
function fillAuthors() {
  authorSelect.replaceChildren();
  const all = document.createElement('option');
  all.value = 'all'; all.textContent = 'Все авторы'; authorSelect.appendChild(all);
  users.forEach(user => {
    const option = document.createElement('option');
    option.value = user.id; option.textContent = user.name; authorSelect.appendChild(option);
  });
}
function filterPosts() {
  const query = search.value.trim().toLowerCase(), authorId = authorSelect.value;
  return posts.filter(post => post.title.toLowerCase().includes(query) &&
    (authorId === 'all' || post.userId === Number(authorId)));
}
function loadComments(postId) { return requestJSON(base + '/posts/' + postId + '/comments'); }
function createBlogCard(post) {
  const card = document.createElement('article'); card.classList.add('blog-card');
  const title = document.createElement('h3'); title.textContent = post.title;
  const body = document.createElement('p'); body.textContent = post.body;
  const name = document.createElement('p');
  name.textContent = users.find(user => user.id === post.userId)?.name ?? 'Неизвестный автор';
  const button = document.createElement('button'); button.type = 'button';
  button.classList.add('btn'); button.textContent = 'Читать подробнее';
  const comments = document.createElement('div'); comments.hidden = true;
  let pending = false, loaded = false;
  button.addEventListener('click', async () => {
    comments.hidden = !comments.hidden;
    if (comments.hidden || pending || loaded) return;
    pending = true; comments.textContent = 'Загрузка комментариев…';
    try {
      const items = await loadComments(post.id);
      comments.replaceChildren();
      if (!items.length) comments.textContent = 'Нет комментариев.';
      items.forEach(item => {
        const p = document.createElement('p'); p.textContent = item.name + ': ' + item.body;
        comments.appendChild(p);
      });
      loaded = true;
    } catch (error) {
      comments.textContent = 'Ошибка: ' + error.message + '. Закройте и откройте для повтора.';
    } finally { pending = false; }
  });
  card.appendChild(title); card.appendChild(body); card.appendChild(name);
  card.appendChild(button); card.appendChild(comments); return card;
}
function renderBlog() {
  const filtered = filterPosts();
  list.replaceChildren();
  filtered.slice(0, limit).forEach(post => list.appendChild(createBlogCard(post)));
  showState(filtered.length ? 'success' : 'empty', filtered.length ? '' : 'Публикации не найдены.');
  more.hidden = limit >= filtered.length;
}
export async function loadBlog() {
  if (loading) return;
  loading = true; showState('loading', 'Загрузка Blog…');
  try {
    [posts, users] = await Promise.all([requestJSON(base + '/posts'), requestJSON(base + '/users')]);
    fillAuthors(); limit = 6; renderBlog();
  } catch (error) { showState('error', 'Ошибка загрузки Blog: ' + error.message); }
  finally { loading = false; retry.disabled = false; }
}
export function initBlog() {
  retry.addEventListener('click', loadBlog);
  search.addEventListener('input', () => { limit = 6; renderBlog(); });
  authorSelect.addEventListener('change', () => { limit = 6; renderBlog(); });
  more.addEventListener('click', () => { limit += 6; renderBlog(); });
}
