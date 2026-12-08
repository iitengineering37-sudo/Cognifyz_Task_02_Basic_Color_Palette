# StudyFlow — Design Explanation

## Project intent

StudyFlow is a student planner concept created for Cognifyz Technologies’ UI/UX Design Internship, Level 1 — Task 2: Basic Color Palette. The goal is to make a student’s next study action easy to recognize without adding visual noise. This is a front-end prototype; it does not connect to a server or account.

## Palette selection and psychology

The interface uses exactly three core design colors. Their roles are consistent across the project page and planner:

| Color | Value | Use and visual significance |
|---|---|---|
| Primary Blue | `#2563EB` / RGB `37, 99, 235` | Used for primary actions, focus indicators, links, progress and small accents. Blue is commonly associated with trust, competence and focus; here it adds energy to key interactions without coloring every surface. |
| Dark Navy | `#0F172A` / RGB `15, 23, 42` | Used for body text, headings and the progress-card surface. Its depth gives the interface stability and creates strong hierarchy. It supplies readable text contrast on the light canvas. |
| Soft White | `#F8FAFC` / RGB `248, 250, 252` | Used for the main canvas and card surfaces. The near-white tone creates breathing room and keeps attention on the tasks rather than on decoration. |

Opacity variations of blue, navy and soft white provide subtle borders, tints and supporting surfaces. They are not additional palette colors. Where muted text uses opacity, its contrast is checked in its composited foreground/background context; the light-canvas navy text tint is kept at 62% opacity or higher.

## Contrast and accessibility

Contrast is calculated in the browser in `script.js` using the WCAG relative-luminance formula and `(Llighter + 0.05) / (Ldarker + 0.05)`. The results below are calculated from the exact solid hex values:

| Foreground | Background | Contrast | Normal text (AA, 4.5:1) | Large text (AA, 3:1) |
|---|---|---:|---|---|
| Dark Navy `#0F172A` | Soft White `#F8FAFC` | 17.06:1 | Pass | Pass |
| Primary Blue `#2563EB` | Soft White `#F8FAFC` | 4.94:1 | Pass | Pass |
| Soft White `#F8FAFC` | Primary Blue `#2563EB` | 4.94:1 | Pass | Pass |
| Soft White `#F8FAFC` | Dark Navy `#0F172A` | 17.06:1 | Pass | Pass |
| Primary Blue `#2563EB` | Dark Navy `#0F172A` | 3.45:1 | Fail | Pass |

The interface therefore uses blue on navy only for larger decorative emphasis, not normal-size text. Contrast badges identify a result against the AA **normal text** threshold; the calculation is done on load rather than copied as a fixed visual claim. Actual text, focus indicators, transparency and surrounding context should still be checked in the rendered interface. WCAG AA’s 3:1 large-text threshold means at least 18pt regular or 14pt bold text.

The interface also uses a few opacity-based text tints. Composited on Soft White, Dark Navy at 62% opacity is 4.95:1; Soft White at 66% opacity on Dark Navy is 7.93:1. Both meet the normal-text AA threshold. The live comparison list shows solid palette pairings; these tint calculations are documented separately because opacity depends on the underlying surface.

Accessibility choices include semantic page landmarks and heading order, an explicit label for the add-task input, native checkboxes, keyboard-operable buttons and links, a skip link, visible focus rings, progress-bar value text, live announcements for planner changes, accessible color-copy controls and a `prefers-reduced-motion` rule.

## Typography

The design uses a system sans-serif stack instead of downloading a font, keeping the page fast and self-contained. Large display type uses tight tracking and a short line length. Body copy is around 16px on the presentation and 11–12px in the compact preview’s supporting labels; task titles remain distinct from their detail line. Small uppercase labels are used for metadata, not for extended reading.

## Spacing and components

An 8px spacing rhythm informs gaps, padding and alignment. The layout combines open editorial sections with contained planner cards. Rounded corners distinguish interactive groups without introducing another color. Task completion is communicated through a native checkbox, a line-through and a recalculated percentage, not color alone.

## Visual hierarchy

1. The project headline introduces the purpose.
2. The live planner preview demonstrates the main student workflow.
3. The palette cards explain each color’s role and provide copyable HEX values.
4. Contrast results provide measurable accessibility evidence.
5. Typography and design-principle sections explain the system behind the UI.

Within the planner, greeting and date set context; the dark progress card summarizes the day; task titles and checkboxes lead the action; timings and navigation remain secondary.

## Responsive decisions

The page uses fluid widths, `minmax()` grid tracks, flexible type sizes and breakpoints that collapse multi-column sections into a single reading column. At 360–390px, project information and app preview stack vertically, and the task preview remains constrained to the available width. At tablet and desktop widths, presentation details sit beside the planner preview. The planner remains a phone-shaped preview instead of stretching its controls across a desktop screen.

The supplied breakpoints are starting points, not proof of viewport testing. Verify 360px, 390px, 768px, 1024px and 1440px in the browser and adjust only if observed overflow or overlap requires it.

## Interaction and persistence

The sample tasks are loaded from local storage when available. Checkboxes update the daily completion count and progress percentage; adding a task appends it to the plan and stores the updated list. Storage read/write failures are surfaced in the planner instead of being silently treated as successful. The copy buttons use the browser clipboard API and announce success or failure to assistive technology; clipboard permission may require localhost or HTTPS.