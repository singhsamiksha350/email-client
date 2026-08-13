# Email Client

This is a simple email app I built for the Userfacet Frontend Assessment. It looks and works like a real email inbox, using fake (mock) data instead of real emails.

## What I Used to Build It

- React
- JavaScript
- Vite (to run and build the project)
- Chakra UI (for styling)
- React Icons (for icons like search, star, trash)

## What the App Can Do

- Shows an inbox with a sidebar, a list of email threads, and the opened email — like a real email client
- Click on an email to open and read it
- Shows which emails are unread
- Has a reply box to write a reply
- Has an AI button that summarizes the email using an AI API
- Shows a loading message while AI is working, and an error message if it fails

## How to Run This Project

### What You Need First

- Node.js installed on your computer
- npm (comes with Node.js)

### Step 1: Install the Project

```bash
npm install
```

### Step 2: Add the AI API Key

This project needs an API key to use the AI summarize feature. Create a file named `.env` in the main folder (or check if it's already there) and put this inside it:

```env
VITE_AI_API_TOKEN=sk-283df07de7164c0281f5d8c01846029e
```

### Step 3: Start the App

```bash
npm run dev
```

Then open the link it shows in the terminal (usually `http://localhost:5173`).

## How the AI Feature Works

When you click "Summarize," the app sends the email text to this AI API:

```text
https://ai-api.userfacet.com/v1/chat/completions
```

It uses the `gpt-4o-mini` model. All the code for this is in `src/services/ai.js`.

## How the Code is Organized

- `App.jsx` — the main file, keeps track of which email is selected
- `Sidebar.jsx` — the left menu (Inbox, Starred, Sent, etc.)
- `ThreadList.jsx` — the middle list of emails, lets you click to open one
- `ThreadView.jsx` — the right side that shows the opened email, reply box, and AI summary
- `services/ai.js` — sends the request to the AI and gets the summary back
