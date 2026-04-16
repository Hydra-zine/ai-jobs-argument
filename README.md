# AI & The Workforce — Project 4 Site

A multimodal remix of an academic argument about AI's impact on entry-level tech employment.
Built with React + Vite, deployed to GitHub Pages.

## Setup

```bash
npm install
npm run dev        # local dev server at http://localhost:5173
npm run build      # production build → dist/
```

## Deploying to GitHub Pages

### 1. Create your GitHub repo
Create a new repo named `ai-jobs-argument` (or whatever you want the URL slug to be).

### 2. Update vite.config.js
Change the `base` value to match your repo name:
```js
base: '/your-repo-name/',
```

### 3. Push your code
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/your-repo-name.git
git push -u origin main
```

### 4. Deploy
```bash
npm run deploy
```
This runs `gh-pages -d dist`, which pushes your built site to the `gh-pages` branch.

### 5. Enable GitHub Pages
- Go to your repo → Settings → Pages
- Set source to **Deploy from a branch** → `gh-pages` → `/ (root)`
- Your site will be live at: `https://YOUR_USERNAME.github.io/your-repo-name/`

## Project Structure

```
src/
├── App.jsx                      # main layout
├── index.css                    # global design tokens + resets
├── main.jsx                     # entry point
└── components/
    ├── Navbar.jsx / .module.css
    ├── Hero.jsx / .module.css       ← headline + deck
    ├── StatCards.jsx / .module.css  ← animated stat counters
    ├── DataChart.jsx / .module.css  ← recharts bar/line chart (switchable)
    ├── ProblemSection.jsx / .module.css ← prose + pull quote
    ├── PillarsGrid.jsx / .module.css    ← 3-column solutions grid
    ├── Counterargument.jsx / .module.css
    ├── Sources.jsx / .module.css    ← numbered bibliography
    └── Footer.jsx / .module.css
```

## Customization tips

- **Chart data** is in `DataChart.jsx` — values are indexed to 2019=100 baseline.
  Adjust these arrays if you find updated figures.
- **Colors** are all CSS variables in `index.css` — change `--accent` to retheme the whole site.
- **Fonts** are loaded via Google Fonts in `index.html` (Playfair Display + DM Sans + DM Mono).
- The `base` in `vite.config.js` **must match your repo name exactly** or asset paths will break on GitHub Pages.
