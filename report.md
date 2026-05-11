# ScoreLlama: Standardized Test Progress Tracker

**DS 3891 Assignment 1 — Build a Web App with a Single Prompt**  
**Group 3:** Bennett Vernon; Oliver Rubenstein (`oliver.d.rubenstein@vanderbilt.edu`); Delaney Doyle (`delaneydoyle06@gmail.com`)

## 1. Scenario

ScoreLlama is a standardized-test progress tracker for students preparing for the SAT, LSAT, or MCAT. Students can log practice scores over time, track section strengths and weaknesses, monitor study minutes and streaks, and export progress reports for tutors, coaches, parents, or themselves.

## 2. Step 2 Big Prompt

```md
Build a polished web app called ScoreLlama, inspired by habit-tracking apps like Waterllama, but for standardized test score improvement. The app should help students track SAT, LSAT, and MCAT practice scores, section breakdowns, study streaks, target goals, and progress over time.

The app should feel motivational and playful without looking childish: a llama mascot, soft study-focused colors, clean dashboard cards, score trend visualizations, and realistic demo data. It should work well on both phone and desktop screens.

Core app features:
- Let a student choose SAT, LSAT, or MCAT as their active exam.
- Let the student add a practice score entry with date, exam type, category, total score, section scores, study minutes, confidence level, and notes.
- Show recent score entries in a clean list.
- Let the user filter entries by exam and category.
- Let the user edit or delete existing entries.
- Show progress toward a target score.
- Show score improvement, study streak, best score, average study minutes, and section strengths/weaknesses.
- Store demo data in the browser so it persists during testing.

Design:
- Make it look modern, clean, and beautiful.
- Use a playful llama/student-prep visual style with soft gradients, rounded cards, and polished dashboard details.
- Make it responsive for desktop and phone.

Safety/rules:
- Keep the implementation self-contained in the project folder.
- Do not use system-level installs.
- Save data in the browser with localStorage.
- When finished, start the app so it can be tested in a browser.
```

## 3. Step 3 Enhancement Prompts

### Enhancement 1 — Simple Export

```md
Create a new Git branch called feature-simple-export. Add a dashboard button labeled Export My Score Report. When clicked, download all score entries as a CSV file that can be opened in Excel or Google Sheets. Include columns for date, exam, category, total score, section scores, study minutes, confidence, and notes. Keep it simple and commit the branch.
```

### Enhancement 2 — Advanced Export

```md
Create a new Git branch called feature-advanced-export. Add an Advanced Export modal with CSV, JSON, and PDF formats, date range filters, exam filters, category filters, a preview table, custom filename field, export summary, loading state, and success state. Test each format and commit the branch.
```

### Enhancement 3 — Cloud and Sharing

```md
Create a new Git branch called feature-cloud-sharing. Build a Cloud Export Center with simulated email report, Google Sheets sync, scheduled exports, export history, share-progress link/QR, report templates, and mock Google Drive, OneDrive, and Dropbox sync status cards. Make the UI feel real even though integrations are simulated. Test and commit the branch.
```

## 4. App Walkthrough

### Dashboard

The dashboard shows active exam, target score progress, best/latest score, improvement, streak, study time, trend chart, and section insights.

![Dashboard](screenshots/01-dashboard.png)

### Score Entry

Students can add practice score entries with exam, date, category, total score, section scores, study minutes, confidence, and notes.

![Track Scores](screenshots/02-track-scores.png)

### Enhancement 1 — Simple Export

A dashboard button exports all score entries as a spreadsheet-friendly CSV.

![Simple Export](screenshots/03-simple-export.png)

### Enhancement 2 — Advanced Export

The advanced modal supports CSV/JSON/PDF, filters, preview, filename, summary, loading, and success state.

![Advanced Export](screenshots/04-advanced-export-modal.png)

### Enhancement 3 — Cloud Export Center

The cloud center mocks email reports, Sheets sync, scheduled exports, history, share link/QR, templates, and cloud destinations.

![Cloud Export](screenshots/05-cloud-export-center.png)

### Mobile Layout

The app is responsive for phone screens.

![Mobile](screenshots/06-mobile-responsive.png)

## 5. Requirement Mapping

| Requirement | Status | Evidence |
| --- | --- | --- |
| Scenario chosen | Complete | Standardized-test progress tracker |
| Step 2 big prompt | Complete | `prompt.md`, section 2 |
| Step 3 enhancement prompts | Complete | `prompt.md`, section 3 |
| Add entries | Complete | Score entry form |
| View list/filter/edit/delete | Complete | Practice log and controls |
| Dashboard/summary | Complete | Score cards, trend, insights |
| Modern responsive design | Complete | Desktop/mobile screenshots |
| Data persistence | Complete | localStorage |
| Enhancement branches/features | Complete | Simple export, advanced export, cloud sharing |
| Screenshots | Complete | `screenshots/` |

## 6. Prototype Limitations

- Email, Google Sheets, scheduled exports, and cloud storage are simulated UI flows.
- CSV/JSON downloads are functional; PDF is generated as a browser-friendly report.
