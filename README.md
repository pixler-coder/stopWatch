# ⏱ ChronoGlass — Precision Timekeeper

A premium, ultra-modern stopwatch web application built with vanilla HTML, CSS, and JavaScript. ChronoGlass fuses **Glassmorphism** with **Neo-Brutalism** design aesthetics to deliver a visually striking, fully responsive timing experience.

---

## ✨ Features

| Feature | Description |
|---|---|
| **High-Precision Timer** | Displays hours, minutes, seconds, and centiseconds with `requestAnimationFrame`-driven accuracy |
| **Start / Pause / Reset** | Full stopwatch lifecycle with seamless state transitions |
| **Lap Recording** | Record unlimited laps with individual and cumulative time tracking |
| **Best & Worst Laps** | Automatically highlights the fastest (★) and slowest (▾) laps when ≥ 2 laps are recorded |
| **Keyboard Shortcuts** | `Space` — Start/Pause · `L` — Lap · `R` — Reset |
| **Particle Background** | Floating ice-blue and silver micro-particles rendered on a full-screen `<canvas>` |
| **Responsive Design** | Fluid layouts across desktop, tablet, mobile, and tiny screens (down to 380px) |
| **Reduced Motion** | Respects `prefers-reduced-motion` for accessibility |

---

## 🎨 Design System

ChronoGlass uses a carefully curated design language:

- **Glassmorphism** — Frosted glass panels with `backdrop-filter` blur, subtle transparency, and layered depth
- **Neo-Brutalism** — Bold 3px borders, hard-offset box shadows (`8px 8px 0px`), and high-contrast UI elements
- **Color Palette** — Ice-blue primary (`#7DD3FC` / `#38BDF8`) on deep space-black (`#020617` / `#000000`)
- **Typography** — [Inter](https://fonts.google.com/specimen/Inter) for UI text, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for timer digits and monospace elements
- **Micro-Animations** — Breathing glow on active timer panel, pulsing status indicator, colon blink, lap entry slide-in, and button ripple effects

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic, accessible) |
| Styling | Vanilla CSS with custom properties (design tokens) |
| Logic | Vanilla JavaScript (ES6+, IIFE-scoped) |
| Fonts | Google Fonts (Inter, JetBrains Mono) |
| Graphics | Canvas 2D API (particle system) |

**Zero dependencies. No build step. No frameworks.**

---

## 📂 Project Structure

```
webStopClock/
├── index.html    # Semantic HTML shell with ARIA attributes
├── index.css     # Complete design system, components, and responsive breakpoints
├── app.js        # Stopwatch engine, lap logic, keyboard handling, particle system
└── README.md     # You are here
```

---

## 🚀 Getting Started

1. **Clone or download** the project:
   ```bash
   git clone <repository-url>
   cd webStopClock
   ```

2. **Open in the browser** — no server required:
   ```bash
   open index.html
   ```
   Or simply drag `index.html` into your browser.

3. *(Optional)* Serve locally for development:
   ```bash
   npx -y serve .
   ```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Start / Pause the stopwatch |
| `L` | Record a lap |
| `R` | Reset the stopwatch |

> Keyboard shortcuts are disabled when focus is inside an input, textarea, or select element.

---

## 📐 Responsive Breakpoints

| Breakpoint | Target | Adaptations |
|---|---|---|
| `> 700px` | Desktop | Full layout, all animations |
| `≤ 700px` | Tablet | Compact spacing, smaller digits |
| `≤ 520px` | Mobile | Stacked buttons, hidden keyboard hints |
| `≤ 380px` | Small screens | Further reduced digit sizes |

---

## ♿ Accessibility

- Semantic HTML5 elements (`<main>`, `<header>`, `<footer>`, `<section>`)
- ARIA roles and labels (`role="timer"`, `aria-label`, `aria-live`)
- Keyboard-navigable controls with `:focus-visible` outlines
- `prefers-reduced-motion` media query support
- Decorative elements marked with `aria-hidden="true"`

---
## webLink
[text](https://chrononinja.netlify.app/)

---

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
