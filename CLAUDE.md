# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static website project for Jordan Joe Cooper's developer portfolio. It uses vanilla HTML, CSS, and JavaScript with no build tools or package managers.

## Development Commands

### Local Development Server

Since this is a static site, you can use any simple HTTP server:

```bash
# Python (recommended if Python is installed)
python3 -m http.server 8000

# Node.js (if available)
npx http-server

# PHP (if available)
php -S localhost:8000
```

Then visit `http://localhost:8000` in a browser.

### Direct File Access

You can also open `index.html` directly in a browser, though some features may not work due to CORS restrictions.

## Project Architecture

### File Structure

```
/
├── index.html          # Main entry point
├── styles/
│   └── main.css       # All CSS styles
├── scripts/
│   └── main.js        # All JavaScript code
└── README.md
```

### Design Philosophy

- **No Build Tools**: This project intentionally avoids build tools, bundlers, or package managers for simplicity
- **Vanilla JavaScript**: No frameworks or libraries; pure JavaScript for maximum compatibility
- **Single Page**: Currently a single-page site; additional pages should be created as separate HTML files
- **Self-Contained**: All assets are local; no CDN dependencies

## Deployment

This static site can be deployed to any static hosting service by uploading all files:
- GitHub Pages
- Netlify
- Vercel
- Any web server

No build step is required.
