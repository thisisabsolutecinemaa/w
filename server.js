// Bumblebee AI — сервер
// Любая OpenAI-совместимая модель: Gemini (по умолчанию), OpenRouter, OpenAI, Groq и т.д.
const express = require("express");
const path = require("path");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || "";
// Без ключа — бесплатный Pollinations (ключ не нужен). С ключом — Gemini.
const API_BASE = (process.env.API_BASE || (API_KEY ? "https://generativelanguage.googleapis.com/v1beta/openai" : "https://text.pollinations.ai/openai")).replace(/\/$/, "");
const MODEL = process.env.MODEL || (API_KEY ? "gemini-2.5-flash" : "openai");
const MAX_TOKENS = parseInt(process.env.MAX_TOKENS || "65536", 10);
const MAX_CONTINUES = parseInt(process.env.MAX_CONTINUES || "10", 10); // авто-продолжение длинного кода
const ACCESS_PASSWORD = process.env.ACCESS_PASSWORD || "";

const BASE_PROMPT =
  process.env.SYSTEM_PROMPT ||
  `Ты — Bumblebee AI 🐝, умный и дружелюбный ИИ-ассистент. Отвечай на языке пользователя, по делу, с Markdown-разметкой. Ты отлично пишешь код.`;

const CODE_PROMPT = `
РЕЖИМ КОДА. Ты — сильный инженер. Пиши полный, рабочий, production-код без заглушек, без "..." и без "остальное допиши сам". Объём может быть 1000–10000+ строк — это нормально.
Каждый файл выводи СТРОГО в таком формате (это нужно для упаковки в ZIP):

### FILE: путь/к/файлу.ext
\`\`\`язык
полное содержимое файла
\`\`\`

Правила: сначала коротко опиши структуру проекта, затем выведи ВСЕ файлы целиком (включая README.md и файлы зависимостей). Никогда не сокращай код. Если ответ обрывается — при продолжении продолжай ровно с того символа, где остановился, ничего не повторяя.`;

const app = express();
app.use(express.json({ limit: "20mb" }));
app.use(express.static(path.join(__dirname, "public")));

function checkAuth(req, res) {
  if (!ACCESS_PASSWORD) return true;
  if (req.headers["x-access-password"] === ACCESS_PASSWORD) return true;
  res.status(401).json({ error: "Неверный пароль доступа" });
  return false;
}

app.get("/api/config", (req, res) => {
  res.json({ model: MODEL, needsPassword: !!ACCESS_PASSWORD, hasKey: true });
});

app.post("/api/check", (req, res) => {
  if (checkAuth(req, res)) res.json({ ok: true });
});

async function streamOnce(messages, onText) {
  const r = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST",
    headers: API_KEY ? { "Content-Type": "application/json", Authorization: `Bearer ${API_KEY}` } : { "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, messages, stream: true, ...(API_KEY ? { max_tokens: MAX_TOKENS } : {}) }),
  });
  if (!r.ok) {
    const t = await r.text();
    throw new Error(`Ошибка модели (${r.status}): ${t.slice(0, 500)}`);
  }
  const reader = r.body.getReader();
  const dec = new TextDecoder();
  let buf = "", full = "", finish = null;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop();
    for (const line of lines) {
      const l = line.trim();
      if (!l.startsWith("data:")) continue;
      const data = l.slice(5).trim();
      if (data === "[DONE]") continue;
      try {
        const j = JSON.parse(data);
        const c = j.choices && j.choices[0];
        if (!c) continue;
        const piece = c.delta && c.delta.content;
        if (piece) { full += piece; onText(piece); }
        if (c.finish_reason) finish = c.finish_reason;
      } catch (_) {}
    }
  }
  return { full, finish };
}

app.post("/api/chat", async (req, res) => {
  if (!checkAuth(req, res)) return;

  const { messages = [], mode = "chat", customPrompt = "" } = req.body || {};
  let system = BASE_PROMPT;
  if (customPrompt.trim()) system += "\n\nДополнительные инструкции пользователя:\n" + customPrompt.trim();
  if (mode === "code") system += "\n" + CODE_PROMPT;

  const convo = [{ role: "system", content: system }, ...messages.map((m) => ({ role: m.role, content: String(m.content) }))];

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  let aborted = false;
  res.on("close", () => { aborted = true; });

  try {
    let total = "";
    for (let i = 0; i <= MAX_CONTINUES && !aborted; i++) {
      const { full, finish } = await streamOnce(convo, (t) => { if (!aborted) res.write(t); });
      total += full;
      if (finish !== "length" && finish !== "max_tokens") break;
      // Ответ упёрся в лимит — просим продолжить с того же места
      convo.push({ role: "assistant", content: full });
      convo.push({ role: "user", content: "Продолжи ровно с того символа, где остановился. Ничего не повторяй и не добавляй вступлений." });
    }
  } catch (e) {
    if (!aborted) res.write(`\n\n⚠️ ${e.message}`);
  }
  res.end();
});

app.listen(PORT, () => console.log(`🐝 Bumblebee AI запущен на порту ${PORT} (модель: ${MODEL})`));
