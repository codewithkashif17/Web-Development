# My Study Desk

A lightweight academic dashboard for a BS Software Engineering fifth-semester student at Kohat University of Science & Technology. It brings course references, lab progress, assignments, study tasks, notes, projects, and a personal timetable together on one responsive page.

## Technology

- HTML5, CSS3, and vanilla JavaScript
- Bootstrap 5.3 and Bootstrap Icons
- Browser LocalStorage for assignments, tasks, lab progress, timetable entries, and theme preference

There is no build step, backend, package manager, or framework. Bootstrap and Bootstrap Icons load from jsDelivr, so an internet connection is needed for those assets and external study references.

## Project structure

```text
index.html
README.md
assets/
  css/
    styles.css
  images/
    profile-photo.png
    responsive-design.jpg
    team-collaboration.jpg
    web-deployment.jpg
  js/
    app.js
web/
  projects/
    simple-html-css-portfolio/  # separate Git repository, preserved independently
```

## Run locally

Open the project folder in VS Code and preview `index.html` with the Live Server extension. The dashboard works as a static website; use the same local origin each time to keep its LocalStorage data available. Data is stored only in the current browser and is not synced or backed up.

## Using the dashboard

- Add, edit, submit, and delete assignments in **Assignments**.
- Add study tasks with a subject, date, and priority; mark them complete or remove them.
- Track the three listed labs and add your weekly classes to **Timetable**.
- Search course cards and study notes, and switch between light and dark themes.
- Course codes are shown where provided (CS371 and CS352). Confirm the remaining codes with your course materials.
- No assignment deadlines or class times are prefilled. Add the official dates and schedule for your section.
- Study-note topics are starter review prompts. Use the linked references and add your own lecture-specific notes as needed.
- Projects without a supplied repository or live URL are clearly marked as not added or not deployed.
- The existing portfolio is a separate nested Git repository at `web/projects/simple-html-css-portfolio/`. It is preserved independently and excluded from the dashboard repository.

## GitHub

From the project root, review the files before pushing:

```bash
git add -A
git status
git commit -m "Update BSSE study dashboard"
git push origin main
```

## Deploy to Vercel

1. Push the project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Use the **Other** framework preset. This is a static HTML project and needs no build command.
4. Keep `index.html` at the project root; use `.` as the output directory if Vercel asks for one.
5. Deploy, open the live URL, and check navigation, forms, LocalStorage, and responsive layouts on desktop and mobile.

LocalStorage is browser- and domain-specific: data entered on localhost will not automatically appear on the deployed Vercel domain.
