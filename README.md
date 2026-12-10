# CodeLap

CodeLap is a site for beginners to practice C, C++, Python, or JavaScript through short exercises that get harder as they go.

## Try a lesson

Choose a language to answer two multiple-choice questions, one at a time. The JavaScript lesson covers declaring a variable with `let` and updating its value with `+=`.

Select **Check answer** to get feedback. You can retry a wrong answer or move on after a correct one. Finish both questions to see the completion message, or select **Choose another language** at any time. Each lesson starts from the beginning when you pick it.

## Open it locally

Open the CodeLap folder and double-click `index.html` to view the page in your browser. On a Mac, you can also run `open index.html` from Terminal in that folder.

## Main files

- [index.html](index.html) contains the language picker, its descriptions, and the shared exercise form.
- [style.css](style.css) gives the cards their glass appearance and arranges them in one column on phones and two on wider screens.
- [script.js](script.js) stores the questions, checks answers, and shows the next question. To add a question, copy an entry in the language’s list under `lessons`, then edit its `prompt`, `choices`, and `answer`. The answer must match one choice exactly.
