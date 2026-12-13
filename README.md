<div align="center">

# Muhammad Wahab Hussain · Portfolio

**An animated developer portfolio built with React 19, GSAP and Lenis smooth scrolling.**

[![Live Site](https://img.shields.io/badge/Live_Site-Visit-C6F432?style=for-the-badge&logo=vercel&logoColor=black)](https://gsap-portfolio-latest.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/wahabhussain01/)

![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP_3-88CE02?style=flat-square&logo=greensock&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-111111?style=flat-square)

</div>

<p align="center">
  <img src="docs/desktop.jpg" alt="Portfolio hero section on desktop" width="72%" />
  &nbsp;
  <img src="docs/mobile.jpg" alt="Portfolio hero section on mobile" width="22%" />
</p>

---

## ✨ Features

- **Animated preloader and hero intro.** A GSAP timeline plays a curtain preloader, and the hero intro starts as the curtain lifts.
- **Scroll-driven text reveals.** A reusable `useRevealText` hook splits headings into masked lines, words or characters with GSAP `SplitText` and animates them in with `ScrollTrigger`.
- **Buttery smooth scrolling.** Lenis runs on GSAP's ticker, so smooth scroll and `ScrollTrigger` share one frame loop and never drift apart.
- **Magnetic buttons.** A `useMagnetic` hook pulls buttons toward the cursor with `gsap.quickTo` and springs them back on leave. It switches off on touch screens.
- **Custom cursor, side navigation and an infinite tech-stack marquee.**
- **Fully responsive.** Separate mobile menu and layout, tested down to 390px wide.
- **Accessible motion.** Every animation respects `prefers-reduced-motion`. Users who turn motion off get the content instantly, with no preloader.
- **Data-driven content.** Profile, skills, experience and projects live in `src/data/`, so updating the portfolio means editing data, not components.

---

## 🧱 Tech Stack

| Area | Tools |
| :--- | :--- |
| UI | React 19, Tailwind CSS 4, React Icons |
| Animation | GSAP 3 (`ScrollTrigger`, `SplitText`, `@gsap/react`), Lenis |
| Build | Vite 7, ESLint |
| Hosting | Vercel |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/      # Preloader, Cursor, SideNav, MobileMenu
│   └── ui/          # MagneticButton, Marquee, Chip, SectionHeading, ...
├── sections/        # Hero, StackBand, About, Skills, Experience, Projects, Contact
├── hooks/           # useSmoothScroll, useRevealText, useMagnetic
├── data/            # profile, skills, experience, projects, navigation
├── context/         # AppContext (intro state + scrollTo helper)
└── lib/gsap.js      # registers GSAP plugins once, shared defaults
```

---

## 🚀 Run Locally

```bash
git clone https://github.com/waahaab01/GSAP-Portfolio.git
cd GSAP-Portfolio
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build in dist/
npm run preview    # preview the production build
```

---

## 📬 Contact

**Muhammad Wahab Hussain**, Frontend Developer (React · Next.js · TypeScript) in Lahore, Pakistan. Open to full-time roles in Lahore and remote.

- 🌐 [gsap-portfolio-latest.vercel.app](https://gsap-portfolio-latest.vercel.app/)
- 💼 [linkedin.com/in/wahabhussain01](https://www.linkedin.com/in/wahabhussain01/)
- ✉️ [waahaab7233@gmail.com](mailto:waahaab7233@gmail.com)
