# JoeBlock Web

This is the browser-based JoeBlock version for hosting on Render or another Node.js host. It keeps the JoeBlock dashboard, search, tabs, navigation arrows, and viewer fullscreen controls.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000.

## Deploy on Render

1. Create a GitHub repository and upload the contents of this folder.
2. In Render, choose **New** → **Web Service** and connect that repository.
3. Use these settings:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
4. Deploy. Render will provide a public `onrender.com` URL.
5. Optional: set `SEARXNG_URL` to a reliable SearXNG instance that permits JSON search requests. The default public endpoint may be unavailable or rate-limited.

## Important browser limitation

A regular website cannot use Electron's privileged `<webview>`. The hosted version uses a standard iframe. Many websites (including some sign-in pages and streaming services) block iframe embedding through their security headers or browser restrictions. The **Open in browser** button is provided for those sites. JoeBlock does not bypass those restrictions. Browser back/forward buttons track URLs opened through JoeBlock; they cannot inspect navigation that happens privately inside a cross-origin iframe.
