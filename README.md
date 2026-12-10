# CodeLap

CodeLap is a site for beginners to practice C, C++, Python, or JavaScript through short exercises that get harder as they go.

## Try a lesson

Select **Try the exercises** and choose a language. **Questions Only** starts its standalone quiz. **Study** opens a guided course. JavaScript Variables has four worked examples, each followed by a new problem, a hint for retries, and an answer explanation. Guided courses for C, C++, and Python are coming soon.

Use **Back to Language Home** to switch paths. With progress saving enabled, you can resume a quiz or guided lesson from its language home.

## Open it locally

Open the CodeLap folder and double-click `index.html` to view the page in your browser. On a Mac, you can also run `open index.html` from Terminal in that folder.

## Main files

- [index.html](index.html) contains the language picker, its descriptions, and the shared exercise form.
- [style.css](style.css) gives the cards their glass appearance and arranges them in one column on phones and two on wider screens.
- [script.js](script.js) runs the shared question screen, feedback, Settings, and saved progress. It also holds the short C, C++, and Python question lists.
- [variables.js](variables.js) holds the JavaScript lesson content. Edit `study` for the worked examples and activities, `check` for the standalone quiz questions, and `recap` for the completion message.
