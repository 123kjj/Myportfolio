// Personal info. Only things Kriti has provided or that are visible on GitHub.
export const SITE = {
  name: 'Kriti',
  github: 'https://github.com/123kjj',
  githubUser: '123kjj',
  // Add your preferred email here and it will appear in Contact.
  email: '' as string,
  // Add other links as { label, href } and they'll appear in Contact.
  socials: [] as { label: string; href: string }[],
}

// Background provided by Kriti. Dates are left out until she confirms them.
export const ACHIEVEMENTS = [
  {
    title: 'Code/Art Animated Art competition',
    kind: 'Coding competition',
    body: 'Earned international recognition for an animated artwork made with code.',
    tint: 'var(--color-lavender)',
  },
  {
    title: 'Future Innovators Hackathon',
    kind: 'Hackathon',
    body: 'Built PhishCheck for the Computer Science / Engineering track, focused on cybersecurity education.',
    tint: 'var(--color-blue)',
    project: 'phishcheck',
  },
  {
    title: 'Congressional App Challenge',
    kind: 'App competition',
    body: 'Built ReMade for it: an app that turns household objects you were about to throw away into personalized reuse projects.',
    tint: 'var(--color-butter)',
  },
  {
    title: 'Environmental technology',
    kind: 'Project work',
    body: 'Developed a 3R (reduce, reuse, recycle) app across two versions: an AI photo helper, then a rules-based game and guide for students.',
    tint: 'var(--color-sage)',
    project: '3r-ai-lab',
  },
  {
    title: 'Robotics & student-led tech',
    kind: 'Extracurricular',
    body: 'Explored robotics, programming, and student-led technology projects alongside my own builds.',
    tint: 'var(--color-peach)',
  },
] as const

// Measured from source files (.ts/.tsx/.js/.jsx/.css/.py/.html) in the 8 repos, Nov 2026.
export const LANGUAGES = [
  { name: 'TypeScript', share: 71.9, color: '#8B74C9' },
  { name: 'JavaScript', share: 16.4, color: '#D9A93A' },
  { name: 'CSS', share: 9.6, color: '#D9789A' },
  { name: 'Python', share: 1.8, color: '#6E9CCB' },
  { name: 'HTML', share: 0.3, color: '#5F8A58' },
]

export const SKILLS: { group: string; note: string; tint: string; items: { name: string; where: string }[] }[] = [
  {
    group: 'Languages',
    note: 'what I write in',
    tint: 'var(--color-lavender)',
    items: [
      { name: 'TypeScript', where: 'Sunday Booth, Pumpkin Court, Spotlightly, 3R' },
      { name: 'JavaScript', where: 'PhishCheck, Fortune Shop' },
      { name: 'Python', where: 'TMT, Fortune Shop tooling' },
      { name: 'HTML & CSS', where: 'everything, plus plain HTML/CSS/JS sites' },
    ],
  },
  {
    group: 'Frontend',
    note: 'where I spend most time',
    tint: 'var(--color-pink)',
    items: [
      { name: 'React', where: '7 of 8 projects' },
      { name: 'Next.js (App Router)', where: 'Spotlightly, 3R AI, 3R-AI Lab' },
      { name: 'Vite', where: 'Sunday Booth, PhishCheck, Pumpkin Court, Fortune Shop' },
      { name: 'Tailwind CSS', where: 'Sunday Booth, Spotlightly, 3R' },
      { name: 'Framer Motion', where: 'Spotlightly' },
      { name: 'SVG & CSS animation', where: 'PhishCheck, Sunday Booth' },
    ],
  },
  {
    group: 'Backend & data',
    note: 'making it real',
    tint: 'var(--color-sage)',
    items: [
      { name: 'Firebase Auth', where: 'Spotlightly, 3R, Memory Jar' },
      { name: 'Cloud Firestore + security rules', where: 'Spotlightly, 3R' },
      { name: 'Next.js API routes', where: 'Spotlightly, 3R AI' },
      { name: 'Resend (email)', where: 'Spotlightly' },
      { name: 'Gemini API', where: '3R AI' },
      { name: 'Google Maps API', where: 'Memory Jar' },
      { name: 'Streamlit', where: 'TMT' },
    ],
  },
  {
    group: 'Browser APIs',
    note: 'my favourite rabbit holes',
    tint: 'var(--color-butter)',
    items: [
      { name: 'Canvas 2D', where: 'Sunday Booth filters & stickers' },
      { name: 'getUserMedia + MediaRecorder', where: 'Sunday Booth' },
      { name: 'Web Audio (synthesized sound)', where: 'Sunday Booth, Fortune Shop' },
      { name: 'Web Crypto (PBKDF2)', where: 'Fortune Shop' },
      { name: 'localStorage persistence', where: 'PhishCheck, Pumpkin Court' },
    ],
  },
  {
    group: 'Testing & tools',
    note: 'keeping it working',
    tint: 'var(--color-blue)',
    items: [
      { name: 'Vitest', where: 'Pumpkin Court, 3R-AI Lab' },
      { name: 'Playwright', where: 'Fortune Shop flow tests' },
      { name: 'oxlint / ESLint', where: 'Pumpkin Court, Fortune Shop, 3R' },
      { name: 'Git & GitHub', where: 'all of it' },
      { name: 'Google Analytics / Tag Manager', where: 'Spotlightly, 3R-AI Lab, Sunday Booth' },
      { name: 'Dev Containers', where: 'TMT' },
    ],
  },
  {
    group: 'Also into',
    note: 'still exploring',
    tint: 'var(--color-peach)',
    items: [
      { name: 'Rule-based language parsing', where: 'Pumpkin Court' },
      { name: 'Accessibility (WCAG AA, reduced motion)', where: 'PhishCheck' },
      { name: 'Game & interaction design', where: 'Pumpkin Court, 3R-AI Lab' },
      { name: 'Robotics', where: 'outside GitHub' },
    ],
  },
]

