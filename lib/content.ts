/**
 * THE ORANGE ARCHIVE — single source of truth for portfolio content.
 * Edit this file to update copy, projects, statuses and links.
 * Any field set to `null` renders as "coming soon" instead of a broken link.
 */

export const profile = {
  name: 'Toyanshee Singh',
  tagline: 'Building ideas. Solving problems. Exploring intelligence.',
  roles: ['AI/ML Enthusiast', 'Software Developer', 'Student Entrepreneur'],
  email: 'toyanshee08@gmail.com',
  university: 'Banasthali Vidyapith',
  degree: 'Computer Science undergraduate',
}

export const links = {
  github: 'https://github.com/toyanshee23-maker',
  githubUser: 'toyanshee23-maker',
  leetcode: 'https://leetcode.com/u/TOYANSHEE12/',
  linkedin: 'https://www.linkedin.com/in/toyanshee-singh-174161318',
  /** Lists the newsletters published from the LinkedIn profile. Replace with the direct edition URL if preferred. */
  newsletter: 'https://www.linkedin.com/in/toyanshee-singh-174161318/recent-activity/newsletter/',
  inspiviaLinkedin: 'https://www.linkedin.com/company/wallabhi-saxena/posts/',
}

export const about = {
  heading: 'A curious mind. A builder\u2019s mindset.',
  paragraphs: [
    'I am Toyanshee Singh, a Computer Science undergraduate at Banasthali Vidyapith, passionate about building technology that solves meaningful problems.',
    'I work across software development, artificial intelligence, machine learning and problem-solving.',
    'I enjoy exploring ideas, experimenting with technologies, participating in hackathons, writing about technology and building communities that help students grow.',
  ],
  pullQuote: 'I believe the best way to understand technology is to build with it.',
  academic: [
    { label: 'Institution', value: 'Banasthali Vidyapith' },
    { label: 'Field', value: 'Computer Science' },
    { label: 'Stage', value: 'Undergraduate' },
  ],
  interests: [
    'Software development',
    'Artificial intelligence',
    'Machine learning',
    'Problem-solving',
    'Hackathons',
    'Tech writing',
    'Student communities',
  ],
}

export type TechShape = 'floppy' | 'cartridge' | 'cube' | 'orb' | 'terminal' | 'disc'

export type TechItem = {
  name: string
  shape: TechShape
  /** How Toyanshee uses it — keep this concrete and honest. */
  usage: string
}

export type TechWing = { id: string; title: string; label: string; items: TechItem[] }

