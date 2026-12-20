# বাংলা AI Assistant

A lightweight Bengali educational chatbot frontend prototype.

## Run locally
Open `index.html` in a browser. No build tools are required.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a **Public** repository named `bangla-ai-assistant`.
2. Upload `index.html`, `style.css`, `app.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your site URL will be:
   `https://YOUR-USERNAME.github.io/bangla-ai-assistant/`

## Important: real AI connection
This is currently a frontend demo with sample responses. GitHub Pages is static hosting and cannot safely store secret API keys. To enable real AI answers, create a backend (for example, a serverless function) that stores the API key as a server-side secret, then have `app.js` send the user's question to that backend.
