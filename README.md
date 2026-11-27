# Catherine Jade Original — Portfolio

A multi-page personal portfolio for Catherine Jade Original, BSIT student and web developer. The site is built entirely with **HTML5, CSS3, and vanilla JavaScript (ES6+)** — no frameworks, TypeScript, npm packages, or build tools.

## Pages

- `index.html` — Home: hero, introduction, capabilities, featured projects, and call to action
- `about.html` — Story, skills, tools, and education/experience timeline
- `works.html` — Filterable project gallery with an accessible project-detail modal
- `contact.html` — Validated contact form, direct contact details, and copy-email action

## Project Structure

```
jadie_portfolio/
├── index.html
├── about.html
├── works.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       ├── portrait_developer_studio_1795659856214.jpg
│       ├── project_ai_automation_1795659857913.jpg
│       ├── project_campus_web_1795659856903.jpg
│       ├── project_database_system_1795659857206.jpg
│       └── project_ui_design_1795659857561.jpg
└── README.md
```

## Features

- Light and dark themes with the choice saved in `localStorage`
- Sticky responsive navigation with a mobile drawer
- Scroll-reveal animations and animated skill bars using `IntersectionObserver`
- Works page category filtering with shareable `?category=` URLs
- Keyboard-dismissible project detail modal with backdrop-click close
- Client-side contact form validation and success/reset states
- Copy-email button using the Clipboard API
- Responsive layouts for desktop, tablet, and mobile
- Reduced-motion support and accessible focus states
- Inline SVG icons and resilient image fallbacks

## Running the Site

No installation or build step is required.

**Option 1 — Open directly**

Open `index.html` in any modern browser.

**Option 2 — VS Code Live Server**

Right-click `index.html` and choose **Open with Live Server**.

**Option 3 — Local PHP server (XAMPP)**

From the project folder, run:

```bash
php -S localhost:8000
```

Then visit `http://localhost:8000`.

## Notes

- Typography uses Google Fonts (Outfit, Plus Jakarta Sans, and JetBrains Mono). An internet connection is needed to load the web fonts; system fallback fonts are defined in the stylesheet.
- The contact form is client-side only. Because this is a static site, the success message also provides the direct email address for sending a message.
