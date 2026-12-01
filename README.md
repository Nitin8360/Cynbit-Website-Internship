# Cynbit Technologies — Website UI/UX & Responsiveness Prototype

An independent React + Vite frontend prototype created for the **Full Stack Developer Intern** technical assessment at **Cynbit Technologies**.

- **Original Website Reference:** [https://cynbit.in/](https://cynbit.in/)
- **GitHub Repository:** [https://github.com/Nitin8360/Cynbit-Website-Internship](https://github.com/Nitin8360/Cynbit-Website-Internship)
- **Live Deployment (Vercel):** [https://cynbit-ui-improvements.vercel.app/](https://cynbit-ui-improvements.vercel.app/)

> **Disclaimer:** This is an independent frontend prototype built without access to Cynbit Technologies' private source code or backend services. It demonstrates proposed UI/UX, accessibility, and responsiveness improvements without modifying the production website.

---

## Problems Identified on the Original Website

1. **Responsive Navigation & Hamburger Menu (Issue 1):**
   When viewport width narrows—either on mobile/tablet or when desktop browser zoom (110%–120%+) reduces CSS viewport width—the navigation switches to a hamburger menu, but once opened it lacks a convenient close control (no clear `X` button, `Escape` dismissal, outside-click dismissal, or body scroll lock).
2. **"How we construct digital success." Section Overflow (Issue 2):**
   The two-column section with process copy on the left and a large illustration on the right allowed the right-side illustration to clip at the viewport edge and cause horizontal overflow.
3. **General Responsive Consistency (Issue 3):**
   Typography, card/grid spacing, and illustration containers needed consistent scaling across `320px`–`1440px` viewports and `100%`–`150%` browser zoom without horizontal scrolling.
4. **Contact Form UX & Validation (Issue 4):**
   The contact form (`Full Name`, `Email Address`, `Company (Optional)`, `Industry (Optional)`, `Your Message`, `Send Inquiry`) needed structured client-side validation, accessible error feedback, a live character counter, duplicate-submission protection, and a clear submission state.

---

## Improvements Implemented

- **Accessible Responsive Navigation (`Navbar.jsx`, `MobileMenu.jsx`):**
  - Breakpoint-driven transition at `1120px` (`@media (max-width: 1120px)`) so both mobile devices and zoomed desktop viewports switch cleanly.
  - Explicit `X` close button inside the drawer and toggle button, `Escape` key handler with focus restoration, backdrop click-outside dismissal, link-click dismissal, body scroll lock, and automatic close on desktop resize via `matchMedia`.
- **Overflow-Proof Process Section (`ProcessSection.jsx`):**
  - Two-column CSS Grid (`minmax(0, 1.05fr) minmax(0, 0.95fr)`) stacking cleanly below `960px`.
  - Interactive six-stage workflow (`01. Discovery & audit` through `06. Deployment & evolution`) synchronized with a proportional, bounded SVG blueprint diagram.
- **Validated Contact Form (`ContactForm.jsx`):**
  - Preserves all original fields (`Full Name`, `Email Address`, `Company`, `Industry`, `Your Message`) in a responsive 2-column desktop / 1-column mobile layout.
  - Pure validation helper (`validateContactForm`), accessible `aria-invalid` / `aria-describedby` / `role="alert"` messages, live `0 / 1000` character counter, loading state, duplicate-submit guard, and a clearly labeled prototype demo success state.

---

## Technology Stack

- **Frontend:** React 19, Vite 6, JavaScript (JSX), CSS3 (custom properties, CSS Grid, Flexbox, `clamp()` fluid typography)
- **Tooling:** npm, Git, GitHub, Chrome DevTools
- **Deployment Target:** Vercel

---

## Project Structure

```text
cynbit-ui-improvements/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── TECHNICAL_REPORT.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── App.css
    └── components/
        ├── Navbar.jsx
        ├── Navbar.css
        ├── MobileMenu.jsx
        ├── MobileMenu.css
        ├── ProcessSection.jsx
        ├── ProcessSection.css
        ├── ContactForm.jsx
        └── ContactForm.css
```

---

## Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd Cynbit-Website-Internship
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Create a production build:**
   ```bash
   npm run build
   ```
   Preview the production build locally with `npm run preview`.
