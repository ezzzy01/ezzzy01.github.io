# Idham Hakim, portfolio website

My personal portfolio, live at **https://ezzzy01.github.io**. It introduces who I am and what I build: AI that works
inside the systems a business already uses.

> This repository is the **website only**. The main project shown on it, Pylon AI (an AI assistant and dashboard for
> SAP Business One), is a separate project. The site links to its live demo, which runs on my own PC.

## How the site works

The home page opens on a drawing of my own PC. As a visitor scrolls, the glass comes off and light carries one question
from the sign-in check to the graphics card, where the AI model runs, then to SAP Business One and back with the answer.
The question and the five amounts are a recorded example on SAP's public demo company, so no AI runs on the page. Further
down, a light searches a field of numbers for the answer to a second recorded question.

Below it are the projects, each with its own page, then work and studies, skills and contact. Each project page opens on
its own drawing: the layers a question passes, a run of quotations, a cabinet of drawers, a PC coming together, a buffet
table, a phone and a month of salary.

Every page has a light mode, a dark mode and a larger text button. A first visit follows the visitor's device, and their
choice is kept in their own browser. The search button (or Ctrl K) finds projects, skills and contact details.

## How it's built

- Plain HTML, CSS and JavaScript. No framework, no library and no build step.
- The PC is drawn in code on one canvas, from boxes at their real sizes in millimetres. There is no 3D model or video.
- The first visit loads the home page (its style and script are inside it) and one small typeface, about 39 KB in all.
  Screenshots, project pages, the video and the PC build load only when they are needed.
- Phone and computer, keyboard, a still version for "reduce motion", and readable text without JavaScript.
- Hosted on GitHub Pages from the `main` branch.

```
index.html                 the home page, with its style and script
assets/site.css, site.js   shared by the project pages
assets/ease.js             light mode, dark mode and larger text (the home page has its own copy inside)
assets/menu.js             the search menu, loaded when it is first opened
assets/scene.js            the drawings at the top of the project pages and websites
projects/*.html            one page per project
pc/index.html              "Build my PC", the workbench
darnoc/, riing/            the projects' own websites, with demos that run in the browser
assets/show.css            the look of those two websites
gaji-survivor/             the Gaji Survivor game, in one file
retail/                    redirect from an old address
assets/img/                screenshots (SAP's public demo company or made-up data, not client data)
assets/fonts/              the typeface and its licence
assets/og.png              link-sharing picture
assets/Resume_Idham_Hakim.pdf
404.html, robots.txt, sitemap.xml
```

In `index.html`, the PC's parts are the list that starts at `const B=[]`, and the camera's path along the scroll is `KEY`.

Preview locally from this folder with `python3 -m http.server 8000`, then open http://localhost:8000.

## Credits

- Ysabeau Office typeface: SIL Open Font License 1.1, subset for this site. The licence is in `assets/fonts/`.
- [Lucide](https://lucide.dev) icons on the workbench page: ISC License.
- SAP and SAP Business One are trademarks of SAP SE. This is an independent project.

© 2026 Idham Hakim
