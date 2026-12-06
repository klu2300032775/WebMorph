# WebMorph — Adaptive Workspace

A responsive React dashboard that rearranges its interface based on the user's intent. It uses local JavaScript keyword/rule matching; no AI API key or backend is required.

## Run locally

1. Install [Node.js 18+](https://nodejs.org/).
2. Open this folder in VS Code.
3. Open the integrated terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for submission

```bash
npm run build
```

The production build is created in `dist/`.

## Demo prompts

- `Show me sales performance this month` → Analytics workspace
- `Help me manage my tasks and deadlines` → Productivity workspace
- `I want to explore customer activity` → Customers workspace
- `Show me the overview` → Overview workspace

## Core features

- Rule-based intent detection with a visible confidence score and explanation.
- Adaptive dashboard layouts: widgets reorder and change based on detected intent.
- Task-specific navigation and working interactions (search, task completion, date range, notifications, theme toggle).
- Responsive layout for desktop, tablet, and mobile.
- Recharts visualizations with local sample data.

## Suggested demo flow

1. Start on Overview.
2. Enter a sales/analytics prompt and press Enter.
3. Show the detected intent and transformed dashboard.
4. Switch to Productivity and complete a task.
5. Resize the browser to show responsive behavior.

## Project structure

```text
WebMorph/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    └── index.css
```

All data is demo data stored in the frontend. No sign-in or external service is required.