// Smaller projects from the rest of the GitHub profile (checked Nov 2026).
export const MORE = [
  { name: 'ReMade', when: 'Jul 2026', repo: 'https://github.com/123kjj/remade', body: 'Built for the Congressional App Challenge. Scan an object, answer a short quiz, get a reuse project with a step-by-step tutorial. Runs on a mock AI layer so it demos offline.', stack: 'Next.js, React, TypeScript', tint: 'var(--color-sage)' },
  { name: 'Memory Jar', when: 'Jul 2026', repo: 'https://github.com/123kjj/memory-jar', body: 'Save memories pinned to real places, with photos, vibes, private or public sharing, and groups.', stack: 'Next.js, Firebase, Google Maps', tint: 'var(--color-lavender)' },
  { name: 'Odoraa website', when: 'Apr – Aug 2026', repo: 'https://github.com/123kjj/Odoraa', live: 'https://odoraa.com', body: 'Product site for a brand of reusable, solar-rechargeable odor eliminators.', stack: 'HTML, CSS, JavaScript', tint: 'var(--color-blue)' },
  { name: 'Kritical Technolabs website', when: 'Jul – Sep 2026', repo: 'https://github.com/123kjj/kriticaltechnolabs', live: 'https://kriticaltechnolabs.vercel.app', body: 'Site and catalog for a brand of tea-light candle accents.', stack: 'HTML, CSS', tint: 'var(--color-peach)' },
  { name: 'Jingle Mingle', when: 'Dec 2025', repo: 'https://github.com/123kjj/JingleMingle', body: 'A festive card creator: pick a card, write To and From, add stickers.', stack: 'HTML, CSS, JavaScript', tint: 'var(--color-pink)' },
  { name: 'Shelfie Shenanigans', when: 'Dec 2025', repo: 'https://github.com/123kjj/Deck-My-Shelf.123', body: 'A message shelf: leave notes on a decorated shelf and share it with a link.', stack: 'HTML, CSS, JavaScript', tint: 'var(--color-butter)' },
  { name: 'Decorate Your Shelf', when: 'Dec 2025', repo: 'https://github.com/123kjj/Toyshelfapp', body: 'Decorate a holiday shelf with toys, snow globes and a little tree.', stack: 'HTML, CSS, JavaScript', tint: 'var(--color-sage)' },
] as { name: string; when: string; repo: string; live?: string; body: string; stack: string; tint: string }[]
