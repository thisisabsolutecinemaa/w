# 🐝 BumbleBee AI

Кастомный ИИ-ассистент с дружелюбным характером, автоматическим выбором профиля и поддержкой нескольких OpenAI-совместимых API.

## Профили BumbleBee

- **Bumblebee N1.5 — Nectar**: повседневные вопросы, объяснения и быстрые ответы.
- **Bumblebee N2.1 — HoneyComb**: сложные запросы, программирование, анализ и многошаговые задачи.

Маршрутизатор автоматически выбирает профиль по режиму, содержанию и размеру запроса. При ошибке провайдера до начала ответа сервер пробует следующий доступный API.

## Память

История чатов и контекст прошлых диалогов хранятся в localStorage браузера. При новом диалоге последние сообщения из других чатов могут передаваться серверу как контекст памяти. Это локальная память конкретного браузера/устройства, не общая облачная память между устройствами. Очистка данных сайта удалит эту историю.

## API-провайдеры

Основной провайдер использует существующие переменные `API_KEY`, `API_BASE`, `MODEL`. Если `API_KEY` задан, по умолчанию используется Gemini API.

Дополнительные OpenAI-совместимые провайдеры включаются только после добавления соответствующего ключа в Render Environment:

| Переменная ключа | Провайдер | Параметры моделей |
|---|---|---|
| `OPENROUTER_API_KEY` | OpenRouter | `OPENROUTER_NECTAR_MODEL`, `OPENROUTER_HONEYCOMB_MODEL` |
| `GROQ_API_KEY` | Groq | `GROQ_NECTAR_MODEL`, `GROQ_HONEYCOMB_MODEL` |
| `MISTRAL_API_KEY` | Mistral | `MISTRAL_NECTAR_MODEL`, `MISTRAL_HONEYCOMB_MODEL` |
| `CEREBRAS_API_KEY` | Cerebras | `CEREBRAS_NECTAR_MODEL`, `CEREBRAS_HONEYCOMB_MODEL` |
| `SAMBANOVA_API_KEY` | SambaNova | `SAMBANOVA_NECTAR_MODEL`, `SAMBANOVA_HONEYCOMB_MODEL` |
| `TOGETHER_API_KEY` | Together AI | `TOGETHER_NECTAR_MODEL`, `TOGETHER_HONEYCOMB_MODEL` |
| `FIREWORKS_API_KEY` | Fireworks | `FIREWORKS_NECTAR_MODEL`, `FIREWORKS_HONEYCOMB_MODEL` |
| `DEEPINFRA_API_KEY` | DeepInfra | `DEEPINFRA_NECTAR_MODEL`, `DEEPINFRA_HONEYCOMB_MODEL` |
| `NVIDIA_API_KEY` | NVIDIA NIM | `NVIDIA_NECTAR_MODEL`, `NVIDIA_HONEYCOMB_MODEL` |
| `SILICONFLOW_API_KEY` | SiliconFlow | `SILICONFLOW_NECTAR_MODEL`, `SILICONFLOW_HONEYCOMB_MODEL` |

Для Cloudflare Workers AI укажи `CLOUDFLARE_API_TOKEN`, полный OpenAI-compatible URL в `CLOUDFLARE_API_BASE`, а также `CLOUDFLARE_NECTAR_MODEL` и `CLOUDFLARE_HONEYCOMB_MODEL`.

Идентификаторы моделей у провайдеров меняются. Перед включением провайдера сверяй актуальные model IDs в его документации. Не добавляй API-ключи в GitHub или клиентский код.

## Render

- Build: `npm install`
- Start: `npm start`
- Runtime: Node.js 18+
- Health check: `/healthz`
- План сервиса остаётся Free.

Без настроенного API-ключа остаётся резервный Pollinations endpoint; доступность и лимиты внешнего сервиса не гарантируются.

## Возможности интерфейса

- Потоковые ответы, история чатов и Markdown
- Режим кода и упаковка файлов в ZIP
- Шесть тем оформления
- Пользовательские системные инструкции
- Пароль доступа
- Адаптивная мобильная версия
