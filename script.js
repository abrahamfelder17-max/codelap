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
  JavaScript: variablesLesson.check,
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

// Each section contributes all its teaching screens first, then its review questions.
// A single position in this list also lets Continue study resume either phase.
function studyScreens(sections) {
  return sections.flatMap(section => [
    ...section.teaching.map((step, index) => ({ ...step, section, index, teaching: true })),
    ...section.questions.map((question, index) => ({ ...question, section, index })),
  ]);
}
const courses = {};
for (const [name, sections] of Object.entries(studySections)) {
  courses[name] = studyScreens(sections);
}
let language;
let studying = false;
let questions = [];

const sidebar = document.querySelector("#study-sidebar");
const sectionLinks = document.querySelector("#section-links");
const toggleSections = document.querySelector("#toggle-sections");

function expandSections(open) {
  toggleSections.setAttribute("aria-expanded", String(open));
  toggleSections.textContent = open ? "Hide sections" : "Show sections";
}
toggleSections.addEventListener("click", () => expandSections(toggleSections.getAttribute("aria-expanded") === "false"));

// Course order lets two positions describe progress: the furthest opened screen
// and the next unfinished screen. Reviewing never moves either position backward.
function recordStudy(opened, nextScreen) {
  const state = studyProgress[language] ||= { opened: 0, next: 0 };
  state.opened = Math.max(state.opened, opened);
  state.next = Math.max(state.next, nextScreen);
  if (settings.remember) {
    savedProgress[language + ".study"] = state.next;
    savedProgress[language + ".opened"] = state.opened;
    writeProgress();
  }
  renderSidebar();
}

function renderSidebar() {
  if (!studying || sidebar.hidden) return;
  const state = studyProgress[language];
  let completed = 0;
  sectionLinks.replaceChildren();
  for (const [index, section] of studySections[language].entries()) {
    const start = questions.findIndex(screen => screen.section === section);
    const end = start + section.teaching.length + section.questions.length;
    const done = state.next >= end;
    const current = questions[questionIndex]?.section === section;
    if (done) completed++;
    const button = document.createElement("button");
    button.type = "button";
    const marker = document.createElement("span");
    marker.className = "section-marker";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = done ? "✓" : String(index + 1);
    const label = document.createElement("span");
    label.textContent = section.title;
    button.disabled = start > state.next;
    if (current) button.setAttribute("aria-current", "step");
    const status = document.createElement("small");
    status.textContent = done ? "Completed" : state.opened >= start ? "In progress" : "Not started";
    if (current) status.append(" · Current");
    label.append(status);
    button.append(marker, label);
    button.addEventListener("click", () => {
      stopTimer();
      expandSections(false);
      questionIndex = done ? start : Math.max(start, state.next);
      showQuestion();
    });
    sectionLinks.append(button);
  }
  const meter = document.querySelector("#section-meter");
  meter.max = studySections[language].length;
  meter.value = completed;
  const active = questions[questionIndex]?.section;
  document.querySelector("#mobile-section").textContent = active ? "Current · " + active.title : "Course complete";
  document.querySelector("#section-count").textContent = completed + " of " + meter.max + " sections completed";
}

// Arrays start at zero, so index 0 means the first question.
let questionIndex = 0;

const topic = document.querySelector("#topic");
const workedExample = document.querySelector("#worked-example");
const review = document.querySelector("#review");
const recap = document.querySelector("#recap");
const problemCode = document.querySelector("#problem-code");

// Use plain text for code and output so examples display exactly as written.
function renderExample(container, step) {
  const parts = [
    ["h2", step.title], ["p", step.idea], ["pre", step.example],
    ["p", step.walkthrough], ["strong", "Output"], ["pre", step.output],
  ];
  for (const [tag, text] of parts) {
    const element = document.createElement(tag);
    element.textContent = text;
    container.append(element);
  }
}

const reviewChoice = document.querySelector("#review-choice");
function showReview() {
  const previous = document.querySelector("#review-examples");
  previous.replaceChildren();
  renderExample(previous, questions[questionIndex].section.teaching[reviewChoice.value]);
}
reviewChoice.addEventListener("change", showReview);

function showTopic(name) {
  stopTimer();
  language = name;
  picker.hidden = true;
  exercise.hidden = true;
  topic.hidden = false;
  const tile = languageButtons.find(button => button.dataset.language === name);
  topic.querySelector("h1").replaceChildren(tile.querySelector(".badge").cloneNode(true), " " + name);
  document.querySelector("#topic-description").textContent = tile.nextElementSibling.textContent;
  updatePicker();
  topic.querySelector("h1").focus();
}

