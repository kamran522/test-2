# BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL
### Powered by Grok AI (xAI)

No commands. No menus. Just natural human-like chat on WhatsApp.

---

## Install & Run

### 1 — Install dependencies
```bash
npm install
```

### 2 — Add your Grok API key
```bash
cp .env.example .env
nano .env
```
Paste your key from: https://console.x.ai

### 3 — Start
```bash
npm start
```

### 4 — Scan QR code
WhatsApp → Settings → Linked Devices → Link a Device

---

## Fix Chrome error on Linux/EC2
```bash
sudo apt-get update && sudo apt-get install -y \
  libgbm1 libnss3 libatk1.0-0 libatk-bridge2.0-0 \
  libcups2 libdrm2 libxkbcommon0 libxcomposite1 \
  libxdamage1 libxfixes3 libxrandr2 libglib2.0-0 \
  libpango-1.0-0 libcairo2 libasound2 libx11-xcb1
```

## Test your Grok API key
```bash
curl https://api.x.ai/v1/models \
  -H "Authorization: Bearer xai-your-key-here"
```

## Run 24/7 with PM2
```bash
npm install -g pm2
pm2 start index.js --name baloch-bot
pm2 save && pm2 startup
```

---
**Owner:** Kamran Hasil
