# Olive Landing Page — React

A pixel-faithful recreation of the Olive grocery scanner landing page, built with React + Vite + CSS Modules.

## Tech Stack
- React 18
- Vite 4
- CSS Modules
- Google Fonts (Fraunces + DM Sans)

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start dev server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production
```bash
npm run build
```

## Project Structure
```
olive-landing/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx
        ├── Navbar.module.css
        ├── OliveLogo.jsx
        ├── Hero.jsx
        ├── Hero.module.css
        ├── SocialProof.jsx
        ├── SocialProof.module.css
        ├── PhoneMockup.jsx
        └── PhoneMockup.module.css
```

## Features Implemented
- Sticky navbar with all links and CTA button
- Social proof pill with gradient avatars
- Hero headline in Fraunces serif with fade-up animations
- Download for iOS + community CTA buttons
- Phone mockup with product card, score badge, Oliver Says section, and breakdown bars
- Ghost phones on left/right with rotation effect
- Radial glow behind phone
- Fully responsive design
