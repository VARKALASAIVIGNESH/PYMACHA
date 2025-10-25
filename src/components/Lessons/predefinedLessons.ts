// src/components/lessons/predefinedLessons.ts

export interface MCQ {
  question: { tenglish: string; english: string };
  options: { tenglish: string; english: string }[];
  answer: string; // answer is the same for both
}

export interface Lesson {
  id: string;
  title: { tenglish: string; english: string };
  description: { tenglish: string; english: string };
  xp: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  icon: string;
  completed: boolean;
  locked: boolean;
  content: { tenglish: string; english: string };
  examples: { code: string; note: { tenglish: string; english: string } }[];
  quiz: MCQ[];
}

// Define the lessons for each duration separately to avoid 'this' reference errors
const lessons3: Lesson[] = [
  {
    id: '1',
    title: {
      tenglish: 'Python Introduction - Python ante enti?',
      english: 'Python Introduction - What is Python?',
    },
    description: {
      tenglish: 'Syntax ni artham cheskodaniki basic intro.',
      english: 'A basic introduction to understand the syntax.',
    },
    xp: 50,
    difficulty: 'Beginner',
    icon: '🐍',
    completed: false,
    locked: false,
    content: {
      tenglish: `Python oka simple and powerful language. Idi chala areas lo use chestaru:

🔹 Web development  
🔹 Data Science  
🔹 AI & Automation  

Syntax is clean and readable, so chala mandi beginners Python ni prefer chestaru.`,
      english: `Python is a simple and powerful language. It is used in many areas:

🔹 Web development  
🔹 Data Science  
🔹 AI & Automation  

Syntax is clean and readable, so many beginners prefer Python.`,
    },
    examples: [
      {
        code: `print("Hello PyMacha!")`,
        note: {
          tenglish: 'Basic print statement.',
          english: 'Basic print statement.',
        },
      },
      {
        code: `a = 5\nb = 3\nprint(a + b)` ,
        note: {
          tenglish: 'Addition with variables.',
          english: 'Addition with variables.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'Python yela vuntundi?',
          english: 'How is Python?',
        },
        options: [
          { tenglish: 'Complex', english: 'Complex' },
          { tenglish: 'Readable and simple', english: 'Readable and simple' },
          { tenglish: 'Only for pros', english: 'Only for pros' },
          { tenglish: 'Boring', english: 'Boring' },
        ],
        answer: 'Readable and simple',
      },
      {
        question: {
          tenglish: 'Python ni ekkada use chestaru?',
          english: 'Where is Python used?',
        },
        options: [
          { tenglish: 'Web development', english: 'Web development' },
          { tenglish: 'Data Science', english: 'Data Science' },
          { tenglish: 'AI & Automation', english: 'AI & Automation' },
          { tenglish: 'All of the above', english: 'All of the above' },
        ],
        answer: 'All of the above',
      },
    ],
  },
  {
    id: '2',
    title: {
      tenglish: 'Variables & Data Types - Values ni store cheyyadam',
      english: 'Variables & Data Types - Storing Values',
    },
    description: {
      tenglish: 'Integers, strings, floats, booleans etc.',
      english: 'Integers, strings, floats, booleans etc.',
    },
    xp: 70,
    difficulty: 'Beginner',
    icon: '📦',
    completed: false,
    locked: false,
    content: {
      tenglish: `Variables ante memory lo oka value ki name ichadam.

🔸 Types:  
- int → numbers like 10  
- float → 3.14  
- str → "hello"  
- bool → True / False`,
      english: `Variables store a value in memory with a name.

🔸 Types:  
- int → numbers like 10  
- float → 3.14  
- str → "hello"  
- bool → True / False`,
    },
    examples: [
      {
        code: `name = "Macha"\nage = 20`,
        note: {
          tenglish: 'String & integer.',
          english: 'String & integer.',
        },
      },
      {
        code: `is_active = True\npi = 3.14`,
        note: {
          tenglish: 'Boolean & float.',
          english: 'Boolean & float.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'pi = 3.14 lo pi type enti?',
          english: 'What is the type of pi = 3.14?',
        },
        options: [
          { tenglish: 'int', english: 'int' },
          { tenglish: 'str', english: 'str' },
          { tenglish: 'float', english: 'float' },
          { tenglish: 'bool', english: 'bool' },
        ],
        answer: 'float',
      },
    ],
  },
  {
    id: '3',
    title: {
      tenglish: 'Conditions - If else logic',
      english: 'Conditions - If else logic',
    },
    description: {
      tenglish: 'Decision making using if, else.',
      english: 'Decision making using if, else.',
    },
    xp: 80,
    difficulty: 'Beginner',
    icon: '🔀',
    completed: false,
    locked: false,
    content: {
      tenglish: `If-else valla condition check chesi output decide cheyyachu.

🔹 Example:

\`\`\`python
age = 18
if age >= 18:
    print("You can vote!")
else:
    print("Wait cheyali")
\`\`\`
`,
      english: `If-else valla condition check chesi output decide cheyyachu.

🔹 Example:

\`\`\`python
age = 18
if age >= 18:
    print("You can vote!")
else:
    print("Wait cheyali")
\`\`\`
`,
    },
    examples: [
      {
        code: `num = 5\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
        note: {
          tenglish: 'Odd number check.',
          english: 'Odd number check.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'num = 5; num % 2 == 0 result enti?',
          english: 'What is the result of num = 5; num % 2 == 0?',
        },
        options: [
          { tenglish: 'True', english: 'True' },
          { tenglish: 'False', english: 'False' },
          { tenglish: 'Error', english: 'Error' },
          { tenglish: 'None', english: 'None' },
        ],
        answer: 'False',
      },
    ],
  },
];

const lessons5: Lesson[] = [
  ...lessons3,
  {
    id: '4',
    title: {
      tenglish: 'Loops - Repeat cheyadam',
      english: 'Loops - Repeat cheyadam',
    },
    description: {
      tenglish: 'for, while loops explanation',
      english: 'for, while loops explanation',
    },
    xp: 100,
    difficulty: 'Beginner',
    icon: '🔁',
    completed: false,
    locked: false,
    content: {
      tenglish: `Loops help to repeat code.

🔹 for loop  
🔹 while loop

\`\`\`python
for i in range(3):
    print("Hi", i)
\`\`\`
`,
      english: `Loops help to repeat code.

🔹 for loop  
🔹 while loop

\`\`\`python
for i in range(3):
    print("Hi", i)
\`\`\`
`,
    },
    examples: [
      {
        code: `i = 0\nwhile i < 3:\n    print(i)\n    i += 1`,
        note: {
          tenglish: 'While loop example.',
          english: 'While loop example.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'range(3) lo values enti?',
          english: 'What are the values of range(3)?',
        },
        options: [
          { tenglish: '0,1,2', english: '0,1,2' },
          { tenglish: '1,2,3', english: '1,2,3' },
          { tenglish: '0,1,2,3', english: '0,1,2,3' },
          { tenglish: 'None', english: 'None' },
        ],
        answer: '0,1,2',
      },
    ],
  },
  {
    id: '5',
    title: {
      tenglish: 'Functions - Code ni reuse cheyyadam',
      english: 'Functions - Code ni reuse cheyyadam',
    },
    description: {
      tenglish: 'def keyword use cheyyadam.',
      english: 'def keyword use cheyyadam.',
    },
    xp: 120,
    difficulty: 'Intermediate',
    icon: '🛠️',
    completed: false,
    locked: false,
    content: {
      tenglish: `Function ante repeatable code block. def keyword use cheyyali.

\`\`\`python
def greet(name):
    print("Hi", name)
\`\`\`
`,
      english: `Function ante repeatable code block. def keyword use cheyyali.

\`\`\`python
def greet(name):
    print("Hi", name)
\`\`\`
`,
    },
    examples: [
      {
        code: `def add(a, b):\n    return a + b\nprint(add(2, 3))`,
        note: {
          tenglish: 'Add function.',
          english: 'Add function.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'Function define cheyadaniki keyword enti?',
          english: 'What is the keyword to define a function?',
        },
        options: [
          { tenglish: 'function', english: 'function' },
          { tenglish: 'define', english: 'define' },
          { tenglish: 'def', english: 'def' },
          { tenglish: 'func', english: 'func' },
        ],
        answer: 'def',
      },
    ],
  },
];

const lessons10: Lesson[] = [
  ...lessons5,
  {
    id: '6',
    title: {
      tenglish: 'Lists & Tuples - Collection store cheyyadam',
      english: 'Lists & Tuples - Collection store cheyyadam',
    },
    description: {
      tenglish: 'Multiple values in one variable.',
      english: 'Multiple values in one variable.',
    },
    xp: 100,
    difficulty: 'Intermediate',
    icon: '📚',
    completed: false,
    locked: false,
    content: {
      tenglish: `Lists = [1, 2, 3] (changeable)  
Tuples = (1, 2, 3) (unchangeable)`,
      english: `Lists = [1, 2, 3] (changeable)  
Tuples = (1, 2, 3) (unchangeable)`,
    },
    examples: [
      {
        code: `fruits = ["apple", "banana"]\nprint(fruits[1])`,
        note: {
          tenglish: 'Accessing list item.',
          english: 'Accessing list item.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'Tuple change cheyacha?',
          english: 'Can tuples be changed?',
        },
        options: [
          { tenglish: 'Yes', english: 'Yes' },
          { tenglish: 'No', english: 'No' },
          { tenglish: 'Sometimes', english: 'Sometimes' },
          { tenglish: 'Depends', english: 'Depends' },
        ],
        answer: 'No',
      },
    ],
  },
  {
    id: '7',
    title: {
      tenglish: 'Dictionaries - Key-Value pair',
      english: 'Dictionaries - Key-Value pair',
    },
    description: {
      tenglish: 'Data ni key tho access cheyyadam.',
      english: 'Data ni key tho access cheyyadam.',
    },
    xp: 100,
    difficulty: 'Intermediate',
    icon: '🔑',
    completed: false,
    locked: false,
    content: {
      tenglish: `Example:

\`\`\`python
student = {"name": "Ram", "age": 21}
print(student["name"])
\`\`\`
`,
      english: `Example:

\`\`\`python
student = {"name": "Ram", "age": 21}
print(student["name"])
\`\`\`
`,
    },
    examples: [
      {
        code: `person = {"city": "Hyd", "age": 30}\nprint(person["city"])`,
        note: {
          tenglish: 'Dictionary example.',
          english: 'Dictionary example.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'Dictionaries use chestaru for?',
          english: 'What are dictionaries used for?',
        },
        options: [
          { tenglish: 'Only numbers', english: 'Only numbers' },
          { tenglish: 'Lists', english: 'Lists' },
          { tenglish: 'Key-Value storage', english: 'Key-Value storage' },
          { tenglish: 'None', english: 'None' },
        ],
        answer: 'Key-Value storage',
      },
    ],
  },
  {
    id: '8',
    title: {
      tenglish: 'OOP Basics - Class, Object enti?',
      english: 'OOP Basics - Class, Object enti?',
    },
    description: {
      tenglish: 'Object-oriented programming intro.',
      english: 'Object-oriented programming intro.',
    },
    xp: 150,
    difficulty: 'Advanced',
    icon: '📌',
    completed: false,
    locked: false,
    content: {
      tenglish: `Class = blueprint  
Object = real instance

\`\`\`python
class Car:
    def __init__(self, brand):
        self.brand = brand

my_car = Car("Toyota")
\`\`\`
`,
      english: `Class = blueprint  
Object = real instance

\`\`\`python
class Car:
    def __init__(self, brand):
        self.brand = brand

my_car = Car("Toyota")
\`\`\`
`,
    },
    examples: [
      {
        code: `class Student:\n  def __init__(self, name):\n    self.name = name`,
        note: {
          tenglish: 'Class with constructor.',
          english: 'Class with constructor.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'Object ni create cheyyadaniki keyword enti?',
          english: 'What is the keyword to create an object?',
        },
        options: [
          { tenglish: 'object', english: 'object' },
          { tenglish: 'class', english: 'class' },
          { tenglish: 'self', english: 'self' },
          { tenglish: 'new', english: 'new' },
        ],
        answer: 'class',
      },
    ],
  },
  {
    id: '9',
    title: {
      tenglish: 'Importing Modules - Code reuse cheyyadam',
      english: 'Importing Modules - Code reuse cheyyadam',
    },
    description: {
      tenglish: 'Libraries ni use cheyyadam.',
      english: 'Libraries ni use cheyyadam.',
    },
    xp: 80,
    difficulty: 'Intermediate',
    icon: '📥',
    completed: false,
    locked: false,
    content: {
      tenglish: `Modules ante external code files.

\`\`\`python
import math
print(math.sqrt(16))
\`\`\`
`,
      english: `Modules ante external code files.

\`\`\`python
import math
print(math.sqrt(16))
\`\`\`
`,
    },
    examples: [
      {
        code: `import random\nprint(random.randint(1, 10))`,
        note: {
          tenglish: 'Random number.',
          english: 'Random number.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'math module lo sqrt(25) result enti?',
          english: 'What is the result of math.sqrt(25)?',
        },
        options: [
          { tenglish: '5', english: '5' },
          { tenglish: '25', english: '25' },
          { tenglish: 'Error', english: 'Error' },
          { tenglish: 'None', english: 'None' },
        ],
        answer: '5',
      },
    ],
  },
  {
    id: '10',
    title: {
      tenglish: 'Mini Project - Calculator build cheddam',
      english: 'Mini Project - Calculator build cheddam',
    },
    description: {
      tenglish: 'Functions use chesi simple calculator.',
      english: 'Functions use chesi simple calculator.',
    },
    xp: 200,
    difficulty: 'Advanced',
    icon: '🧮',
    completed: false,
    locked: false,
    content: {
      tenglish: `Mini calculator lo user input thisi operations perform cheyyadam.

\`\`\`python
def add(a, b):
    return a + b

print(add(2, 3))
\`\`\`
`,
      english: `Mini calculator lo user input thisi operations perform cheyyadam.

\`\`\`python
def add(a, b):
    return a + b

print(add(2, 3))
\`\`\`
`,
    },
    examples: [
      {
        code: `def multiply(a, b):\n    return a * b\nprint(multiply(4, 5))`,
        note: {
          tenglish: 'Multiplication example.',
          english: 'Multiplication example.',
        },
      },
    ],
    quiz: [
      {
        question: {
          tenglish: 'Calculator lo input thisadam ela?',
          english: 'How do you get input for the calculator?',
        },
        options: [
          { tenglish: 'input()', english: 'input()' },
          { tenglish: 'print()', english: 'print()' },
          { tenglish: 'math()', english: 'math()' },
          { tenglish: 'int()', english: 'int()' },
        ],
        answer: 'input()',
      },
    ],
  },
];

export const lessonData: Record<number, Lesson[]> = {
  3: lessons3,
  5: lessons5,
  10: lessons10,
};
  