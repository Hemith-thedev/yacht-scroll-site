# Horizon 88 — Cinematic Yacht Scroll Experience 🛥️✨

An interactive, scroll-driven luxury yacht tour website designed with Apple-level motion polish, smooth frame-by-frame video scrubbing, and advanced glassmorphism aesthetics.

## 🚀 Features

- **Frame-Accurate Video Scrubbing:** Smoothly scrubs through a 33-second, 1080p continuous camera tour (11 merged interior-to-exterior scenes) powered by GSAP ScrollTrigger and FFmpeg intra-frame optimization (`-g 1`).
- **11-Chapter Story Tour:** Guides visitors seamlessly through the Main Salon, Galley, Private Theatre, Master Suite, En-Suite Spa, Underwater Observation Lounge, Aft Deck, Upper Deck & Helipad, Illuminated Pool, Coastal Profile, and Finale.
- **Multi-Layer Progressive Blur:** Seamless CSS `mask-image` backdrop-blur stack for cinematic depth and clean bottom HUD framing.
- **Liquid Glass Distortion & Prism Sheen:** Lightweight inline SVG `<feTurbulence>` / `<feDisplacementMap>` filter paired with subtle chromatic aberration (RGB split) effects.
- **Responsive Glassmorphism HUD:** Mobile-first navigation bar, chapter story cards, and live scroll-progress indicator.

## 🛠️ Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS v4, Poppins Typography
- **Animations:** GSAP (`ScrollTrigger`)
- **Icons:** `react-icons`
- **Media Optimization:** FFmpeg (`libx264`, `-g 1`, `-crf 18`, `yuv420p`)

## 📦 Local Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/Hemith-thedev/yacht-scroll-site.git](https://github.com/Hemith-thedev/yacht-scroll-site.git)
   cd yacht-scroll-site


   ```

<hr />

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
