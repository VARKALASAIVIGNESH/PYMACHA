export const PYMACHA_PHRASES = {
  greetings: [
    "Namaste ra! Ready to code?",
    "Enti ra, coding mood lo unnava?",
    "Baga unnava? Let's start programming!",
    "Sakkaga ready unnava coding ki?",
  ],
  encouragement: [
    "Nuvvu chesina code fire undi!",
    "Dhamma Dham! XP Gelavavu!",
    "Baga chesav ra! Keep going!",
    "Syntax error ochinappudu relax ra!",
    "Bug ni champesaav ra! Badge vaste!",
  ],
  challenges: [
    "Mana next challenge ready undi!",
    "Nuvvu kooda coder avaali!",
    "Easy ra babu! Just try cheyyandi!",
    "Functions chusthunnava? Magic laga untadi!",
  ]
};

export const BADGES = [
  { id: 'code-junnu', name: 'Code Junnu', description: 'First program complete chesav!', icon: '👶' },
  { id: 'bug-basher', name: 'Bug Basher', description: '10 bugs fix chesav ra!', icon: '🐛' },
  { id: 'syntax-simham', name: 'Syntax Simham', description: 'Syntax errors tho fight chesav!', icon: '🦁' },
  { id: 'loop-lord', name: 'Loop Lord', description: 'Loops master ayyav!', icon: '🔄' },
  { id: 'function-fighter', name: 'Function Fighter', description: 'Functions lo expert!', icon: '⚡' },
  { id: 'konda-coder', name: 'Konda Coder', description: 'Mountain laga strong coder!', icon: '⛰️' },
  { id: 'andhra-ninja', name: 'Andhra Ninja', description: 'Speed ga code chesav!', icon: '🥷' },
];

export const LESSONS = [
  {
    id: 'variables',
    title: 'Variables enti ante... easy ra babu!',
    description: 'Python lo variables ela use cheyalo nerchukovali',
    xp: 100,
    difficulty: 'Beginner',
    completed: false,
    icon: '📦'
  },
  {
    id: 'functions',
    title: 'Functions chusthunnava? Magic laga untadi!',
    description: 'Functions create chesi reuse cheyyadam nerchukovali',
    xp: 150,
    difficulty: 'Beginner',
    completed: false,
    icon: '⚡'
  },
  {
    id: 'loops',
    title: 'For loop enti ra? Cheppu clear ga',
    description: 'Loops tho repetitive work easy cheseyali',
    xp: 200,
    difficulty: 'Intermediate',
    completed: false,
    icon: '🔄'
  },
  {
    id: 'lists',
    title: 'Lists lo data store cheyyadam',
    description: 'Multiple values oka place lo pettali ante lists use cheyali',
    xp: 180,
    difficulty: 'Intermediate',
    completed: false,
    icon: '📝'
  },
];

export const CHALLENGES = [
  {
    id: 'fix-bug',
    title: 'Fix the Broken Code',
    description: 'Code lo error undi, fix cheyyi ra!',
    xp: 50,
    type: 'debug',
    difficulty: 'Easy'
  },
  {
    id: 'code-puzzle',
    title: 'Code Block Puzzle',
    description: 'Blocks ni correct order lo arrange cheyyi',
    xp: 75,
    type: 'puzzle',
    difficulty: 'Medium'
  },
  {
    id: 'syntax-race',
    title: 'Syntax Speed Race',
    description: 'Fast ga correct syntax raayali',
    xp: 100,
    type: 'speed',
    difficulty: 'Hard'
  }
];