document.querySelector("#study").addEventListener("click", () => startLesson(true));
document.querySelector("#practice").addEventListener("click", () => startLesson(false));
document.querySelector("#resume-quiz").addEventListener("click", () => startLesson(false, savedProgress[language]));
document.querySelector("#resume-study").addEventListener("click", () => startLesson(true, studyProgress[language].next));
document.querySelector("#topic-back").addEventListener("click", () => {
  topic.hidden = true;
  picker.hidden = false;
  languageButtons.find(button => button.dataset.language === language).focus();
});

function showQuestion() {
  const question = questions[questionIndex];
  const section = question.section;
  if (studying) recordStudy(questionIndex, questionIndex);
  heading.textContent = studying ? section.title + " · Study" : language + " · Questions Only";
  const position = studying ? question.index : questionIndex;
  const count = studying ? (question.teaching ? section.teaching.length : section.questions.length) : questions.length;
  progressLabel.textContent = (question.teaching ? "Step " : "Question ") + (position + 1) + " of " + count;
  recap.textContent = "";
  form.hidden = false;
  workedExample.hidden = !question.teaching;
  workedExample.replaceChildren();
  group.hidden = Boolean(question.teaching);
  group.disabled = false;
  choices.replaceChildren();
  feedback.textContent = "";
  explanation.textContent = "";
  check.hidden = Boolean(question.teaching);
  next.hidden = !question.teaching;

  // Only offer examples already seen in this section.
  review.open = false;
  const previous = studying ? section.teaching.slice(0, question.teaching ? position : undefined) : [];
  review.hidden = !previous.length;
  if (previous.length) {
    reviewChoice.replaceChildren();
    previous.forEach((step, index) => reviewChoice.add(new Option(step.title, index)));
    reviewChoice.selectedIndex = previous.length - 1;
    showReview();
  }

  heading.focus();
  if (question.teaching) {
    renderExample(workedExample, question);
    next.textContent = position + 1 === count && section.questions.length ? "Start quiz" : "Next";
    return;
  }
  next.textContent = questionIndex + 1 === questions.length ? "Finish" :
    position + 1 === count ? "Next section" : "Next question";
  problemCode.hidden = !question.code;
  problemCode.textContent = question.code || "";
  form.querySelector("legend").textContent = question.prompt;

  // Replace the old radio buttons so each question starts with an empty selection.
  if (!question.choices) {
    const label = document.createElement("label");
    label.textContent = "Your answer ";
    const input = document.createElement("input");
    input.type = "text";
    input.name = "answer";
    input.required = true;
    input.autocomplete = "off";
    label.append(input);
    choices.append(label);
  }
  for (const choice of question.choices || []) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = choice;
    radio.required = true;
    label.append(radio, " " + choice);
    choices.append(label);
  }

}

function startLesson(isStudy, index = 0) {
  topic.hidden = true;
  studying = isStudy;
  sidebar.hidden = !studying;
  exercise.classList.toggle("study-layout", studying);
  expandSections(false);
  questions = studying ? courses[language] || [] : lessons[language];
  questionIndex = index;
  picker.hidden = true;
  exercise.hidden = false;
  if (!questions.length) {
    heading.textContent = language + " · Study";
    recap.textContent = "Coming soon";
    form.hidden = true;
    review.hidden = true;
    heading.focus();
    return;
  }
  showQuestion();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (questions[questionIndex]?.teaching || group.disabled) return;
  const answer = new FormData(form).get("answer");
  const question = questions[questionIndex];
  if (answer?.trim() !== question.answer) {
    feedback.textContent = question.hint ? "Try again. " + question.hint : "Try again";
    return;
  }

  feedback.textContent = "Correct!";
  group.disabled = true;
  check.hidden = true;
  next.hidden = false;
  saveNextScreen();
  updateExplanation();
  next.focus();
  if (settings.advance) {
    cancelAdvance.hidden = false;
    advanceTimer = setTimeout(moveForward, 10000);
  }
});

function saveNextScreen() {
  if (studying) {
    recordStudy(questionIndex, questionIndex + 1);
    updatePicker();
    return;
  }
  if (settings.remember) {
    // Save the next unanswered question as soon as the learner answers correctly.
    const index = questionIndex + 1;
    if (index < questions.length) savedProgress[language] = index;
    else delete savedProgress[language];
    writeProgress();
    updatePicker();
  }
}

