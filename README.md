# 🐝 Bumblebee AI

Кастомный ИИ-ассистент с чатом в стиле ChatGPT.

- 💬 **Чат** с потоковыми ответами, историей чатов и Markdown
- ⌨️ **Режим кода**: пишет целые проекты на 1000–10000+ строк. Если ответ упирается в лимит модели, сервер сам просит продолжить (до 10 раз)
- 📦 **Скачать ZIP**: все файлы из ответа упаковываются в архив одной кнопкой
- 🎨 **6 тем**: Тёмная, Светлая, Пчела, Полночь, Мята, Роза
- ✍️ **Свой системный промпт** прямо в настройках сайта
- 🔒 Необязательный пароль на сайт
- 📱 Работает на телефоне

## Деплой на Render

1. Возьмите бесплатный ключ Gemini: https://aistudio.google.com/apikey → **Create API key**
2. На https://dashboard.render.com нажмите **New → Web Service** и выберите этот репозиторий
3. Build Command: `npm install`, Start Command: `npm start`, план **Free**
4. В разделе **Environment** добавьте:

| Переменная | Значение |
|---|---|
| `API_KEY` | ваш ключ Gemini (обязательно) |
| `ACCESS_PASSWORD` | пароль на сайт (рекомендуется, иначе вашим ключом сможет пользоваться кто угодно) |
| `MODEL` | `gemini-2.5-flash` (по умолчанию) или `gemini-2.5-pro` |
| `SYSTEM_PROMPT` | базовый характер ассистента (необязательно) |

## Другая модель

Подходит любой OpenAI-совместимый API. Поменяйте `API_BASE`, `API_KEY` и `MODEL`:

| Провайдер | API_BASE |
|---|---|
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` |
| OpenRouter | `https://openrouter.ai/api/v1` |
| OpenAI | `https://api.openai.com/v1` |
| Groq | `https://api.groq.com/openai/v1` |

## Локальный запуск

```bash
npm install
API_KEY=ваш_ключ npm start
# открыть http://localhost:3000
```
