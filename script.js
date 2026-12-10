// Each language has its own ordered list. The answer matches one choice exactly.
const lessons = {
  C: [
    { prompt: "Which type stores a whole number in C?", choices: ["float", "int", "double"], answer: "int" },
    { prompt: "What is the value of 7 / 2 in C when both numbers are integers?", choices: ["3", "3.5", "4"], answer: "3" },
  ],
  "C++": [
    { prompt: "Which stream writes text to the console in C++?", choices: ["std::cin", "std::cout", "std::string"], answer: "std::cout" },
    { prompt: "Which line prints the number 5 in C++?", choices: ["std::cin >> 5;", "std::cout << 5;", "std::cout >> 5;"], answer: "std::cout << 5;" },
  ],
  Python: [
    { prompt: "Which Python function displays a message?", choices: ["print", "input", "len"], answer: "print" },
    { prompt: 'What does print("Hi" * 2) display?', choices: ["Hi2", "Hi Hi", "HiHi"], answer: "HiHi" },
  ],
  JavaScript: [
    { prompt: "Which keyword declares a variable you can reassign?", choices: ["const", "let", "return"], answer: "let" },
    { prompt: "After let score = 2; score += 3; what is score?", choices: ["2", "5", "23"], answer: "5" },
  ],
};

const picker = document.querySelector("#picker");
const exercise = document.querySelector("#exercise");
const heading = document.querySelector("#lesson-heading");
const form = document.querySelector("#question-form");
const group = form.querySelector("fieldset");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const check = document.querySelector("#check");
const next = document.querySelector("#next");

let language;
// Arrays start at zero, so index 0 means the first question.
let questionIndex = 0;

function showQuestion() {
  const questions = lessons[language];
  const question = questions[questionIndex];
  heading.textContent = language;
  progressLabel.textContent = "Question " + (questionIndex + 1) + " of " + questions.length;
  form.querySelector("legend").textContent = question.prompt;

  // Replace the old radio buttons so each question starts with an empty selection.
  choices.replaceChildren();
  for (const choice of question.choices) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = choice;
    radio.required = true;
    label.append(radio, " " + choice);
    choices.append(label);
  }

  group.disabled = false;
  form.hidden = false;
  feedback.textContent = "";
  check.hidden = false;
  next.hidden = true;
  heading.focus();
}

for (const button of picker.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    language = button.textContent.trim();
    questionIndex = 0;
    picker.hidden = true;
    exercise.hidden = false;
    showQuestion();
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = new FormData(form).get("answer");
  if (answer !== lessons[language][questionIndex].answer) {
    feedback.textContent = "Try again";
    return;
  }

  feedback.textContent = "Correct!";
  group.disabled = true;
  check.hidden = true;
  next.hidden = false;
  next.focus();
});

next.addEventListener("click", () => {
  questionIndex += 1;
  // Reaching the array length means the learner has finished the last question.
  if (questionIndex === lessons[language].length) {
    form.hidden = true;
    heading.textContent = language + " lesson complete!";
    heading.focus();
    return;
  }
  showQuestion();
});

document.querySelector("#back").addEventListener("click", () => {
  exercise.hidden = true;
  picker.hidden = false;
  for (const button of picker.querySelectorAll("button")) {
    if (button.textContent.trim() === language) button.focus();
  }
});

const progressLabel = document.querySelector("#question-progress");
const settingsDialog = document.querySelector("#settings");
const settingsButton = document.querySelector("#open-settings");
const glassSwitch = document.querySelector("#glass");
const progressSwitch = document.querySelector("#progress");

// Change only the card style and label so the current answer stays selected.
function applySettings() {
  document.body.classList.toggle("solid-cards", !glassSwitch.checked);
  progressLabel.hidden = !progressSwitch.checked;
}

for (const control of [glassSwitch, progressSwitch]) {
  const key = "codelap.settings." + control.id;
  try {
    control.checked = localStorage.getItem(key) !== "false";
  } catch {
    // Keep the default when the browser blocks local storage.
  }

  control.addEventListener("change", () => {
    applySettings();
    try {
      localStorage.setItem(key, String(control.checked));
    } catch {
      // The switch still works for the current visit.
    }
  });
}
applySettings();

// A modal dialog keeps keyboard focus inside and handles Escape automatically.
settingsButton.addEventListener("click", () => settingsDialog.showModal());
document.querySelector("#close-settings").addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("close", () => settingsButton.focus());
