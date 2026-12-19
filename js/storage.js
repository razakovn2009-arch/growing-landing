/* ===== Лабораторная №15: хранилище ===== */
export function initSessionViews() {
  const views = Number(sessionStorage.getItem('pageViews') ?? '0') + 1;
  sessionStorage.setItem('pageViews', String(views));
  document.getElementById('session-views').textContent = ' · Просмотров в этой вкладке: ' + views;
}
