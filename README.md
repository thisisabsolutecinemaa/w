# Bumblebee

## Профили

- **Bumblebee Нектар v1.5** — Everyday conversation, concise helpful answers.
- **Bumblebee Соты v2.1** — Deep analysis, planning and complex tasks.
- **Bumblebee Пасека v3.0** — Creativity, stories and ideas.
- **Bumblebee Прополис v1.0** — Research and factual synthesis.
- **Bumblebee Воск v1.0** — Programming and debugging.
- **Bumblebee Пыльца v1.0** — Logic, mathematics and step-by-step solutions.
- **Bumblebee Матка v1.0** — UI/UX, visual design and frontend.
- **Bumblebee Мёд v1.0** — Languages, rewriting and communication.

У каждого профиля собственный системный промпт и специализация. Имена и версии отображаются в выборе профиля; внутренние идентификаторы сохранены, чтобы не сбросить сохранённые настройки.

## Каталог моделей

Сервер запрашивает публичный каталог бесплатных текстовых моделей и ограничивает маршрутизацию 100 позициями. Доступность конкретной модели зависит от источника и его условий запуска.

## Память

История и контекст прошлых чатов сохраняются в localStorage текущего браузера.

## Запуск

- Build: `npm install`
- Start: `npm start`
- Health: `/healthz`
- Каталог: `/api/models`
- Конфигурация: `/api/config`

Не помещайте секреты в GitHub или клиентский код.
