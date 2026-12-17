# Snehal Patil — Developer Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, and **React Router** to showcase my work as a **PHP Backend Developer** (Laravel, Yii2, MySQL, REST APIs) expanding into Full Stack Development.

---

## Tech Stack

- **Frontend:** React 18, React Router DOM, JavaScript (ES6+), HTML5, CSS3
- **Build Tool:** Vite
- **Version Control & Hosting:** Git, GitHub

---

## Project Structure

```text
my-portfolio/
├── public/
│   └── resume.pdf             # Downloadable CV
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── MyProfileImg.jpg
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx / Home.css
│   │   ├── About.jsx / About.css
│   │   ├── Skills.jsx / Skills.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── Resume.jsx / Resume.css
│   │   └── Contact.jsx / Contact.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

## Development Process

### 1. Local Setup
Clone the repository and install dependencies:
```bash
git clone https://github.com/snehalsp14/my-portfolio.git
cd my-portfolio
npm install
```

### 2. Run Development Server
Start the Vite local dev server with hot module replacement:
```bash
npm run dev
```

### 3. Production Build
Generate an optimized production bundle inside the `dist/` folder:
```bash
npm run build
```

---

## Deployment Process

This application can be deployed to any static hosting provider such as **Vercel**, **Netlify**, or **GitHub Pages**:

1. Push the latest code to the `main` branch on GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio"
   git push origin main
   ```
2. Connect the `snehalsp14/my-portfolio` repository to **Vercel** or **Netlify**.
3. Configure the build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy to generate a live public URL. *(Note: For single-page routing with React Router, ensure a fallback rewrite rule points all routes to `/index.html`.)*

---

## Challenges Faced & Solutions Implemented

### 1. CSS Class Collision & Import Order on the Projects Page
- **Challenge:** The project cards on `/projects` were squeezed into narrow columns because `.projects-container` was defined in both global `App.css` and `Projects.css`, and `App.css` was imported after the page components in `App.jsx`.
- **Solution:** Moved `import "./App.css"` to the top of `App.jsx` so component stylesheets take priority, and removed duplicate `.projects-container` rules from `App.css`.

### 2. Full-Height Viewport Layout & Bottom Whitespace
- **Challenge:** Pages with shorter content left empty white space beneath the section instead of stretching cleanly to the bottom of the screen.
- **Solution:** Configured `#root` and `.main-content` with `min-height: 100vh` and `display: flex; flex-direction: column`, applying `flex: 1` to page sections so every route fills the viewport down to the footer.

### 3. Static Asset Bundling in Vite
- **Challenge:** Referencing local images inside `src/assets/images/` using relative string paths breaks during production builds.
- **Solution:** Imported assets directly as ES modules (`import profileImg from "../assets/images/MyProfileImg.jpg"`) so Vite resolves and bundles them reliably.

### 4. Git Branch Mismatch & Unrelated Histories
- **Challenge:** Pushing from a local `master` branch to a remote GitHub repository initialized with a `main` branch and `README.md` triggered a non-fast-forward rejection and merge conflict.
- **Solution:** Renamed the local branch (`git branch -M main`), pulled remote history (`git pull origin main --allow-unrelated-histories`), resolved the `README.md` conflict, and pushed cleanly to `origin main`.

---

## Contact

- **GitHub:** [github.com/snehalsp14](https://github.com/snehalsp14)
- **Portfolio:** Built with React & Vite
