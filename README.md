# Muhammed Ansil M — Interactive 3D Portfolio

An interactive, full-width 3D developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Three.js / React Three Fiber**, **Motion**, and **Tailwind CSS v4**. Designed as a single seamless `#08090D` dark canvas combining a rigged real-time 3D character with cursor eye/head tracking, scroll-choreographed UI reveals, and accessible progressive fallbacks.

---

## Features

- **Interactive 3D Hero Stage**
  - Automatic startup upon page load with **no manual enable gate**.
  - Stylized 3D developer avatar (`67` skeleton joints, `59` morph targets) with independent `LeftEye` / `RightEye` cursor tracking, damped `Neck` / `Head` follow, natural blinking, chest breathing, and Mixamo idle animation.
  - Procedural `<Environment>` reflections (`Lightformer`), volumetric-style cyan/teal background halo (`BackgroundGlow`), floating purple background orb (`FloatingOrb`), and `useFrame` ref-based animations (zero per-frame React re-renders).
  - SSR-safe WebGL gating (`useWebGLSupport`), loading state (`SceneLoader`), error boundary (`SceneErrorBoundary`), and reduced-motion pose adaptation (`useReducedMotion`).
- **Unified Motion & Scroll Experience**
  - Centralized reusable Motion system (`Reveal`, `StaggerContainer`, `ParallaxElement`, `AnimatedSection`, `ScrollProgress`, `TiltCard`, `SectionAtmosphere`, `SectionLineMask`) with root `<MotionConfig reducedMotion="user">`.
  - Scroll-progress bar (`scaleX`), staggered card & badge entrances, desktop-only perspective tilt, and a progressive scroll-drawn vertical experience timeline.
- **Complete Engineering Showcase**
  - **About & Engineering Profile:** Verified identity metadata, languages, and core architectural pillars.
  - **Technical Skills:** `5` domains (`Backend & APIs`, `Frontend & UI/UX`, `Databases`, `Containers, Dev Tools & CMS`, `Data & Computer Vision`) with interactive domain filtering.
  - **Experience Timeline:** Scroll-linked timeline highlighting roles at Prodev Info Solutions, SkillUno Academy, and Riss Technologies.
  - **Key Projects Showcase:** Filterable projects (`All`, `Full-Stack`, `Data & AI`, `CMS & Web`) with architectural diagram previews and accessible native `<dialog>` case-study details.
  - **Education & Credentials:** Academic degrees, `6` technical certifications, working languages, and core strengths.
  - **Interactive CV Viewer & Contact:** Accessible native `<dialog>` resume viewer with `Print / Save PDF`, clipboard email copy, and a pre-filled `mailto:` inquiry composer.
- **Responsive & Accessible**
  - Engineered across `320px`, `375px`, `480px`, `768px`, `1024px`, `1440px`, and `1920px` viewports with dedicated mobile stacking, native slide-over `<dialog>` navigation with scrollspy, skip links, and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `16.4.6` (App Router, Turbopack), React `19.3.0`, TypeScript `^5` |
| Styling & Fonts | Tailwind CSS `4.3.3`, `next/font/google` (Space Grotesk, Inter, JetBrains Mono) |
| 3D & WebGL | Three.js `^0.187.0`, `@react-three/fiber` `^9.8.2`, `@react-three/drei` `^10.7.9` |
| Animations & Icons | Motion `^14.14.0`, `lucide-react` `^1.83.0` |
| Quality Tooling | ESLint `^9`, `eslint-config-next` `16.4.6`, TypeScript strict mode (`tsc --noEmit`) |

---

## Project Architecture

```text
├── public/
│   └── models/                  # Local GLB avatar, idle animation clip, and ATTRIBUTION.md
├── src/
│   ├── app/                     # App Router root layout, globals.css, icons, and home page
│   ├── components/
│   │   ├── animations/          # Reusable Motion primitives, variants, ScrollProgress, TiltCard
│   │   ├── layout/              # Slim Navbar with scrollspy drawer & editorial Footer
│   │   ├── sections/            # Hero, ResumeDialog, About, Skills, Experience, Projects, Education, Contact
│   │   ├── three/
│   │   │   ├── character/       # CharacterModel, rig inspector, EyeTracker, HeadTracker, Idle, Animator
│   │   │   └── effects/         # BackgroundGlow & FloatingOrb WebGL atmosphere components
│   │   └── ui/                  # Badge, Button, Container, GradientText, SectionHeading, SectionWrapper, SocialLinks
│   ├── data/                    # Centralized portfolio profile, skills, experience, projects, education, nav
│   ├── hooks/                   # useActiveSection, useReducedMotion, useScrollProgress, useStickyState, useWebGLSupport
│   ├── lib/                     # Utilities (cn, scroll helper, WebGL availability check)
│   ├── styles/                  # TypeScript design tokens mirroring CSS variables
│   └── types/                   # Strict portfolio & Three.js rig TypeScript definitions
└── package.json
```

---

## Getting Started

### Prerequisites
- **Node.js** `20+` and **npm**
- Browser with WebGL support (fallback backdrop activates automatically if unavailable)

### Installation & Local Development

```bash
git clone https://github.com/mhdansil6543-cell/muhammed-ansil-portfolio.git
cd muhammed-ansil-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run lint` | Run ESLint across the repository |
| `npx tsc --noEmit` | Run strict TypeScript type checking |
| `npm run build` | Build optimized production output |
| `npm start` | Serve the production build |

---

## 3D Model Attribution

The interactive character rig and idle animation in `public/models/` are sourced from [`readyplayerme/visage`](https://github.com/readyplayerme/visage/tree/feature/ACT-761-smartAvatar/public) (`male.glb` and `male-idle.glb`) under the **MIT License**. Full source details are recorded in [public/models/ATTRIBUTION.md](public/models/ATTRIBUTION.md).

---

## Contact

- **Developer:** Muhammed Ansil M
- **Location:** Malappuram, Kerala, India
- **Email:** [mhdansil6543@gmail.com](mailto:mhdansil6543@gmail.com)
- **GitHub:** [github.com/mhdansil6543-cell](https://github.com/mhdansil6543-cell)
