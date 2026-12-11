// Start a section with three teaching screens and two review questions.
// Add or remove entries in either list to change that section’s length.
const variablesLesson = {
  recap: "You can store numbers and text, calculate and update a score, compare numbers, and use an if statement to decide when an action runs.",
  sections: [
    {
      title: "Variables",
      teaching: [
        {
          title: "Give a value a name",
          idea: "A variable is a name for a value. Think of a value as one piece of information, like the number of seats at a table.",
          example: "let seats = 4;\nconsole.log(seats);",
          walkthrough: "Line 1 uses let to create the name seats. The = gives it the value 4. Line 2 uses console.log to print the value between its parentheses. The semicolons mark the ends of the instructions.",
          output: "4"
        },
        {
          title: "Read the value by name",
          idea: "A value can also be text. Put quotes around text when you write it in code. A name without quotes tells JavaScript to look up its value.",
          example: 'let pet = "cat";\nconsole.log(pet);\nconsole.log("pet");',
          walkthrough: "Line 1 stores the text cat. Line 2 looks up pet and prints its value. Line 3 prints the text inside the quotes. Each call prints on a new line.",
          output: "cat\npet"
        },
        {
          title: "Change a value with let",
          idea: "JavaScript runs these lines from top to bottom. After creating a variable with let, you can give the same name a new value. Use its name again without repeating let.",
          example: "let laps = 2;\nconsole.log(laps);\nlaps = laps + 1;\nconsole.log(laps);",
          walkthrough: "Lines 1 and 2 store and print 2. Line 3 reads the old value, adds 1, then stores 3 under the same name. Line 4 reads that new value.",
          output: "2\n3"
        }
      ],
      questions: [
        {
          code: 'let fruit = "pear";\nconsole.log(fruit);',
          prompt: "What appears on the screen?",
          choices: ["fruit", "pear", "let"], answer: "pear",
          hint: "Look inside the parentheses. Without quotes, fruit refers to the value from line 1.",
          explanation: "The name fruit refers to the stored text pear. The quotes in the code are not part of the output."
        },
        {
          code: "let tickets = 3;\ntickets = 8;\nconsole.log(tickets);",
          prompt: "Predict the number printed on line 3.",
          answer: "8", hint: "Line 2 changes tickets. Read the number after its = sign.",
          explanation: "Line 2 replaces 3 with 8 before the program prints tickets."
        }
      ]
    }
  ],
  // Questions Only uses this standalone quiz in increasing order of difficulty.
  check: [
    {
      code: "let pages = 12;\nconsole.log(pages);", prompt: "What number is printed?",
      answer: "12", hint: "Read the value assigned to pages on the first line.",
      explanation: "pages holds 12 when console.log reads it."
    },
    {
      code: '___ unit = "cm";\nconsole.log(unit);',
      prompt: "Which keyword keeps unit from being reassigned?",
      choices: ["let", "const"], answer: "const", hint: "Both keywords create a name. Which one prevents giving it a new value?",
      explanation: "const keeps unit bound to the text cm, which the second line prints."
    },
    {
      code: "let points = 4;\npoints = points + 2;\nconsole.log(points);\npoints = points + 3;\nconsole.log(points);",
      prompt: "Which two numbers are printed, in order?",
      choices: ["4 then 6", "6 then 9", "6 then 7"], answer: "6 then 9",
      hint: "Line 2 changes points to 6. Line 4 starts with that 6 when adding 3.",
      explanation: "Line 3 prints 6. After line 4 adds 3 to the current value, line 5 prints 9."
    }
  ]
};

