# HTComp - Pure HTML/CSS/JS Reusable Components

## Our Mission
To bridge the gap between modern, app-like component libraries (like shadcn/ui or Hero UI) and traditional server-rendered environments. HTComp provides beautiful, highly-polished, and fully accessible web components using nothing but pure HTML, CSS, and vanilla JavaScript.

## The Objective
In the modern web development ecosystem, developers working with platforms like **Shopify (Liquid)**, **WordPress (PHP)**, or just purely static **HTML** sites are often left behind by the massive wave of React/Vue exclusive component libraries. 

HTComp is built to solve this by providing a radically simple approach: **Copy and Paste components**. No complex build steps, no virtual DOMs, just high-quality markup and styles that feel inherently native and "app-like."

### Why HTComp?
1. **Zero Dependencies**: You don't need React, Vue, or Angular. Just include the CSS/JS and copy the HTML.
2. **App-Like Design**: We focus on pixel-perfect, premium aesthetics. Think glassmorphism, subtle micro-animations, perfect sizing, and deep attention to typography.
3. **Framework Agnostic**: Easily drop these into Shopify Liquid templates, Laravel Blade, Django templates, or static HTML.
4. **Accessible First**: Built with correct ARIA attributes and keyboard navigation in mind.

## How to Use

HTComp follows a "Copy & Paste" philosophy similar to shadcn/ui. 

### 1. Setup the Foundation
Include our core CSS variables (for theming, colors, and typography) and the base reset in your project's `<head>`.

```html
<!-- Example setup in your <head> -->
<link rel="stylesheet" href="/path/to/htcomp-core.css">
<!-- Optional utilities or theme overrides -->
<link rel="stylesheet" href="/path/to/htcomp-theme.css">
```

### 2. Copy the Component
Browse the component library, find what you need, and copy the HTML structure directly into your project.

```html
<!-- Example: A modern Button Component -->
<button class="htc-btn htc-btn-primary" type="button">
  <span>Click Me</span>
</button>
```

### 3. Initialize JS (If required)
Some interactive components (like Modals, Dropdowns, or Accordions) require a tiny snippet of vanilla JS.

```html
<!-- Include at the end of your <body> -->
<script src="/path/to/htcomp-interactive.js"></script>
```

---

## Public Deployment & Documentation

### GitHub Pages (Recommended)
HTComp is optimized for **GitHub Pages**. To make your documentation public:
1.  **Push to GitHub**: Initialize a repository and push this code to a main/master branch.
2.  **Enable Pages**: In your repository's **Settings > Pages**, set the source to deploy from the `main` branch and the **root** folder.
3.  **Live Site**: Your library and landing page will be instantly live at `https://your-username.github.io/htcomp/`.

### Performance & Bundling
HTComp provides two bundling options in the `dist/` directory:
-   **`htcomp-core.css/js`**: (~10-13KB) Includes only essential styles (Reset, Variables, Typography, Layout, Utilities). Use this for maximum performance when you only need the layout engine.
-   **`htcomp.css/js`**: (~77KB) Includes the full component suite (Charts, Data Tables, Carousels, etc.).

### Building the Library
If you've modified the source files in `src/`, run our build script to update the production files in `dist/`:
```bash
node scripts/build.js
```

## Structure & Architecture
-   **/src**: Raw CSS and JS component modules.
-   **/dist**: Bundled and production-ready `htcomp.css` and `htcomp.js`.
-   **/docs**: Full documentation shell with interactive examples.
-   **/scripts**: Build and development utilities.

---
Built with ❤️ for standard web compatibility.
