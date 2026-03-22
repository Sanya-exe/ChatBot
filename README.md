# Meditations — Chat with Marcus Aurelius

A purpose-built chatbot where you can have a conversation with Marcus Aurelius, the Roman Emperor and Stoic philosopher who authored *Meditations*.

## Why this topic?

Marcus Aurelius wrote *Meditations* as private reflections — never meant to be published. His Stoic philosophy on dealing with stress, failure, and human nature is remarkably relevant to modern life. I wanted to make those ideas accessible through conversation.

## What it does

- Chat with Marcus Aurelius in character, speaking with Stoic wisdom
- Suggested starter questions for new users
- Typing indicator while the bot thinks
- Error state with an on-brand message
- Responsive — works on mobile and desktop

## Tech Stack

- **Frontend:** React.js + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **AI:** Google Gemini API (`gemini-1.5-flash`)

## Run locally

**Backend:**
```bash
cd backend
cp .env.example .env
# Add your GEMINI_API_KEY in .env
npm install
npm start
```

**Frontend:**
```bash
cd frontend
cp .env.example .env.local
# Set VITE_BACKEND_URL if backend is not on localhost:5000
npm install
npm run dev
```
