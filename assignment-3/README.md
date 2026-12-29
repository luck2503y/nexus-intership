# Assignment 3: CraftWeb Mini Website

A responsive 3-section mini website (**Home**, **About & Features**, **Contact**) with lightweight vanilla JavaScript interactions built for the **Nexus Full Stack Development Internship**.

## Assignment Checklist

- [x] 3-section website (`Home`, `About & Features`, `Contact`)
- [x] Lightweight JavaScript interactions:
  - Light / Dark **theme toggle** with `localStorage` persistence
  - Interactive **FAQ accordion**
  - **Contact form** validation and inline confirmation alert
  - Responsive **mobile navigation menu** toggle
- [x] Smooth anchor navigation (`scroll-behavior: smooth` + `scroll-margin-top`) and consistent styling across sections
- [x] Ready to deploy on **GitHub Pages** or **Vercel** with zero build step

## Project Structure

```text
assignment-3/
├── index.html   # Semantic HTML5 markup for Home, About/Features & Contact
├── styles.css   # Light/Dark CSS custom properties, Grid/Flexbox & responsive styles
├── script.js    # Theme toggle, mobile menu, FAQ accordion & form confirmation logic
└── README.md    # Project overview and deployment guide
```

## How to Run Locally

Open `assignment-3/index.html` directly in your browser, or use the **Live Server** extension in VS Code.

## How to Deploy Live

### Option A — GitHub Pages
1. Open the repository on GitHub (`https://github.com/luck2503y/nexus-intership`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
4. Once live, open: `https://luck2503y.github.io/nexus-intership/assignment-3/`

### Option B — Vercel
1. Import `luck2503y/nexus-intership` in Vercel.
2. Set **Root Directory** to `assignment-3` (Framework Preset: **Other**).
3. Click **Deploy** to get a live HTTPS URL.
