// Each study step pairs a worked example with a different problem to try.
const variablesLesson = {
  recap: "You can name a value, read it in a print statement, follow changes line by line, and choose const when a name should keep its value.",
  study: [
    {
      title: "Give a value a name",
      idea: "A variable is a name for a value. Think of a value as one piece of information, like the number of seats at a table.",
      example: "let seats = 4;\nconsole.log(seats);",
      walkthrough: "Line 1 uses let to create the name seats. The = gives it the value 4. Line 2 uses console.log to print the value between its parentheses. The semicolons mark the ends of the instructions.",
      output: "4",
      code: "let seats = ___;\nconsole.log(seats);",
      prompt: "Fill the blank with a number so the program prints 6.",
      answer: "6", hint: "The number after = is the value that seats will hold.",
      explanation: "Giving seats the value 6 means that printing seats displays 6."
    },
    {
      title: "Read the value by name",
      idea: "A value can also be text. Put quotes around text when you write it in code. A name without quotes tells JavaScript to look up its value.",
      example: 'let pet = "cat";\nconsole.log(pet);\nconsole.log("pet");',
      walkthrough: "Line 1 stores the text cat. Line 2 looks up pet and prints its value. Line 3 prints the text inside the quotes. Each call prints on a new line.",
      output: "cat\npet",
      code: 'let fruit = "pear";\nconsole.log(fruit);',
      prompt: "What appears on the screen?",
      choices: ["fruit", "pear", "let"], answer: "pear",
      hint: "Look inside the parentheses. Without quotes, fruit refers to the value from line 1.",
      explanation: "The name fruit refers to the stored text pear. The quotes in the code are not part of the output."
    },
    {
      title: "Change a value with let",
      idea: "JavaScript runs these lines from top to bottom. After creating a variable with let, you can give the same name a new value. Use its name again without repeating let.",
      example: "let laps = 2;\nconsole.log(laps);\nlaps = laps + 1;\nconsole.log(laps);",
      walkthrough: "Lines 1 and 2 store and print 2. Line 3 reads the old value, adds 1, then stores 3 under the same name. Line 4 reads that new value.",
      output: "2\n3",
      code: "let tickets = 3;\ntickets = 8;\nconsole.log(tickets);",
      prompt: "Predict the number printed on line 3.",
      answer: "8", hint: "Line 2 changes tickets. Read the number after its = sign.",
      explanation: "Line 2 replaces 3 with 8 before the program prints tickets."
    },
    {
      title: "Keep a value with const",
      idea: "Use const to create a name when you want it to keep the same value. JavaScript prevents you from assigning another value to that name.",
      example: "const sides = 3;\nconsole.log(sides);",
      walkthrough: "Line 1 names the number of sides on a triangle. It stays 3. Line 2 reads sides just as it would read a name created with let.",
      output: "3",
      prompt: "Which line stores the number of hours in a day and prevents reassignment?",
      choices: ["let hours = 24;", "const hours = 24;", "const hours = 12;"],
      answer: "const hours = 24;", hint: "Look for both the fixed number 24 and the keyword that prevents reassignment.",
      explanation: "const hours = 24; gives hours the intended value and keeps that name from being reassigned."
    }
  ],
  // Both paths use these same fresh examples, in increasing order of difficulty.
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
