// Start a section with three teaching screens and two review questions.
// Add or remove entries in either list to change that section’s length.
const variablesLesson = {
  recap: "You can store a value by name, print it, and trace what happens when it changes.",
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