// Each language supplies its own runnable examples to the same Study screen.
const studySections = {
  JavaScript: variablesLesson.sections,
  "C": [{
    title: "Variables",
    teaching: [
      {
        title: "Give a value a name",
        idea: "A variable lets you keep a value under a name, like seats for the number of chairs at a table.",
        example: `#include <stdio.h>

int main(void) {
    int seats = 4;
    return 0;
}`,
        walkthrough: "The program starts inside the braces of main. int seats = 4; creates a whole-number variable named seats and gives it 4. return 0; ends the program successfully. Storing a value alone prints nothing.",
        output: "(no output)",
      },
      {
        title: "Read the stored value",
        idea: "Print the variable by name to see the number it holds.",
        example: String.raw`#include <stdio.h>

int main(void) {
    int seats = 4;
    printf("%d\n", seats);
    return 0;
}`,
        walkthrough: "The include line makes printf available. In printf, %d displays a whole number and \\n starts a new line. The argument after the comma, seats, supplies the number 4.",
        output: "4",
      },
      {
        title: "Change the value and print again",
        idea: "Instructions run from top to bottom. Assigning another number to the same name replaces its old value.",
        example: String.raw`#include <stdio.h>

int main(void) {
    int seats = 4;
    printf("%d\n", seats);
    seats = 7;
    printf("%d\n", seats);
    return 0;
}`,
        walkthrough: "The first print reads 4. Then seats = 7 changes the stored number. The second print reads 7, so the two numbers appear on separate lines.",
        output: "4\n7",
      },
    ],
    questions: [
      {
        code: String.raw`#include <stdio.h>

int main(void) {
    int books = 6;
    printf("%d\n", books);
    return 0;
}`,
        prompt: "What number does this program print?",
        choices: ["0", "6", "books"],
        answer: "6",
        hint: "Find the number assigned to books before the print instruction.",
        explanation: "books holds 6 when the program reads it, so the output is 6.",
      },
      {
        code: String.raw`#include <stdio.h>

int main(void) {
    int tickets = 8;
    tickets = 3;
    printf("%d\n", tickets);
    return 0;
}`,
        prompt: "What number appears after tickets changes?",
        answer: "3",
        hint: "Read the second assignment to tickets. It runs before the print instruction.",
        explanation: "The second assignment replaces 8 with 3. The print instruction reads that new value.",
      },
    ],
  }],
  "C++": [{
    title: "Variables",
    teaching: [
      {
        title: "Give a value a name",
        idea: "A variable lets you keep a value under a name, like seats for the number of chairs at a table.",
        example: `#include <iostream>

int main() {
    int seats = 4;
    return 0;
}`,
        walkthrough: "The program starts inside the braces of main. int seats = 4; names a whole-number variable and gives it 4. The semicolon ends the instruction. return 0; finishes the program successfully. Storing a value alone prints nothing.",
        output: "(no output)",
      },
      {
        title: "Read the stored value",
        idea: "Print the variable by name to see the number it holds.",
        example: String.raw`#include <iostream>

int main() {
    int seats = 4;
    std::cout << seats << "\n";
    return 0;
}`,
        walkthrough: "The include line makes std::cout available. The << operator sends the value of seats to the output, then \"\\n\" starts a new line.",
        output: "4",
      },
      {
        title: "Change the value and print again",
        idea: "Instructions run from top to bottom. Assigning another number to the same name replaces its old value.",
        example: String.raw`#include <iostream>

int main() {
    int seats = 4;
    std::cout << seats << "\n";
    seats = 7;
    std::cout << seats << "\n";
    return 0;
}`,
        walkthrough: "The first print reads 4. Then seats = 7 changes the stored number. The second print reads 7, so the two numbers appear on separate lines.",
        output: "4\n7",
      },
    ],
    questions: [
      {
        code: String.raw`#include <iostream>

int main() {
    int books = 6;
    std::cout << books << "\n";
    return 0;
}`,
        prompt: "What number does this program print?",
        choices: ["0", "6", "books"],
        answer: "6",
        hint: "Find the number assigned to books before the print instruction.",
        explanation: "books holds 6 when the program reads it, so the output is 6.",
      },
      {
        code: String.raw`#include <iostream>

int main() {
    int tickets = 8;
    tickets = 3;
    std::cout << tickets << "\n";
    return 0;
}`,
        prompt: "What number appears after tickets changes?",
        answer: "3",
        hint: "Read the second assignment to tickets. It runs before the print instruction.",
        explanation: "The second assignment replaces 8 with 3. The print instruction reads that new value.",
      },
    ],
  }],
  "Python": [{
    title: "Variables",
    teaching: [
      {
        title: "Give a value a name",
        idea: "A variable lets you keep a value under a name, like seats for the number of chairs at a table.",
        example: `seats = 4`,
        walkthrough: "seats is the name. The = assigns the number on its right to that name. Python keeps the value for later lines. Storing a value alone prints nothing.",
        output: "(no output)",
      },
      {
        title: "Read the stored value",
        idea: "Print the variable by name to see the number it holds.",
        example: `seats = 4
print(seats)`,
        walkthrough: "print displays the value inside its parentheses. Python looks up seats and finds 4, so the output is the number 4.",
        output: "4",
      },
      {
        title: "Change the value and print again",
        idea: "Instructions run from top to bottom. Assigning another number to the same name replaces its old value.",
        example: `seats = 4
print(seats)
seats = 7
print(seats)`,
        walkthrough: "The first print reads 4. Then seats = 7 changes the stored number. The second print reads 7, so the two numbers appear on separate lines.",
        output: "4\n7",
      },
    ],
    questions: [
      {
        code: `books = 6
print(books)`,
        prompt: "What number does this program print?",
        choices: ["0", "6", "books"],
        answer: "6",
        hint: "Find the number assigned to books before the print instruction.",
        explanation: "books holds 6 when the program reads it, so the output is 6.",
      },
      {
        code: `tickets = 8
tickets = 3
print(tickets)`,
        prompt: "What number appears after tickets changes?",
        answer: "3",
        hint: "Read the second assignment to tickets. It runs before the print instruction.",
        explanation: "The second assignment replaces 8 with 3. The print instruction reads that new value.",
      },
    ],
  }],
};

