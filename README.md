# ScoreLlama — DS 3891 Assignment 1

**Group members:** Bennett Vernon; Oliver Rubenstein (`oliver.d.rubenstein@vanderbilt.edu`); Delaney Doyle (`delaneydoyle06@gmail.com`)

ScoreLlama is a Waterllama-inspired standardized-test progress tracker for SAT, LSAT, and MCAT students. Students log practice tests, section drills, review sessions, and study minutes, then use the dashboard to understand trends, weak sections, target-score progress, and exportable score reports.

## Scenario

A standardized test prep tracker for students who want a motivational dashboard and shareable score reports for tutors, parents, coaches, or themselves.

## How to run

```bash
python3 -m http.server 5173
# open http://localhost:5173
```

No system-level dependencies are required. The app is static HTML/CSS/JavaScript and stores demo data in the browser.

## Features

- SAT / LSAT / MCAT score tracking
- Practice score form with date, exam, category, total score, section scores, confidence, notes, and study minutes
- Dashboard with target-score progress, score trend, streak, best score, and section insights
- Recent practice log
- Simple one-click CSV export
- Advanced export modal with CSV/JSON/PDF, filters, preview, custom filename, summary, loading state, and success state
- Cloud sharing center with email report, Google Sheets mock sync, scheduled exports, export history, share link/QR, templates, and cloud destinations

## Assignment Deliverables Included

- Scenario description
- Big prompt and three enhancement prompts
- Working app source
- Screenshots generated from the app
- Written report PDF
- Branch verification evidence
- Example exported score report CSV