export const techWings: TechWing[] = [
  {
    id: 'languages',
    title: 'Languages',
    label: 'Wing A',
    items: [
      { name: 'Python', shape: 'floppy', usage: 'My main language for AI/ML experiments, Streamlit apps and backend logic — including the finance manager and the Python backend project.' },
      { name: 'C++', shape: 'cartridge', usage: 'Used for data structures and algorithms practice and competitive-style problem-solving.' },
      { name: 'Dart', shape: 'disc', usage: 'The language behind Flutter — used while building the Athithi tourism app.' },
      { name: 'JavaScript', shape: 'cube', usage: 'Used for web interfaces and small front-end experiments.' },
      { name: 'SQL', shape: 'terminal', usage: 'Used for structuring and querying data in coursework and app backends.' },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    label: 'Wing B',
    items: [
      { name: 'Flutter', shape: 'disc', usage: 'Cross-platform UI toolkit I used for Athithi, a travel-experience app.' },
      { name: 'Streamlit', shape: 'floppy', usage: 'Fast way to turn Python logic into usable apps — the base of my financial-management project.' },
      { name: 'Git & GitHub', shape: 'terminal', usage: 'Version control and a public home for my repositories.' },
      { name: 'HTML & CSS', shape: 'cartridge', usage: 'Foundations for building and styling web pages.' },
      { name: 'APIs', shape: 'orb', usage: 'Connecting app interfaces with Python backends and AI services.' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    label: 'Wing C',
    items: [
      { name: 'Data Structures & Algorithms', shape: 'cube', usage: 'Practised regularly through problem-solving on LeetCode.' },
      { name: 'Object-Oriented Programming', shape: 'cartridge', usage: 'How I structure larger programs into clear, reusable parts.' },
      { name: 'DBMS', shape: 'terminal', usage: 'Data modelling and querying — studied in coursework and applied in projects.' },
      { name: 'Operating Systems', shape: 'floppy', usage: 'Processes, memory and scheduling — part of my CS coursework.' },
      { name: 'Computer Networks', shape: 'orb', usage: 'How data moves between systems — part of my CS coursework.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI / ML',
    label: 'Wing D',
    items: [
      { name: 'Machine Learning', shape: 'orb', usage: 'Learning and experimenting with core ML ideas — models, training and evaluation.' },
      { name: 'Python Data Stack', shape: 'floppy', usage: 'Working with data in Python for analysis and ML experiments.' },
      { name: 'LLM Applications', shape: 'terminal', usage: 'Exploring how language models can power useful tools, like my investment-information and study-companion ideas.' },
      { name: 'Responsible AI', shape: 'cube', usage: 'Thinking about trust, reliability and healthy use of AI — a theme behind my study-companion concept.' },
    ],
  },
]

export type ProjectStatus = 'Concept' | 'In development' | 'Prototype' | 'Working prototype'

export type Project = {
  id: string
  code: string
  title: string
  kind: string
  object: 'coins' | 'scale' | 'chart' | 'globe' | 'server' | 'books'
  status: ProjectStatus
  statusNote: string
  summary: string
  focus: string
  implemented: string[]
  planned: string[]
  stack: string[]
  repo: string | null
  live: string | null
}

export const projects: Project[] = [
  {
    id: 'finance',
    code: 'SPECIMEN 001',
    title: 'Personal Finance Manager',
    kind: 'Streamlit application',
    object: 'coins',
    status: 'Working prototype',
    statusNote: 'Runs locally as a Streamlit app.',
    summary: 'A financial-management application built with Streamlit to help people keep track of their money in one simple place.',
    focus: 'Making personal finance tracking approachable without spreadsheets.',
    implemented: ['Streamlit interface written in Python', 'Core money-tracking workflow'],
    planned: ['Richer insights and visual summaries'],
    stack: ['Python', 'Streamlit'],
    repo: null,
    live: null,
  },
  {
    id: 'invest-ai',
    code: 'SPECIMEN 002',
    title: 'AI Investment Information Assistant',
    kind: 'AI-powered information tool',
    object: 'chart',
    status: 'Prototype',
    statusNote: 'Some integrations are planned or currently inactive.',
    summary: 'An AI-powered project that helps people understand investment information. It is an information tool — not financial advice.',
    focus: 'Making investment concepts easier to understand with AI explanations.',
    implemented: ['AI-assisted information interface'],
    planned: ['Live market-data integrations (inactive)', 'Additional data-provider connections (planned)'],
    stack: ['Python', 'LLM APIs'],
    repo: null,
    live: null,
  },
  {
    id: 'athithi',
    code: 'SPECIMEN 003',
    title: 'Athithi',
    kind: 'Flutter tourism app',
    object: 'globe',
    status: 'In development',
    statusNote: 'Source code is public on GitHub.',
    summary: 'A Flutter-based tourism application focused on improving the travel experience for visitors.',
    focus: 'Helping travellers discover places and plan visits with less friction.',
    implemented: ['Flutter app codebase (public repository)'],
    planned: ['Further features as development continues'],
    stack: ['Flutter', 'Dart'],
    repo: 'https://github.com/toyanshee23-maker/athithi_app',
    live: null,
  },
  {
    id: 'backend-app',
    code: 'SPECIMEN 004',
    title: 'Python Backend + App Interface',
    kind: 'Full-stack project',
    object: 'server',
    status: 'In development',
    statusNote: 'Backend and interface are being built together.',
    summary: 'A project pairing a Python backend with an application interface — learning how the two halves of a product talk to each other.',
    focus: 'Clean separation between backend logic and the user-facing app.',
    implemented: ['Python backend foundation'],
    planned: ['Completing the interface and connecting it end-to-end'],
    stack: ['Python', 'APIs'],
    repo: null,
    live: null,
  },
  {
    id: 'study-ai',
    code: 'SPECIMEN 005',
    title: 'AI Study Companion',
    kind: 'Educational AI concept',
    object: 'books',
    status: 'Concept',
    statusNote: 'Design stage — not yet built.',
    summary: 'An educational AI concept designed around learning progress, notes, PDFs, mistake analysis and responsible study habits.',
    focus: 'Using AI to support learning rather than replace it.',
    implemented: ['Concept and feature design'],
    planned: ['Learning-progress tracking', 'Notes and PDF support', 'Mistake analysis', 'Nudges toward responsible study habits'],
    stack: ['AI / ML', 'LLM Applications'],
    repo: null,
    live: null,
  },
]

export type TimelineKind = 'Milestone' | 'Participation' | 'Founded' | 'Publication' | 'Practice'

export const timeline: { chapter: string; date: string | null; kind: TimelineKind; title: string; text: string }[] = [
  { chapter: 'Chapter 01', date: null, kind: 'Milestone', title: 'Began Computer Science at Banasthali Vidyapith', text: 'Started my undergraduate journey in Computer Science.' },
  { chapter: 'Chapter 02', date: null, kind: 'Practice', title: 'Started problem-solving on LeetCode', text: 'Building consistency with data structures and algorithms.' },
  { chapter: 'Chapter 03', date: null, kind: 'Participation', title: 'Participated in hackathons', text: 'Building under time pressure, in teams, around real problems.' },
  { chapter: 'Chapter 04', date: null, kind: 'Milestone', title: 'Published the Athithi repository', text: 'Made my Flutter tourism app\u2019s source code public on GitHub.' },
  { chapter: 'Chapter 05', date: null, kind: 'Publication', title: 'Launched The Learning Loop', text: 'Started writing about technology and learning on LinkedIn.' },
  { chapter: 'Chapter 06', date: null, kind: 'Milestone', title: 'Working with INSPIVIA', text: 'Contributing to a student-focused initiative for turning potential into real-world impact.' },
  { chapter: 'Chapter 07', date: 'December 2026', kind: 'Publication', title: 'Crossed 600+ subscribers', text: 'Across five newsletters, based on my December 2026 update.' },
]

export const exploring = [
  { title: 'Machine learning, deeper', note: 'Going past tutorials into how models really behave.' },
  { title: 'Building with LLMs', note: 'Designing tools where AI output can be checked and trusted.' },
  { title: 'Shipping full products', note: 'Connecting backends, interfaces and real users.' },
  { title: 'Writing consistently', note: 'Turning what I learn into editions worth reading.' },
]

export const newsletter = {
  name: 'The Learning Loop',
  milestone: '600+ subscribers',
  milestoneNote: 'across five newsletters, based on my December 2026 update',
  description: 'A newsletter where I write about technology, AI and learning — what I am building, what I am figuring out and what I think other students might find useful.',
  columns: [
    { title: 'Technology', text: 'Ideas and tools worth understanding, explained plainly.' },
    { title: 'Artificial Intelligence', text: 'What AI can do, what it cannot, and how to use it well.' },
    { title: 'Learning', text: 'Notes from learning in public as a CS student.' },
  ],
}

export const inspivia = {
  name: 'INSPIVIA',
  tagline: 'Turning Student Potential Into Real-World Impact.',
  role: 'Currently working with INSPIVIA',
  intro: 'I am part of the INSPIVIA team — a student-focused initiative. Follow its LinkedIn page for the latest posts and updates.',
}

export const vision = {
  statement: 'I want to build something worth remembering before graduation.',
  ideas: [
    { title: 'Useful over impressive', text: 'I would rather build one thing people actually use than ten demos nobody opens twice.' },
    { title: 'Learn in public', text: 'Writing about what I learn keeps me honest — and sometimes helps someone a step behind me.' },
    { title: 'Grow with others', text: 'The best things I have done involved other students. I want to keep building with them.' },
  ],
  beyondCode: [
    { title: 'Public speaking', text: 'Learning to explain ideas clearly in front of people.' },
    { title: 'Entrepreneurship', text: 'Understanding how ideas become things that last.' },
    { title: 'Languages', text: 'Learning new languages — the human kind.' },
    { title: 'Continuous growth', text: 'Small, steady improvements over dramatic resolutions.' },
  ],
}
