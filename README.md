# AI Prompt Improver

> Paste a rough prompt → get an AI-optimized version instantly.

A polished, full-stack web application built with **Next.js 14 (App Router)**, **TypeScript**, **TailwindCSS**, and the **OpenAI API**.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Prompt Input** | Large textarea with character counter (max 3,000 chars) and progress bar |
| **Style Selector** | 5 modes: Concise · Creative · Technical · Professional · Beginner Friendly |
| **AI Improvement** | Powered by `gpt-4o-mini` with expert prompt-engineering system messages |
| **Result Panel** | Copy · Download `.txt` · Share · Improve Again |
| **Prompt History** | Last 10 prompts saved to `localStorage`, click to restore |
| **Dark Mode** | System-aware + manual toggle, persisted to `localStorage` |
| **Error Handling** | Empty input · over-limit · API errors · rate limits · network failures |
| **Responsive** | Fully mobile-friendly layout |
| **Animations** | Fade-in, slide-up, shimmer skeleton during loading |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <repo-url>
cd ai-prompt-improver
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-api-key-here
```

> Get a key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Project Structure

```
ai-prompt-improver/
├── app/
│   ├── api/
│   │   └── improve/
│   │       └── route.ts        # POST /api/improve — OpenAI integration
│   ├── globals.css             # Global styles, CSS variables, animations
│   ├── layout.tsx              # Root layout with dark mode init
│   └── page.tsx                # Main page (state orchestrator)
├── components/
│   ├── Header.tsx              # Sticky header with logo + theme toggle
│   ├── ThemeToggle.tsx         # Dark/light mode button
│   ├── PromptInput.tsx         # Textarea + char counter
│   ├── StyleSelector.tsx       # 5-style pill selector
│   ├── ImproveButton.tsx       # CTA button with loading spinner
│   ├── ResultPanel.tsx         # Output: copy, download, share, improve again
│   ├── LoadingSkeleton.tsx     # Shimmer skeleton during loading
│   └── HistoryPanel.tsx        # localStorage history panel
├── .env.example                # Environment variable template
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Steps

1. Push your code to a GitHub/GitLab/Bitbucket repo
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Add the environment variable:
   - **Key:** `OPENAI_API_KEY`
   - **Value:** your OpenAI API key
4. Click **Deploy**

> The app is fully Vercel-optimized — no additional configuration needed.

---

## 🔧 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | ✅ Yes | Your OpenAI API key |

---

## 🤖 AI Model

- **Model:** `gpt-4o-mini` (fast, cost-effective)
- **Temperature:** 0.7 (balanced creativity)
- **Max tokens:** 1,024

To switch models, edit `app/api/improve/route.ts`:

```ts
model: "gpt-4o",  // or "gpt-3.5-turbo"
```

---

## 📦 Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [TailwindCSS](https://tailwindcss.com/)
- [OpenAI Node SDK](https://github.com/openai/openai-node)
- [Vercel](https://vercel.com/) — Deployment

---

## 📄 License

MIT