// Keep the exercises parallel across languages while showing real, runnable programs.
function beginnerSections(language) {
  const c = language === "C";
  const cpp = language === "C++";
  const python = language === "Python";
  const end = python ? "" : ";";
  const declaration = c || cpp ? "int " : python ? "" : "let ";
  const equal = language === "JavaScript" ? "===" : "==";
  const yes = c || cpp ? "1" : python ? "True" : "true";
  const no = c || cpp ? "0" : python ? "False" : "false";

  function program(...lines) {
    if (!c && !cpp) return lines.join("\n");
    const header = c ? "#include <stdio.h>\n\nint main(void)" : "#include <iostream>\n\nint main()";
    return header + " {\n" + lines.map(line => "    " + line).join("\n") + "\n    return 0;\n}";
  }

  function store(name, value) { return declaration + name + " = " + value + end; }
  function change(name, value) { return name + " = " + value + end; }
  function print(value) {
    if (c) {
      const format = value.startsWith('"') ? "%s" : "%d";
      return 'printf("' + format + '\\n", ' + value + ');';
    }
    if (cpp) return 'std::cout << (' + value + ') << "\\n";';
    return python ? "print(" + value + ")" : "console.log(" + value + ");";
  }

  function when(condition, action) {
    return python ? ["if " + condition + ":", "    " + action]
      : ["if (" + condition + ") {", "    " + action, "}"];
  }
  function teach(title, idea, example, walkthrough, output) {
    return { title, idea, example, walkthrough, output };
  }
  function ask(code, prompt, choices, answer, hint, explanation) {
    return { code, prompt, choices, answer, hint, explanation };
  }

  const textSyntax = c ? " In printf, %s displays text where %d displays a whole number." : "";
  const comparisonOutput = c ? "C gives 1 for true and 0 for false."
    : cpp ? "C++ produces a true or false value, called a bool. By default std::cout prints it as 1 or 0."
    : language + " prints " + yes + " for true and " + no + " for false.";
  const branchSyntax = python ? "The colon starts the controlled part. The spaces at the start of the next line put that action inside the if."
    : "The parentheses hold the test. The braces enclose the action that runs when the test is true.";

  return [
    {
      title: "Numbers and text",
      teaching: [
        teach("Write a number", "Digits without quotes can represent a number you can count with.", program(print("4")),
          "The print line displays the number 4." + (cpp ? " The parentheses around 4 group the value sent to std::cout." : ""), "4"),
        teach("Put text in quotes", "Double quotes mark text. Even digits can be text.", program(print('"04"')),
          "The print line displays both characters in 04, including the first zero. The quotes mark its boundaries." + textSyntax, "04"),
        teach("Print a name or its value", "Quotes let you print the spelling of a name.", program(store("score", 4), print('"score"'), print("score")),
          "The first print displays the quoted word score. The second looks up score and displays its number on the next line.", "score\n4")
      ],
      questions: [
        ask(program(print('"08"')), "What appears on screen?", ["8", "08", '"08"'], "08", "Count the characters between the quotes.", "The quoted text contains a zero followed by an eight, so both appear."),
        ask(program(store("items", 7), print('"items"'), print("items")), "After the word items, what appears on the second output line?", ["items", "7", "0"], "7", "Look for quotes around items in the final print instruction.", "The first print uses literal text. The last one reads the value 7 stored under that name.")
      ]
    },
    {
      title: "Simple math",
      teaching: [
        teach("Add two numbers", "The + sign adds two numbers.", program(print("3 + 2")), "The print line calculates 3 plus 2 and displays the sum.", "5"),
        teach("Take a number away", "The - sign subtracts the number on its right from the one on its left.", program(print("7 - 2")), "The print line takes 2 away from 7 and displays 5.", "5"),
        teach("Keep the result", "You can give the result of a calculation a name.", program(store("items", "5 + 3"), print("items")), "The assignment stores 8 in items. The print line reads that stored result.", "8")
      ],
      questions: [
        ask(program(print("6 + 3")), "What sum appears?", ["3", "9", "63"], "9", "Both values are numbers. Count three more than six.", "Adding 3 to 6 gives 9."),
        ask(program(store("items", "8 - 2"), print("items + 1")), "What number appears?", ["6", "7", "9"], "7", "First find what the assignment stores. Then add the 1 in the print line.", "items holds 6. The print line adds 1 and displays 7.")
      ]
    },
    {
      title: "Updating a value with math",
      teaching: [
        teach("Read the old value", "A calculation can read a variable without changing it.", program(store("score", 3), print("score + 1"), print("score")), "The first print calculates 4. The second still displays 3 because neither print assigns a value to score.", "4\n3"),
        teach("Store the new value", "In an assignment, calculate the right side first. Then store the result under the name on the left.", program(store("score", 3), change("score", "score + 1"), print("score")), "The update reads 3, calculates 4, and stores 4 back in score. The print line now displays 4.", "4"),
        teach("Update again", "Each update starts from the most recently stored value.", program(store("score", 3), change("score", "score + 1"), change("score", "score - 2"), print("score")), "The first update stores 4. The next takes 2 from that 4. The final line that prints score displays 2.", "2")
      ],
      questions: [
        ask(program(store("score", 5), change("score", "score + 2"), print("score")), "What is the updated score?", ["2", "5", "7"], "7", "Use 5 for score on the right side of the update.", "The update stores 5 plus 2, so the print line reads 7."),
        ask(program(store("items", 9), change("items", "items - 3"), change("items", "items + 2"), print("items")), "What prints after both updates?", ["6", "8", "11"], "8", "After subtracting 3, use that new total as the starting point for adding 2.", "The stored value changes from 9 to 6, then from 6 to 8.")
      ]
    },
    {
      title: "Comparing numbers",
      teaching: [
        teach("Greater than", "The > sign asks whether the left number is larger than the right number.", program(print("5 > 2")), "The print line checks whether 5 is larger than 2. It is. " + comparisonOutput, yes),
        teach("Less than", "The < sign asks whether the left number is smaller.", program(print("4 < 3")), "The print line tests 4 against 3. Four is larger, so this comparison is false and prints " + no + ".", no),
        teach("Equal to", "Use " + equal + " to test whether two numbers are equal. A single = assigns a value.", program(store("score", 4), print("score " + equal + " 4")), "The assignment stores 4. The print line compares that value with 4. They match, so it prints " + yes + ".", yes)
      ],
      questions: [
        ask(program(print("2 > 6")), "What does the comparison print?", [yes, no], no, "Start with the left number. Is 2 larger than 6?", "Two is smaller than six, so the comparison is false and prints " + no + "."),
        ask(program(store("items", 3), change("items", "items + 2"), print("items " + equal + " 5")), "What does the equality test print?", [yes, no], yes, "Update items before comparing it with 5.", "The update stores 5. Comparing 5 with 5 is true, so the print line displays " + yes + ".")
      ]
    },
    {
      title: "A first if statement",
      teaching: [
        teach("Choose when to print", "An if statement checks a condition. When it is true, the action inside runs.", program(...when("5 > 2", print('"Ready"'))), branchSyntax + " Five is larger than two, so the print inside displays Ready.", "Ready"),
        teach("Skip an action", "When the condition is false, the program skips the action inside the if.", program(...when("2 > 5", print('"Ready"'))), "Two is smaller than five. The only print line is inside the if, so nothing appears.", "(no output)"),
        teach("Check the current score", "An if condition can read a stored number.", program(store("score", 4), ...when("score " + equal + " 4", print('"Goal"'))), "The test reads 4 from score. The numbers match, so the print line inside the if displays Goal.", "Goal")
      ],
      questions: [
        ask(program(store("items", 2), ...when("items < 4", print('"Low"'))), "What appears on screen?", ["Low", "(no output)"], "Low", "Replace items with 2 in the test. Is 2 less than 4?", "The condition is true, so the print inside runs and displays Low."),
        ask(program(store("score", 5), change("score", "score - 2"), ...when("score > 3", print('"Win"'))), "What appears after the score changes?", ["Win", "(no output)"], "(no output)", "Calculate the updated score. Does greater than include an equal value?", "The score becomes 3. Three is equal to 3, so the greater-than test is false and the print is skipped.")
      ]
    }
  ];
}

for (const language of Object.keys(studySections)) {
  studySections[language].push(...beginnerSections(language));
}