function moveForward() {
  if (questions[questionIndex].teaching) saveNextScreen();
  stopTimer();
  questionIndex += 1;
  // Reaching the array length means the learner has finished the last question.
  if (questionIndex === questions.length) {
    form.hidden = true;
    review.hidden = true;
    renderSidebar();
    heading.textContent = studying ? language + " beginner course complete!" : language + " quiz complete!";
    recap.textContent = studying ? variablesLesson.recap : "";
    heading.focus();
    return;
  }
  showQuestion();
}
next.addEventListener("click", moveForward);

document.querySelector("#back").addEventListener("click", () => showTopic(language));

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
    ? questions[questionIndex].explanation || ""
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
let studyProgress = {};
try {
  const stored = JSON.parse(read(progressKey));
  // Split checkpoints from the former combined Variables lesson at its quiz boundary.
  if (Number.isInteger(stored?.variablesIndex)) {
    const offset = stored.variablesIndex - 4;
    if (offset < 0) stored["JavaScript.study"] = stored.variablesIndex;
    else stored.JavaScript = offset;
  }
  for (const [name, quiz] of Object.entries(lessons)) {
    const index = stored?.[name];
    if (Number.isInteger(index) && index >= 0 && index < quiz.length) savedProgress[name] = index;
    const key = name + ".study";
    const next = stored?.[key];
    if (Number.isInteger(next) && next >= 0 && next <= courses[name].length) {
      // Older checkpoints only recorded the next screen. Treat it as already opened.
      const last = Math.min(next, courses[name].length - 1);
      const previous = stored[name + ".opened"];
      const opened = Number.isInteger(previous) && previous >= 0 && previous <= last ? previous : last;
      studyProgress[name] = { next, opened };
      savedProgress[key] = next;
      savedProgress[name + ".opened"] = opened;
    }
  }
} catch { /* Ignore unreadable progress. */ }

function writeProgress() {
  write(progressKey, JSON.stringify(savedProgress));
}

for (const button of languageButtons) {
  button.addEventListener("click", () => showTopic(button.dataset.language));
}

// Landing shortcuts reuse the picker's icons and normal language-home navigation.
for (const tile of languageButtons) {
  const shortcut = tile.cloneNode(true);
  shortcut.addEventListener("click", () => {
    openPicker();
    showTopic(tile.dataset.language);
  });
  document.querySelector(".language-strip").append(shortcut);
}

function updatePicker() {
  for (const button of languageButtons) {
    button.parentElement.classList.toggle("preferred", button.dataset.language === settings.preferred);
  }
  document.querySelector("#resume-quiz").hidden = !settings.remember || savedProgress[language] === undefined;
  document.querySelector("#resume-study").hidden = !settings.remember || !studyProgress[language] || studyProgress[language].next >= courses[language].length;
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
const signUp = document.querySelector("#sign-up");
const accounts = document.querySelector("#accounts");

// Both preview entrances use the same picker and keep its saved checkpoints.
function openPicker() {
  landing.hidden = true;
  picker.hidden = false;
  signIn.hidden = true;
  signUp.hidden = true;
  homeButton.hidden = false;
  const preferredButton = languageButtons.find(button => button.dataset.language === settings.preferred);
  (preferredButton || picker.querySelector("h1")).focus();
}

document.querySelector("#try-exercises").addEventListener("click", openPicker);
// Both account actions share the guest preview link and native dialog navigation.
function showAccountNotice(button, title) {
  button.focus();
  document.querySelector("#account-title").textContent = title;
  accounts.showModal();
}
signIn.addEventListener("click", () => showAccountNotice(signIn, "Accounts are coming soon"));
signUp.addEventListener("click", () => showAccountNotice(signUp, "Sign-up is coming soon"));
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
  topic.hidden = true;
  landing.hidden = false;
  homeButton.hidden = true;
  signIn.hidden = false;
  signUp.hidden = false;
  landing.querySelector("h1").focus();
});

document.querySelector("#reset-progress").addEventListener("click", () => {
  if (!window.confirm("Clear saved practice progress for all four languages?")) return;
  savedProgress = {};
  studyProgress = {};
  writeProgress();
  if (studying && !exercise.hidden) {
    questionIndex = 0;
    showQuestion();
  }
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
