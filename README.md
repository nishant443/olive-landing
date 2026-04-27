# 🫒 Olive – Landing Page

A pixel-faithful recreation of the [Olive](https://www.oliveyourhealth.com/) grocery scanner landing page, built with **React 18**, **Vite 4**, and **Tailwind CSS 3**. No separate CSS modules — all styling is done through Tailwind utility classes.

---

## 📸 Preview

> Recreates the Olive homepage including the sticky navbar, animated hero section, social proof strip with real avatars, and an interactive phone mockup with product score card.

---

## 🗂 Project Structure

```
olive-landing/
├── index.html                  # App entry point
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind theme + custom tokens
├── postcss.config.js           # PostCSS (required by Tailwind)
├── package.json
└── src/
    ├── main.jsx                # React root render
    ├── App.jsx                 # Root component
    ├── index.css               # Tailwind directives (@base, @components, @utilities)
    └── components/
        ├── Navbar.jsx          # Sticky top navigation bar
        ├── OliveLogo.jsx       # Custom SVG olive logo
        ├── Hero.jsx            # Hero section (headline, CTA buttons, phone)
        ├── SocialProof.jsx     # Avatar stack + "Trusted by..." pill
        └── PhoneMockup.jsx     # Phone UI with score card & breakdown bars
```

---

## ⚙️ Prerequisites

Make sure you have the following installed before running the project:

| Tool | Version | Check |
|------|---------|-------|
| [Node.js](https://nodejs.org/) | v16 or higher | `node -v` |
| npm | v8 or higher | `npm -v` |

> **Tip:** Use [nvm](https://github.com/nvm-sh/nvm) to manage Node versions easily.

---

## 🚀 Getting Started

### 1. Clone or unzip the project

If you downloaded the zip:
```bash
unzip olive-landing-tailwind.zip
cd olive-landing
```

If cloning from a repo:
```bash
git clone <your-repo-url>
cd olive-landing
```

### 2. Install dependencies

```bash
npm install
```

This installs React, Vite, Tailwind CSS, PostCSS, and Autoprefixer.

### 3. Start the development server

```bash
npm run dev
```

Open your browser at **[http://localhost:5173](http://localhost:5173)**

The dev server has hot module replacement (HMR) — any changes you save will reflect instantly in the browser.

---

## 🏗 Build for Production

```bash
npm run build
```

The optimised output is generated in the `dist/` folder. To preview the production build locally:

```bash
npm run preview
```

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 |
| Build Tool | Vite 4 |
| Styling | Tailwind CSS 3 |
| Fonts | Google Fonts – Fraunces + DM Sans |
| Icons / Emoji | Native emoji |
| Avatars | [randomuser.me](https://randomuser.me/) (free, no attribution required) |

---

## 🧩 Component Overview

### `Navbar.jsx`
Sticky top navigation with the Olive logo, six nav links (three with dropdown arrows), a **Sign in** link, and the **Get Olive →** CTA button.

### `OliveLogo.jsx`
A custom inline SVG of the olive character — the green ellipse body, lighter inner ellipse, stem, and leaf. Accepts a `size` prop (default `32`).

### `SocialProof.jsx`
The pill-shaped social proof strip. Renders four real face photos from `randomuser.me` in an overlapping stack (using negative `marginLeft`), followed by a `3k+` count badge, then the trust copy.

### `Hero.jsx`
The main hero section containing:
- The `SocialProof` pill
- Large serif headline (`Fraunces` font)
- Subtitle paragraph
- **Download for iOS** button + **Join the Olive Community** text link
- The `PhoneMockup` component
- Fade-up entrance animations via a scoped `@keyframes fadeUp` rule

### `PhoneMockup.jsx`
A CSS-only phone frame (no image) containing:
- Black notch bar
- Product card with emoji thumbnail, product name, and author
- Score badge (`46/100`) with amber styling
- **Oliver Says** quote card
- Breakdown bar chart (Sugars / Additives / Nutrients)
- Two faded ghost phones on left and right, slightly rotated, for depth
- A radial green glow behind the phone cluster

---

## 🎨 Tailwind Customisation

Custom design tokens are defined in `tailwind.config.js`:

```js
theme: {
  extend: {
    fontFamily: {
      fraunces: ['Fraunces', 'serif'],
      dm: ['DM Sans', 'sans-serif'],
    },
    colors: {
      olive: {
        DEFAULT: '#3d5a1e',
        light: '#5a7a2e',
      },
      cream: {
        DEFAULT: '#f5f2e8',
        dark: '#ede9d8',
      },
    },
  },
}
```

Use these tokens in your components like:
```jsx
<div className="bg-olive text-cream font-fraunces">...</div>
```

---

## 🌐 Fonts

Fonts are loaded via Google Fonts in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;0,700;0,800;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
```

- **Fraunces** — used for headlines and score numbers (serif, expressive)
- **DM Sans** — used for body text, nav, and buttons (clean, geometric sans)

---

## 🐛 Troubleshooting

**Styles not applying?**
Make sure `src/index.css` starts with the Tailwind directives:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
And that it is imported in `src/main.jsx`:
```js
import './index.css'
```

**Fonts not loading?**
Check your internet connection — Google Fonts are loaded from an external CDN. For offline use, download and self-host the fonts in `src/assets/fonts/` and update the `@font-face` rules in `index.css`.

**Avatar images not loading?**
The avatars use `https://randomuser.me` which requires an internet connection. Replace the URLs in `SocialProof.jsx` with local images in `src/assets/` if working offline:
```jsx
import avatar1 from '../assets/avatar1.jpg'
const avatars = [avatar1, ...]
```

**Port 5173 already in use?**
Vite will automatically try the next available port, or you can specify one:
```bash
npm run dev -- --port 3000
```

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Build optimised production bundle to `dist/` |
| `npm run preview` | Serve the production build locally for testing |

---

## 📄 License

This project is a UI recreation built for educational/portfolio purposes. All original branding belongs to [Olive](https://www.oliveyourhealth.com/).
