# Sivasubramanian M – Personal Portfolio

> A premium, modern personal portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript.

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-2563EB?style=flat-square&logo=github)](https://github.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## ✨ Features

- 🌓 **Dark / Light Mode** toggle with localStorage persistence
- 🎨 **Glassmorphism** design elements throughout
- 📱 **Fully responsive** – mobile-first design
- 🎭 **Smooth animations** – scroll-reveal, typing effect, counter animation
- 🖱️ **Micro-interactions** – hover tilts on cards, floating badges, morphing hero image
- ⚡ **Performance-optimised** – passive scroll listeners, IntersectionObserver, no frameworks
- ♿ **Accessible** – ARIA labels, semantic HTML5, keyboard navigation
- 🔍 **SEO-friendly** – meta tags, OG tags, semantic structure
- 🟦 **GitHub Pages ready** – zero build step needed

## 🏗️ Project Structure

```
portfolio/
├── index.html          # Main HTML
├── css/
│   └── style.css       # All styles (design tokens → components → responsive)
├── js/
│   └── script.js       # All interactions (no dependencies)
├── assets/
│   ├── images/
│   │   └── profile.png # Profile photograph
│   ├── icons/          # (Add any custom icons here)
│   └── resume.pdf      # ← Add your resume PDF here
└── README.md
```

## 🚀 Deployment on GitHub Pages

1. Push this folder to a GitHub repository (e.g. `username.github.io` or any repo).
2. Go to **Settings → Pages → Source → Deploy from branch → `main` / `root`**.
3. Your site will be live at `https://username.github.io/` (or `https://username.github.io/portfolio`).

## 🎨 Customisation

All design tokens live at the top of `css/style.css` as CSS custom properties:

```css
:root {
  --primary: #2563EB;          /* Change accent colour */
  --font-sans: 'Inter', ...;   /* Change font */
  /* ... */
}
```

Update your personal links in `index.html`:

- GitHub: replace `href="https://github.com/"` with your profile URL
- LinkedIn: replace `href="https://linkedin.com/"` with your profile URL
- Resume: place your `resume.pdf` in `assets/` (already linked)

## 📦 Tech Stack

| Category | Technology |
|----------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (Custom Properties, Grid, Flexbox, Animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Icons | Boxicons 2.1 |
| Fonts | Google Fonts – Inter, DM Serif Display |
| Hosting | GitHub Pages |

## 📄 License

MIT © 2025 Sivasubramanian M
