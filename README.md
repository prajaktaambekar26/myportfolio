# Prajakta Ambekar — Portfolio

React + Vite portfolio with light/dark mode and a responsive layout.

## Run locally
```bash
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Build for hosting
```bash
npm run build
```
Upload the `dist/` folder to Netlify, Vercel, GitHub Pages or any static host.

## Contact form (free email delivery)
1. Go to https://web3forms.com, enter prajaktaambekar45@gmail.com and click "Create Access Key".
2. Copy the key from the email you receive.
3. Paste it into `web3formsKey` in `src/data.js`, then commit and push.
Messages people send from the form arrive in your Gmail (free plan: 250 messages a month).

## Editing content
All text (summary, skills, jobs, projects, education, contact) lives in `src/data.js`.
Your photo is `src/assets/profile.jpeg`. Colors for both themes are the variables at the top of `src/index.css`.
