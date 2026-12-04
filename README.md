# Karnet2Route

Modern travel blog — light, fast, and ready for Cloudflare.

**Tagline:** We haven't been everywhere, but it's on our list.

## Brand

- Gold accent: `#C9960C`
- Soft gold: `#CCB38D`
- Deep burgundy: `#5D0C1D`
- Logo font: Sacramento

## Structure

```
karnet2route/
├── index.html          # Homepage
├── blog.html           # Blog listing
├── posts/              # Individual guides
│   ├── cordoba.html
│   ├── ronda.html
│   └── bernina-express.html
├── css/style.css
├── js/main.js
├── images/logo.png
└── wrangler.toml
```

## Local preview

Just open `index.html` in a browser, or run a simple static server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Deploy to Cloudflare Pages

### Option 1 — Drag & drop (fastest)
1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. Create a new project → Upload assets
3. Drag the entire `karnet2route` folder
4. Deploy

### Option 2 — Wrangler CLI
```bash
npm install -g wrangler
wrangler login
wrangler pages deploy . --project-name=karnet2route
```

### Option 3 — Git integration
Push this folder to a GitHub repo and connect it to Cloudflare Pages for automatic deploys.

## Custom domain
Once deployed, add your domain (e.g. karnet2route.com) in the Cloudflare Pages project settings.

## Next content steps
- Replace image placeholders with real photos
- Swap the sample YouTube embeds with your real video IDs
- Add more posts using the same template structure
- Consider adding a simple contact form or newsletter later

## Blog post template features
Every post includes:
- Quick summary box
- Table of contents
- Practical info cards
- YouTube video section
- Key takeaways

This keeps longer travel stories readable and engaging.
