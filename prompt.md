# ScoreLlama Prompts — DS 3891 Assignment 1

## Step 1 Scenario

Our team chose a standardized-test progress tracker. The app is called **ScoreLlama**. It is for students preparing for exams like the SAT, LSAT, and MCAT who want to log practice scores over time, see a dashboard of progress, identify weak sections, and export progress reports for tutors, parents, coaches, or themselves.

## Step 2 Big Prompt

```md
I want you to build me a standardized test score tracking website called ScoreLlama. Here's exactly what I want:

WHAT THIS APP IS FOR:
ScoreLlama helps students preparing for the SAT, LSAT, and MCAT track their practice scores over time. It should feel motivational and playful like Waterllama, but for test prep instead of hydration. The goal is to help a student understand whether they are improving, which sections need work, and how close they are to a target score.

WHAT YOU SHOULD BE ABLE TO DO IN THE APP:
- Choose an active exam: SAT, LSAT, or MCAT.
- Add a new score entry by filling out a simple form with:
  - Date
  - Exam type
  - Practice category, such as Full Practice Test, Timed Section, Blind Review, Tutoring, or Flashcards
  - Total score
  - Section score breakdowns for the selected exam
  - Study minutes
  - Confidence level
  - A short note about what happened
- See all score entries in a clean list.
- Filter score trends by exam type.
- Save all data in the browser so it persists between visits.
- Export score data as a file that can be opened in Excel or Google Sheets.

SUMMARY DASHBOARD:
At the top of the page, show:
- Progress toward the active target score
- Latest score
- Best score
- Improvement over time
- Study streak or recent practice momentum
- A trend chart showing score trajectory
- A short insight section that identifies strengths and weaknesses

DESIGN:
- Make it look modern, polished, and screenshot-ready.
- Use a soft, motivational visual style with a llama mascot.
- Make it work well on both phones and desktop screens.
- Use realistic demo data for SAT, LSAT, and MCAT.

IMPORTANT RULES BEFORE YOU START:
- Do not install anything on the overall computer system.
- Keep the implementation inside this project folder.
- Save all data in the browser.
- When completely done, start the app so we can test it in the browser.
```

## Step 3 Enhancement Prompt 1 — Simple Export

```md
BEFORE YOU START — VERSION TRACKING:
- Create a new branch called "feature-simple-export".
- Make all changes there.
- Save the work with a commit when done.

Add a simple dashboard button labeled "Export My Score Report". When clicked, it should download all score entries as a CSV file that can be opened in Excel or Google Sheets. Include date, exam, category, total score, section scores, study minutes, confidence, and notes. Keep it intentionally simple.
```

## Step 3 Enhancement Prompt 2 — Advanced Export

```md
BEFORE YOU START — VERSION TRACKING:
- Switch back to the original app.
- Create a new branch called "feature-advanced-export".
- Make all changes there.
- Save the work with a commit when done.

Build a power-user export modal. It should support CSV, JSON, and PDF. Include date range filters, exam filters, category filters, a preview table showing exactly which rows will export, a custom filename field, a summary with record count / average score / best score / improvement, a loading state while preparing the export, and a success state afterward.
```

## Step 3 Enhancement Prompt 3 — Cloud Sharing

```md
BEFORE YOU START — VERSION TRACKING:
- Switch back to the original app.
- Create a new branch called "feature-cloud-sharing".
- Make all changes there.
- Save the work with a commit when done.

Build a cloud and sharing center for ScoreLlama. Include simulated email reports, a Google Sheets sync flow, scheduled automatic exports, export history, a shareable progress link with QR-style visual, report templates for Student Summary / Parent-Coach Report / Tutor Deep Dive / College Application Progress Snapshot, and mock cloud destinations like Google Drive, OneDrive, and Dropbox with sync status indicators.
```
