# StudyFlow — Smart Student Planner

A mobile-first student planner prototype and color-palette case study made for the **Cognifyz Technologies UI/UX Design Internship**, Level 1, Task 2 — Basic Color Palette. The project demonstrates how a focused three-color system can support clear, accessible study planning.

## Objectives

- Select and apply a harmonious palette of exactly three core design colors.
- Explain the colors’ roles, psychology and visual effect.
- Build an interactive student-planner preview with responsive and accessible controls.
- Measure real WCAG contrast ratios from the selected hex values.

## Features

- Daily greeting, study-task list and live progress ring.
- Complete and un-complete tasks; progress recalculates immediately.
- Add custom tasks and persist the plan in browser local storage.
- Copy each palette HEX code with a keyboard-accessible button.
- Runtime WCAG contrast calculation with pass/fail indicators.
- Responsive project presentation and compact mobile-app preview.
- Semantic page landmarks, visible focus, screen-reader announcements and reduced-motion support.

## Color palette

| Color | HEX | RGB | Primary role |
|---|---|---|---|
| Primary Blue | `#2563EB` | `37, 99, 235` | Actions, links and progress |
| Dark Navy | `#0F172A` | `15, 23, 42` | Main text, structure and emphasis |
| Soft White | `#F8FAFC` | `248, 250, 252` | Page and card canvas |

Opacity variations of these colors provide subtle surfaces and borders. No extra core palette colors are introduced. See [DESIGN_EXPLANATION.md](./DESIGN_EXPLANATION.md) for color psychology, contrast results and design decisions.

## Technologies

- HTML5
- CSS3 (responsive layout, custom properties and reduced-motion support)
- Vanilla JavaScript (DOM APIs, local storage and WCAG contrast calculation)
- Original SVG palette illustration

No backend, framework, API key, external font or paid service is required.

## Folder structure

```text
Cognifyz_Task_02_Basic_Color_Palette/
├── index.html
├── style.css
├── script.js
├── README.md
├── DESIGN_EXPLANATION.md
├── assets/
│   └── color-palette.svg
└── screenshots/
    ├── t2-360px.png
    ├── t2-390px.png
    ├── t2-768px.png
    ├── t2-1024px.png
    ├── t2-1440px.png
    ├── t2-color-palette.png
    ├── t2-contrast-check.png
    └── t2-interactive-planner.png
```

All eight files above are genuine PNG captures of the running page, saved in `screenshots/`. The five viewport captures show the complete page; the palette and contrast captures show those sections alongside the planner at desktop width; the interactive planner capture shows one completed task and a newly added task.

### Screenshot files

- [`screenshots/t2-360px.png`](./screenshots/t2-360px.png)
- [`screenshots/t2-390px.png`](./screenshots/t2-390px.png)
- [`screenshots/t2-768px.png`](./screenshots/t2-768px.png)
- [`screenshots/t2-1024px.png`](./screenshots/t2-1024px.png)
- [`screenshots/t2-1440px.png`](./screenshots/t2-1440px.png)
- [`screenshots/t2-color-palette.png`](./screenshots/t2-color-palette.png)
- [`screenshots/t2-contrast-check.png`](./screenshots/t2-contrast-check.png)
- [`screenshots/t2-interactive-planner.png`](./screenshots/t2-interactive-planner.png)

## Run locally

1. Open this project folder in VS Code.
2. Open `index.html` directly in a modern browser, or use VS Code’s Live Server extension if installed.
3. Use a localhost/HTTPS origin for clipboard access; browsers may restrict clipboard writes on a direct `file://` page.
4. Interact with the preview. Tasks are saved in that browser’s local storage and remain local to the current browser profile.

## Testing checklist

- [x] Check the layout at **360px, 390px, 768px, 1024px and 1440px** viewport widths using Chromium DevTools viewport emulation.
- [x] Confirm no horizontal overflow, right-edge overflow or overlapping content in the checked layout groups at those widths.
- [x] Toggle a seeded task and confirm the count, percentage and progress indicator update.
- [x] Add a task and confirm it persists after reload in browser local storage.
- [x] Capture the interactive planner with one of three default tasks complete (25%) and one added task.
- [ ] Use keyboard Tab/Shift+Tab, Enter and Space to reach and operate controls; confirm focus is visible.
- [ ] Check the screen-reader announcements for task changes and copy status.
- [x] Check the live contrast calculations and pass/fail results.
- [ ] Enable reduced motion in the operating system/browser and confirm transitions are minimized.
- [x] Clear site storage and reload to confirm the sample plan returns.

Responsive verification result: at each requested CSS viewport width, `document.documentElement.scrollWidth` matched its client width; no horizontal or right-edge overflow was detected, and the checked layout groups had no intersecting child content. The interactive capture shows the planner interaction state; test local-storage data was cleared afterward.

The contrast values and statuses are calculated by the page from the palette values; they are not manually supplied test results.

## Developer

**Rushikesh Ghodke**  
B.Tech CSE (Artificial Intelligence) with IBM ICE Certification  
IICT, JNEC, MGM University, Chhatrapati Sambhajinagar

Designed by Rushikesh Ghodke | Student @ IICT, JNEC, MGM University, Chh-Sambhajinagar.