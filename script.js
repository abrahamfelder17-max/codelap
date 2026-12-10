// Each language has its own ordered list. The answer matches one choice exactly.
const lessons = {
  C: [
    { prompt: "Which type stores a whole number in C?", choices: ["float", "int", "double"], answer: "int", explanation: "An int stores a whole number without a fractional part." },
    { prompt: "What is the value of 7 / 2 in C when both numbers are integers?", choices: ["3", "3.5", "4"], answer: "3", explanation: "Integer division drops the fractional part of 3.5." },
  ],
  "C++": [
    { prompt: "Which stream writes text to the console in C++?", choices: ["std::cin", "std::cout", "std::string"], answer: "std::cout", explanation: "std::cout is the standard output stream." },
    { prompt: "Which line prints the number 5 in C++?", choices: ["std::cin >> 5;", "std::cout << 5;", "std::cout >> 5;"], answer: "std::cout << 5;", explanation: "The << operator sends 5 to the output stream." },
  ],
  Python: [
    { prompt: "Which Python function displays a message?", choices: ["print", "input", "len"], answer: "print", explanation: "print displays its argument as output." },
    { prompt: 'What does print("Hi" * 2) display?', choices: ["Hi2", "Hi Hi", "HiHi"], answer: "HiHi", explanation: "Multiplying a string by 2 repeats it twice." },
  ],
  JavaScript: [
    { prompt: "Which keyword declares a variable you can reassign?", choices: ["const", "let", "return"], answer: "let", explanation: "let declares a variable whose value can change." },
    { prompt: "After let score = 2; score += 3; what is score?", choices: ["2", "5", "23"], answer: "5", explanation: "Adding 3 to the starting score of 2 gives 5." },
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
  explanation.textContent = "";
  check.hidden = false;
  next.hidden = true;
  heading.focus();
}

function startLesson(name, index) {
  language = name;
  questionIndex = index;
  picker.hidden = true;
  exercise.hidden = false;
  showQuestion();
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
  if (settings.remember) {
    // Save the next unanswered question as soon as the learner answers correctly.
    const index = questionIndex + 1;
    if (index < lessons[language].length) savedProgress[language] = index;
    else delete savedProgress[language];
    writeProgress();
    updatePicker();
  }
  updateExplanation();
  next.focus();
  if (settings.advance) {
    cancelAdvance.hidden = false;
    advanceTimer = setTimeout(moveForward, 10000);
  }
});

function moveForward() {
  stopTimer();
  questionIndex += 1;
  // Reaching the array length means the learner has finished the last question.
  if (questionIndex === lessons[language].length) {
    form.hidden = true;
    heading.textContent = language + " lesson complete!";
    heading.focus();
    return;
  }
  showQuestion();
}
next.addEventListener("click", moveForward);

document.querySelector("#back").addEventListener("click", () => {
  stopTimer();
  exercise.hidden = true;
  picker.hidden = false;
  for (const button of languageButtons) {
    if (button.textContent.trim() === language) button.focus();
  }
});

const progressLabel = document.querySelector("#question-progress");
const settingsDialog = document.querySelector("#settings");
const settingsButton = document.querySelector("#open-settings");
const explanation = document.querySelector("#explanation");
const cancelAdvance = document.querySelector("#cancel-advance");
const statusMessage = document.querySelector("#settings-status");
const languageButtons = [...picker.querySelectorAll("li button")];
const defaults = {
  theme: "system", glass: true, size: "standard", motion: "system",
  preferred: "", progress: true, explanations: true, advance: false, remember: true,
};
const settings = { ...defaults };
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const resumeButtons = new Map();
let advanceTimer;

function stopTimer() {
  clearTimeout(advanceTimer);
  cancelAdvance.hidden = true;
}
cancelAdvance.addEventListener("click", () => {
  stopTimer();
  next.focus();
});

function updateExplanation() {
  explanation.textContent = settings.explanations && !exercise.hidden && !form.hidden && group.disabled
    ? lessons[language][questionIndex].explanation || ""
    : "";
}

// Storage can be unavailable for local files. The live settings still work in memory.
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Keep this visit's changes. */ }
}

const progressKey = "codelap.practice";
let savedProgress = {};
try {
  const stored = JSON.parse(read(progressKey));
  for (const name of Object.keys(lessons)) {
    const index = stored?.[name];
    if (Number.isInteger(index) && index > 0 && index < lessons[name].length) {
      savedProgress[name] = index;
    }
  }
} catch { /* Ignore unreadable progress. */ }

