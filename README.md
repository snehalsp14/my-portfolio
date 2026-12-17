
# My Personal Portfolio Website

## 1. Project Overview

This project is a personal portfolio website developed using React.js.
It showcases my professional profile, technical skills, projects,
resume, and contact information.

The portfolio is designed to provide a clean, responsive, and
user-friendly experience across desktop, tablet, and mobile devices.

## 2. Objectives

- Create a professional personal portfolio website.
- Display personal and professional information.
- Showcase technical skills and completed projects.
- Provide resume access.
- Allow visitors to contact me.
- Implement separate pages using React Router.
- Deploy the website online.

## 3. Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Vite
- Git and GitHub
- Vercel

## 4. Project Features

### Home Page
- Introduction and professional profile.
- Welcome section.
- Navigation to other pages.

### About Page
- Professional introduction.
- Educational and career background.
- Work experience.

### Skills Page
- PHP
- Yii2 Framework
- Laravel
- MySQL
- REST APIs
- JavaScript
- React.js
- HTML and CSS

### Projects Page
Displays my project experience:

**Zwara**
- Food delivery application.
- Backend API development and integration.
- PHP and Yii2 Framework.
- MySQL database management.
- API debugging and maintenance.

**Wishlist**
- Fashion discovery and wishlist application.
- Backend support and maintenance.
- REST API troubleshooting.
- Database issue resolution.

**Within**
- Geo-marketing application.
- API issue resolution.
- Backend functionality debugging.
- Integration issue support.

### Resume Page
- Provides access to download my resume.

### Contact Page
- Displays contact information.
- Provides an option to contact me through email.

## 5. Project Structure

```text
my-portfolio/
│
├── public/
│   └── resume.pdf
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## 6. Development Process

### Step 1: Create React Project

Created the React project using Vite.

```bash
npm create vite@latest my-portfolio -- --template react
```

### Step 2: Install Dependencies

```bash
npm install
npm install react-router-dom
```

### Step 3: Develop Components and Pages

Created separate components and pages for Home, About,
Skills, Projects, Resume, and Contact.

### Step 4: Implement Navigation

Used React Router DOM to navigate between separate pages.

Example:

```jsx
import { BrowserRouter } from "react-router-dom";
```

Implemented `Routes`, `Route`, `Link`, and `NavLink`
for page navigation.

### Step 5: Design and Styling

Used CSS to create a clean and responsive interface.

Implemented:
- Responsive layouts.
- Navigation bar.
- Project cards.
- Consistent colors and spacing.
- Mobile-friendly design.

### Step 6: Run the Project

```bash
npm run dev
```

The application runs locally using the Vite development server.

### Step 7: Build the Project

```bash
npm run build
```

Vite generates production-ready files inside the `dist` folder.

### Step 8: Preview Production Build

```bash
npm run preview
```

Used this command to test the production build locally.

## 7. Challenges Faced and Solutions

### Challenge 1: Page Navigation

**Problem:** Initially, all sections were displayed on the same page.

**Solution:** Installed React Router DOM and implemented separate routes
for Home, About, Skills, Projects, Resume, and Contact.

### Challenge 2: Blank Page After Adding Routing

**Problem:** The application displayed a blank page after implementing
BrowserRouter.

**Solution:** Checked the routing configuration, component imports,
file paths, and ensured BrowserRouter was used only once.

### Challenge 3: Project Design

**Problem:** The initial project cards did not have a professional
appearance and the content was crowded.

**Solution:** Improved the CSS using card layouts, spacing, typography,
hover effects, and responsive grid design.

### Challenge 4: GitHub Repository Connection

**Problem:** Git push failed because the local project was not connected
to a remote GitHub repository.

**Solution:** Added the GitHub repository as the origin remote.

```bash
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git add -A
git commit -m "Upload portfolio project"
git push -u origin master
```

### Challenge 5: Production Deployment

**Problem:** The application needed to be prepared for online hosting.

**Solution:** Generated a production build using Vite and configured
the project for deployment through Vercel.

## 8. GitHub Deployment

Uploaded the complete project to GitHub.

Commands used:

```bash
git add -A
git commit -m "Update portfolio project"
git push origin master
```

## 9. Vercel Deployment

Steps followed:

1. Created an account on Vercel.
2. Connected the GitHub account.
3. Imported the portfolio repository.
4. Selected Vite as the project framework.
5. Configured the build settings.

**Build Command:**

```bash
npm run build
```

**Output Directory:**

```text
dist
```

6. Clicked Deploy.
7. Tested the deployed website.

Vercel can automatically deploy future changes when new commits
are pushed to the connected GitHub branch.

## 10. Testing

The following areas should be tested:

- Home page navigation.
- About page content.
- Skills display.
- Projects page layout.
- Resume download.
- Contact email functionality.
- Desktop and mobile responsiveness.
- Browser console errors.
- Production build.

## 11. Future Enhancements

- Add project screenshots.
- Add animations and transitions.
- Integrate a working contact form backend.
- Add project detail pages.
- Improve SEO.
- Add a custom domain.
- Add a downloadable resume.

## 12. Conclusion

This project helped me understand React application development,
component-based architecture, routing, responsive CSS design,
Git version control, GitHub repository management, and deployment
using Vercel.

It provides a professional platform to showcase my PHP backend
development experience, technical skills, and project work.
