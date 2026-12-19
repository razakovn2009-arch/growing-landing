# Growing Landing — лабораторная работа №15

Учебное портфолио на HTML, CSS и JavaScript. Данные проектов, услуг и отзывов загружаются из локальных JSON. Blog получает публикации, авторов и комментарии из JSONPlaceholder.

## Возможности

- Поиск, фильтры, сортировка, избранное и показ дополнительных проектов.
- Тема, фильтры, избранное и черновик сохраняются в LocalStorage; счётчик вкладки — в SessionStorage.
- FAQ, слайдер с паузой, форма с проверками и состояниями отправки.
- Blog: поиск по заголовку, фильтр автора, показ по 6 публикаций и загрузка комментариев.
- Loading, Error, Empty, Success и повторная загрузка данных.

## Запуск

Откройте папку проекта в VS Code и запустите `index.html` через Live Server. Используйте адрес `http://localhost:…`, поскольку модули и Fetch требуют HTTP. Сборка и библиотеки не нужны. Для проверки HTTP-методов откройте `http-demo.html` через тот же сервер и смотрите Console и Network. JSONPlaceholder имитирует изменения и не сохраняет их.

Форма контактов работает локально и имитирует отправку; собственного сервера нет.

## Структура

- `data/` — проекты, услуги и отзывы в JSON.
- `images/` — изображения проектов.
- `js/main.js` — точка входа; `api.js` и `content.js` — загрузка данных.
- `js/projects.js`, `services.js`, `reviews.js` — отображение разделов.
- `js/blog.js` — Blog и комментарии.
- `js/theme.js`, `faq.js`, `form.js`, `storage.js`, `profile.js` — прежние функции.
- `js/http-demo.js` — отдельная проверка HTTP-методов.

## Репозиторий

https://github.com/razakovn2009-arch/growing-landing

## Скриншот

![Главная страница Growing Landing](./images/site.png)

Сайт на GitHub Pages: https://razakovn2009-arch.github.io/growing-landing/
