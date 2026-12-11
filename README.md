# CodeLap

CodeLap is a site for beginners to practice C, C++, Python, or JavaScript through short exercises that get harder as they go.

## Try a lesson

Select **Try the exercises** and choose a language. **Questions Only** starts its standalone quiz. **Study** opens a guided course. Each language starts with Variables, then covers numbers and text, simple math, updating a value with math, comparing numbers, and a first if statement. Each section has three teaching screens followed by two review questions, each with a hint for retries and an answer explanation.

Use **Back to Language Home** to switch paths. With progress saving enabled, you can resume a quiz or guided lesson from its language home.

## Open it locally

Open the CodeLap folder and double-click `index.html` to view the page in your browser. On a Mac, you can also run `open index.html` from Terminal in that folder.

## Main files

- [index.html](index.html) contains the language picker, its descriptions, and the shared exercise form.
- [style.css](style.css) gives the cards their glass appearance and arranges them in one column on phones and two on wider screens.
- [script.js](script.js) runs the shared question screen, feedback, Settings, and saved progress. It also holds the short C, C++, and Python question lists.
- [variables.js](variables.js) holds the Study content. Sections 2–6 are defined in `beginnerSections(language)`, which uses each language’s syntax for the same progression. Add guided sections to the language’s list in `studySections` (JavaScript uses `variablesLesson.sections`). Each section has a `teaching` list and a `questions` list. Their lengths determine the screen counts. Edit `variablesLesson.check` for the standalone JavaScript quiz and `recap` for the completion message.
