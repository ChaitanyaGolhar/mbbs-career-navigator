# MBBS Career Navigator V1

A functional vanilla HTML/CSS/JavaScript MVP based on `assessment-spec-v1.md`.

## Run

Because the app uses ES modules, serve it through a local HTTP server.

### Option 1 — Python

```bash
python -m http.server 5500
```

Then open:

http://localhost:5500

### Option 2 — VS Code

Use the Live Server extension and open `index.html`.

## Architecture

- `index.html` — app shell
- `styles.css` — functional UI styles
- `js/questions.js` — question bank + adaptive branches
- `js/state.js` — nested answer state helpers
- `js/assessment.js` — assessment state machine
- `js/branching.js` — adaptive branch selection
- `js/profile.js` — derived profile + contradictions + candidate pathways
- `js/prompt-generator.js` — personalized ChatGPT prompt
- `js/clipboard.js` — clipboard utility
- `js/app.js` — rendering and interaction orchestration

## Deliberate V1 constraints

No framework, backend, database, authentication, AI API, or persistence.

The current objective is to validate the assessment → profile → prompt loop with real MBBS students before adding infrastructure.