function writeProgress() {
  write(progressKey, JSON.stringify(savedProgress));
}

for (const button of languageButtons) {
  const name = button.textContent.trim();
  button.addEventListener("click", () => startLesson(name, 0));
  const resume = document.createElement("button");
  resume.type = "button";
  resume.textContent = "Continue learning";
  resume.setAttribute("aria-label", "Continue learning " + name);
  resume.addEventListener("click", () => startLesson(name, savedProgress[name]));
  button.after(resume);
  resumeButtons.set(name, resume);
}

function updatePicker() {
  for (const button of languageButtons) {
    const name = button.textContent.trim();
    button.parentElement.classList.toggle("preferred", name === settings.preferred);
    resumeButtons.get(name).hidden = !settings.remember || savedProgress[name] === undefined;
  }
}

function applyTheme() {
  const dark = settings.theme === "dark" || (settings.theme === "system" && systemDark.matches);
  document.documentElement.classList.toggle("dark", dark);
}
systemDark.addEventListener("change", applyTheme);

function applySettings() {
  applyTheme();
  document.documentElement.classList.toggle("large-text", settings.size === "large");
  document.body.classList.toggle("reduce-motion", settings.motion === "reduce");
  document.body.classList.toggle("solid-cards", !settings.glass);
  progressLabel.hidden = !settings.progress;
  updateExplanation();
  updatePicker();
}

// Use the same keys for defaults, form controls, and the previously saved switches.
function syncControls() {
  for (const key of Object.keys(defaults)) {
    const control = document.getElementById(key);
    if (control.type === "checkbox") control.checked = settings[key];
    else control.value = settings[key];
  }
}

for (const key of Object.keys(defaults)) {
  const control = document.getElementById(key);
  const storageKey = "codelap.settings." + key;
  const stored = read(storageKey);
  if (control.type === "checkbox") {
    if (stored === "true" || stored === "false") settings[key] = stored === "true";
  } else if ([...control.options].some(option => option.value === stored)) {
    settings[key] = stored;
  }
  control.addEventListener("change", () => {
    settings[key] = control.type === "checkbox" ? control.checked : control.value;
    write(storageKey, String(settings[key]));
    statusMessage.textContent = "";
    applySettings();
  });
}
syncControls();
applySettings();
const landing = document.querySelector("#landing");
const homeButton = document.querySelector("#home");
const signIn = document.querySelector("#sign-in");
const accounts = document.querySelector("#accounts");

// Both preview entrances use the same picker and keep its saved checkpoints.
function openPicker() {
  landing.hidden = true;
  picker.hidden = false;
  signIn.hidden = true;
  homeButton.hidden = false;
  const preferredButton = languageButtons.find(button => button.textContent.trim() === settings.preferred);
  (preferredButton || picker.querySelector("h1")).focus();
}

document.querySelector("#try-exercises").addEventListener("click", openPicker);
signIn.addEventListener("click", () => accounts.showModal());
document.querySelector("#close-account").addEventListener("click", () => accounts.close());
document.querySelector("#account-preview").addEventListener("click", event => {
  event.preventDefault();
  accounts.close();
  openPicker();
});

homeButton.addEventListener("click", () => {
  // Leaving a lesson also cancels any pending automatic question change.
  stopTimer();
  picker.hidden = true;
  exercise.hidden = true;
  landing.hidden = false;
  homeButton.hidden = true;
  signIn.hidden = false;
  landing.querySelector("h1").focus();
});

document.querySelector("#reset-progress").addEventListener("click", () => {
  if (!window.confirm("Clear saved practice progress for all four languages?")) return;
  savedProgress = {};
  writeProgress();
  updatePicker();
  statusMessage.textContent = "Practice progress cleared.";
});

document.querySelector("#restore").addEventListener("click", () => {
  Object.assign(settings, defaults);
  for (const [key, value] of Object.entries(defaults)) write("codelap.settings." + key, String(value));
  syncControls();
  applySettings();
  statusMessage.textContent = "Default settings restored.";
});

// Stop any pending advance before opening the dialog so the lesson stays in place.
settingsButton.addEventListener("click", () => {
  stopTimer();
  statusMessage.textContent = "";
  settingsDialog.showModal();
});
document.querySelector("#close-settings").addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("close", () => settingsButton.focus());
