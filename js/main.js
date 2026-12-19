/* ===== Лабораторная №15: единая точка входа ===== */
import { initProfile } from './profile.js';
import { initTheme } from './theme.js';
import { initFAQ } from './faq.js';
import { initForm } from './form.js';
import { initReviews } from './reviews.js';
import { initSessionViews } from './storage.js';
import { initContent, reload } from './content.js';
import { initBlog, loadBlog } from './blog.js';

async function init() {
  initProfile(); initTheme(); initFAQ(); initForm(); initReviews(); initSessionViews();
  initContent(); initBlog();
  await Promise.allSettled([reload(), loadBlog()]);
}
init().catch(console.error);
