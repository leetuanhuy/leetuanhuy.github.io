# Portfolio — Lê Tuấn Huy

Static HTML/CSS/JS portfolio & quick-links page built from CV, ready to deploy on **GitHub Pages**.

## Files
- `index.html` — Main portfolio & quick-links page
- `style.css` — Responsive dark/light theme styles
- `script.js` — Theme toggle, mobile menu, copy-email toast, scroll animations

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g. `leetuanhuy.github.io` for your main site, or `portfolio` for a project site).
2. Push these files (`index.html`, `style.css`, `script.js`) to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/leetuanhuy/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)`
   - Click **Save** and wait ~1 minute for your live URL.
