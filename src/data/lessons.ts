import type { Lesson } from './types';

export const lessons: Lesson[] = [
  {
    course: 'python-programming',
    slug: 'variables-and-types',
    title: 'Variables and Types',
    summary: 'Give values names and learn how Python describes them.',
    minutes: 15,
    blocks: [
      { type: 'h2', id: 'names', text: 'Names for values' },
      { type: 'p', text: 'A variable is a name that refers to a value. Assigning with = binds the name; the value keeps its own type.' },
      {
        type: 'workspace',
        workspace: {
          title: 'Try it: variables',
          editable: true,
          files: [
            {
              name: 'main.py',
              language: 'python',
              code: 'name = "Ada"\nage = 36\nheight = 1.68\nis_learning = True\n\nprint(name, type(name))\nprint(age, type(age))\nprint(height, type(height))\nprint(is_learning, type(is_learning))\n',
            },
          ],
          terminal: ['python main.py'],
          output: "Ada <class 'str'>\n36 <class 'int'>\n1.68 <class 'float'>\nTrue <class 'bool'>",
          explanation: 'Each assignment creates a name. type() reports what kind of value the name refers to.',
        },
      },
      { type: 'h2', id: 'types', text: 'Core types' },
      { type: 'list', items: ['int: whole numbers', 'float: numbers with a fractional part', 'str: text', 'bool: True or False'] },
      { type: 'callout', tone: 'tip', title: 'Tip', text: 'Choose names that say what the value means, such as total_price instead of x.' },
      {
        type: 'quiz',
        title: 'Check your understanding',
        questions: [
          {
            question: 'What type does the value 3.0 have?',
            options: ['int', 'float', 'str'],
            answer: 1,
            explanation: 'A number written with a decimal point is a float, even when its fractional part is zero.',
          },
          {
            question: 'What does the = sign do in Python?',
            options: ['Compares two values', 'Binds a name to a value', 'Prints a value'],
            answer: 1,
            explanation: '= is assignment. Comparison uses ==.',
          },
        ],
      },
      {
        type: 'assignment',
        title: 'Practice',
        text: 'Create variables describing a book and print each with its type.',
        steps: ['Make a str for the title.', 'Make an int for the page count.', 'Make a bool for whether you finished it.', 'Print each value and its type.'],
      },
    ],
  },
];

export const lessonsFor = (course: string) => lessons.filter((l) => l.course === course);
export const lessonBy = (course: string, slug: string) => lessons.find((l) => l.course === course && l.slug === slug);
