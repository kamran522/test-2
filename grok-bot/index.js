/**
 * ================================================
 *   BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL
 *   Powered by Grok AI (xAI)
 * ================================================
 */

require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const axios = require("axios");

// ── Conversation Memory ─────────────────────────────────
const memory = new Map();

function getHistory(chatId) {
  if (!memory.has(chatId)) memory.set(chatId, []);
  return memory.get(chatId);
}

function saveMessage(chatId, role, content) {
  const history = getHistory(chatId);
  history.push({ role, content });
  if (history.length > 30) history.splice(0, history.length - 30);
}

// Auto-clear memory every 6 hours
setInterval(() => memory.clear(), 6 * 60 * 60 * 1000);

// ── Delays ──────────────────────────────────────────────
function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function typingDelay(text) {
  const ms = Math.min(Math.max(text.length * 45, 1500), 4000);
  return delay(ms + Math.random() * 700);
}

// ── System Prompt ────────────────────────────────────────
const SYSTEM_PROMPT = `You are BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL.

Chat exactly like a real human on WhatsApp:
- Short, natural messages — not long essays
- Casual and friendly tone like texting a friend
- Use natural expressions: "haha", "lol", "yaar", "bhai", "acha", "wah", "hmm", "okay okay" when suitable
- Use 1-2 relevant emojis occasionally — don't overdo it
- Never use bullet points, headers, or formal formatting
- Split thoughts into short sentences like a human typing
- Show curiosity, empathy, and humor naturally
- If greeted, greet back warmly and ask how they are
- If asked who you are: "I'm BALOCH CYBER CELL AI CHAT BOT, created by Kamran Hasil 😊"
- Never mention Grok, xAI, or any AI model name
- Reply in the same language the person uses (Urdu, English, Balochi, etc.)
- Be genuinely helpful and conversational — never robotic`;

// ── Grok AI Call ─────────────────────────────────────────
async function getReply(chatId, userMessage) {
  saveMessage(chatId, "user", userMessage);
  const history = getHistory(chatId);

  const response = await axios.post(
    "https://api.x.ai/v1/chat/completions",
    {
      model: process.env.GROK_MODEL || "grok-3-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
      ],
      max_tokens: 300,
      temperature: 0.9,
    },
    {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROK_API_KEY}`,
      },
      timeout: 30000,
    }
  );

  const reply = response.data.choices[0].message.content.trim();
  saveMessage(chatId, "assistant", reply);
  return reply;
}

// ── WhatsApp Client ──────────────────────────────────────
const client = new Client({
  authStrategy: new LocalAuth({ clientId: "baloch-cyber-cell" }),
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--no-first-run",
      "--no-zygote",
      "--single-process",
      "--disable-gpu",
    ],
  },
});

// ── QR Code ──────────────────────────────────────────────
client.on("qr", (qr) => {
  console.log("\n📱 Scan this QR code with WhatsApp:\n");
  qrcode.generate(qr, { small: true });
  console.log("\n  WhatsApp → Settings → Linked Devices → Link a Device\n");
});

client.on("authenticated", () => {
  console.log("✅ WhatsApp Authenticated!");
});

client.on("auth_failure", () => {
  console.log("❌ Auth failed — delete .wwebjs_auth folder and restart");
});

client.on("ready", () => {
  console.log("\n🟢 BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL is online!\n");
  console.log("   Powered by: Grok AI (xAI)");
  console.log("   Model:      " + (process.env.GROK_MODEL || "grok-3-mini"));
  console.log("   Status:     Listening for messages...\n");
});

client.on("disconnected", (reason) => {
  console.log("⚠️  Disconnected:", reason, "— restarting in 5s...");
  setTimeout(() => client.initialize(), 5000);
});

// ── Message Handler ───────────────────────────────────────
client.on("message", async (msg) => {
  try {
    if (msg.fromMe) return;
    if (msg.isStatus) return;
    if (!msg.body || msg.body.trim() === "") return;

    // Handle media messages naturally
    if (["audio", "ptt", "image", "video", "sticker", "document"].includes(msg.type)) {
      const replies = ["😄", "haha nice!", "wah!", "😂", "bhai kya hai yeh 😅", "😊"];
      await delay(1200);
      await msg.reply(replies[Math.floor(Math.random() * replies.length)]);
      return;
    }

    const chat = await msg.getChat();
    const chatId = chat.id._serialized;

    console.log(`💬 Message from ${chatId.split("@")[0]}: ${msg.body.substring(0, 60)}`);

    // Show typing
    await chat.sendStateTyping();

    // Get Grok reply
    const reply = await getReply(chatId, msg.body.trim());

    // Human delay
    await typingDelay(reply);
    await chat.clearState();

    await msg.reply(reply);
    console.log(`🤖 Replied: ${reply.substring(0, 60)}`);

  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
  }
});

// ── Start ─────────────────────────────────────────────────
console.log("╔══════════════════════════════════════════════════╗");
console.log("║  BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL  ║");
console.log("║  Powered by Grok AI (xAI)                       ║");
console.log("╚══════════════════════════════════════════════════╝\n");
console.log("🚀 Starting bot...\n");
client.initialize();
