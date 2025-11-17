# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

# SummitAI Frontend

Modern, AI-powered video conferencing platform built with Nuxt 3, featuring real-time communication, automatic transcription, and AI-generated meeting summaries.

## ✨ Features

### 🎥 Meeting Features
- **Real-time Video Conferencing** - WebRTC-based peer-to-peer video calls
- **Audio Recording** - Automatic audio capture in 5-second chunks
- **Live Chat** - Real-time messaging during meetings
- **Meeting Controls** - Mute/unmute, video on/off, leave meeting
- **Multi-participant Support** - Grid layout for up to 6 participants

### 🤖 AI Features
- **Automatic Transcription** - Speech-to-text using OpenAI Whisper
- **AI Summaries** - Meeting summaries powered by Google Gemini 2.0
- **Structured Insights**: Summary, Decisions, Action Items, Timestamps, Next Steps
- **Download Summaries** - Export summaries as text files

### 🎨 UI/UX
- **Modern Design** - Clean, professional interface with Tailwind CSS
- **Responsive Layout** - Works on desktop and mobile
- **Dark Theme** - Optimized for video conferencing
- **Sidebar Navigation** - Easy access to all features

## 🛠️ Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide Vue Next](https://lucide.dev/)
- **Real-time**: [Socket.IO](https://socket.io/)
- **WebRTC**: Native browser APIs
- **Utilities**: [@vueuse/core](https://vueuse.org/)

## 📦 Setup

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production
pnpm preview
```

## 🚀 Usage

1. Navigate to **Meeting** page
2. Enter a **Room ID**
3. Click **Join Meeting** and grant permissions
4. Use **Chat**, **Mute**, **Video** controls
5. Click **End & Summarize** to get AI summary

## 🔌 API Configuration

Backend API URL (default: `http://127.0.0.1:8000`):

```env
NUXT_PUBLIC_API_BASE=http://127.0.0.1:8000
```

## 📁 Project Structure

```
├── components/        # Vue components
├── composables/       # WebRTC & Socket.IO logic
├── layouts/          # App layouts
├── pages/            # Route pages
├── assets/css/       # Global styles
└── nuxt.config.ts    # Configuration
```

## 🤝 Backend Integration

Requires SummitAI backend running with endpoints:
- `/socket.io` - WebSocket signaling
- `/ai/upload_chunk/` - Audio uploads
- `/ai/log_chat/` - Chat logging
- `/ai/finalize/` - Generate summaries

---

Built with ❤️ using Nuxt 3

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
