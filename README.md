# CyberQuest: Cyber Awareness Quiz

A responsive, browser-based cyber awareness quiz built with HTML, CSS and vanilla JavaScript.

## Features
- 3 levels with 5 questions each (15 total).
- Increasing difficulty: Digital Foundations, Threat Detection, Advanced Security.
- 30-second countdown for every question.
- Automatic timeout handling.
- Immediate answer feedback and explanations.
- Final score, percentage and per-level breakdown.
- Restart support and responsive layout.

## Run in Visual Studio Code
1. Extract the ZIP file.
2. Open the `cyber-awareness-quiz` folder in VS Code.
3. Open `index.html`.
4. Start it with the **Live Server** extension (right-click `index.html` → **Open with Live Server**), or open `index.html` directly in a browser.

No backend or package installation is required. The quiz runs entirely in the browser.

## Customize questions
Edit the `questions` array in `script.js`. Each question uses:
- `level`: 1, 2, or 3
- `topic`: label shown in the quiz
- `q`: question text
- `a`: four answer choices
- `correct`: zero-based index of the correct answer
- `why`: explanation shown after answering

Keep exactly five questions per level if you want the level totals to remain out of five.
