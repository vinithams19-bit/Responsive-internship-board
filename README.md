# InternshipHub — Responsive Internship Board

A beginner-friendly internship listing interface built with **HTML, CSS and vanilla JavaScript** (no framework). All internship records are fictional sample data supplied for this task.

## Features

- Semantic page structure with header, navigation, main, sections, cards and footer.
- Reusable internship data and card rendering from JavaScript.
- Live keyword search across title, domain, mode, location and skills.
- Domain and work-mode filters, clear-filter action and helpful empty state.
- Loading, error/retry UI states.
- Accessible labels, visible keyboard focus, skip link, live result announcements, dialog-based details and application form.
- Keyboard shortcut `/` focuses the search field; `Escape` closes dialogs.
- Responsive layout for mobile, tablet and desktop, including 360px screens.
- Client-side application form validation. It is a demo only and does not transmit or store personal information.

## Project structure

```text
Responsive_Internship_Board/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── data/
│   └── internships.json
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Open `index.html` in a browser. For a local server, use the VS Code Live Server extension or run `python -m http.server 5500` in the project folder and visit `http://localhost:5500`.
4. Try searching for `JavaScript`, selecting a domain, changing work mode, opening a card's Details dialog, and testing the demo application form.

No npm install or build step is needed.

## Accessibility checks

- [x] Semantic HTML landmarks and a skip link.
- [x] Every search/filter/application field has a visible label.
- [x] All controls are native buttons, links, inputs or selects.
- [x] Keyboard focus is visible; dialogs close with Escape.
- [x] Search result count and form feedback use live regions.
- [x] Reduced-motion preference is respected.
- [ ] Manual screen-reader test — complete before final submission.
- [ ] Run Lighthouse accessibility audit and add the measured score here.

## Responsive test evidence

Check these viewport widths in browser DevTools:

| Viewport | Expected result | Tested |
|---|---|---|
| 360px mobile | One card per row; no horizontal scrolling | [ ] |
| 768px tablet | Two cards per row; filters wrap | [ ] |
| 1280px desktop | Three cards per row; full filter row | [ ] |

Add screenshots of the three widths to a `screenshots/` folder before submitting.

## Test checklist

- [ ] Search by internship title.
- [ ] Search by a skill (for example, `SQL`).
- [ ] Filter by each domain.
- [ ] Filter by Remote, Hybrid and On-site.
- [ ] Combine search and filters.
- [ ] Clear filters from the filter bar and empty state.
- [ ] Confirm no-results message appears for a nonsense search.
- [ ] Open and close Details using mouse and keyboard.
- [ ] Submit the application form with invalid and valid values.
- [ ] Verify the page at 360px, 768px and desktop width.

## Data and privacy

`data/internships.json` contains fictional records. The demo application form validates fields in the browser only. It does not send data to a server or save applicant details.

## Deployment

This is a static site. It can be deployed with GitHub Pages:

1. Push the project files to a public GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish and copy the public URL into this README.

**Live preview:**  https://vinithams19-bit.github.io/Responsive-internship-board/

## Two-minute walkthrough

1. Introduce the project and explain that it uses vanilla HTML, CSS and JavaScript.
2. Show the search box and demonstrate a skill search.
3. Combine a domain filter and work-mode filter.
4. Show the empty state and clear-filter action.
5. Open a role's details and demonstrate the keyboard-accessible dialog.
6. Show application validation and explain that this is a front-end demo with fictional data.
7. Resize the browser to mobile width and show the responsive card layout.
