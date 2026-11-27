// Every fact in this file comes from the project's own repository
// (README, package.json, source, or commit history) — checked Nov 2026.
// Screenshots were captured by running each repo locally.

export type Category = 'creative' | 'games' | 'environment' | 'security' | 'productivity'

export const CATEGORIES: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'creative', label: 'Creative web' },
  { id: 'games', label: 'Games & stories' },
  { id: 'environment', label: 'Environmental tech' },
  { id: 'security', label: 'Cybersecurity' },
  { id: 'productivity', label: 'Productivity' },
]

/** Visual "material" each project card is dressed in — taken from the project's own world. */
export type Skin = 'shelf' | 'booth' | 'fortune' | 'journal' | 'docket' | 'ocean' | 'sprout' | 'stage' | 'note'

export type Shot = { src: string; alt: string; caption: string }

export type Project = {
  slug: string
  name: string
  repo: string
  demo?: string // add a verified live URL here and a "Visit live site" button appears
  category: Category
  categoryLabel: string
  skin: Skin
  tint: string // pastel background token
  ink: string // deeper accent for this project
  tagline: string
  blurb: string
  stack: string[]
  built: string // from commit history
  commits: number
  shots: Shot[]
  overview: string
  problem: string
  built_what: string
  features: string[]
  decisions: { title: string; body: string }[]
  challenges: { title: string; body: string }[]
  annotation: string // tiny handwritten note on the card
}

const gh = (r: string) => `https://github.com/123kjj/${r}`

export const PROJECTS: Project[] = [
  {
    slug: 'decorate-your-shelf',
    name: 'Decorate Your Shelf',
    repo: gh('Toyshelfapp'),
    category: 'creative',
    categoryLabel: 'Creative web',
    skin: 'shelf',
    tint: 'var(--color-peach)',
    ink: '#B5523B',
    tagline: 'A holiday shelf you fill with tiny toys and share with a link.',
    blurb:
      'Pick from ten little toys (a teddy, a dino, a nutcracker, snow globes and more), drag them onto a watercolor shelf, name it, then save it and send someone the link. A countdown ticks toward Christmas at the top.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Drag & drop (mouse + touch)'],
    built: 'Dec 2025',
    commits: 14,
    shots: [
      { src: 'img/shelf.webp', alt: 'A watercolor holiday shelf with a teddy bear, dinosaur, reindeer, snow globes, a nutcracker and a tiny tree placed on it', caption: 'A decorated shelf. Every toy was clicked in and dragged into place.' },
      { src: 'img/shelf-menu.webp', alt: 'The toy menu of ten toys under the shelf, with a shelf name box and Save and Share buttons', caption: 'The toy menu, plus naming, saving and sharing your shelf.' },
    ],
    overview:
      'A small, cozy web app for the holidays: decorate your own shelf with toys and share it with friends and family.',
    problem:
      'A holiday card is something you just read. A shelf you decorate yourself, and that someone else can open and look at, is a more personal and playful way to send holiday cheer.',
    built_what:
      'A plain HTML, CSS and JavaScript app with a toy menu, drag-and-drop placement on a shelf illustration, saving to a Supabase database, share links, and a live Christmas countdown.',
    features: [
      'Ten toys to choose from: a teddy bear, dino, reindeer, crocodile, duck globe, Labubu, nutcracker, penguin, snow globe and tree',
      'Click a toy to add it, then drag it anywhere. Works with a mouse and with touch',
      'Name your shelf and save it. Toys and positions are stored in Supabase',
      'Share button copies a link with your shelf’s id, so it opens exactly as you left it',
      'A live countdown to Christmas',
      'A variant (Decor_My_Shelf) adds messages on toys that unlock on Christmas Day',
    ],
    decisions: [
      { title: 'No framework', body: 'Plain HTML, CSS and JavaScript (about 265 lines in total) kept it light and quick to build in a day.' },
      { title: 'Save the layout, not a picture', body: 'Each shelf is stored as a list of toys with their x and y positions, so a shared link rebuilds the shelf and you can keep rearranging it.' },
      { title: 'Shelves live in the URL', body: 'A shelf’s id goes in the link (?shelf=…), so sharing is just copying a URL. No accounts needed.' },
    ],
    challenges: [
      { title: 'Dragging on phones too', body: 'Mouse and touch events behave differently, so the drag code handles both and tracks where you grabbed the toy so it doesn’t jump.' },
      { title: 'Loading a shared shelf', body: 'When a link has a shelf id, the app fetches it from Supabase and recreates every toy at its saved position.' },
    ],
    annotation: 'merry & bright ❄',
  },
  {
    slug: 'sundaybooth',
    name: 'Sunday Booth',
    repo: gh('SundayBooth'),
    demo: 'https://sundaybooth.vercel.app',
    category: 'creative',
    categoryLabel: 'Creative web',
    skin: 'booth',
    tint: 'var(--color-pink)',
    ink: '#C25A7D',
    tagline: 'A pastel photo booth that lives in your browser.',
    blurb:
      'Pick a film, strike four poses, decorate the strip and watch it print. You get a high-res PNG and a 3-second video of each pose. Nothing is uploaded, ever.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Canvas API', 'Web Audio', 'MediaRecorder'],
    built: 'Nov 2026',
    commits: 2,
    shots: [
      { src: 'img/sundaybooth.webp', alt: 'Sunday Booth landing screen: a pink scrapbook window with an illustrated camera', caption: 'The landing screen, styled like a 2000s scrapbook desktop window.' },
      { src: 'img/sundaybooth-film.webp', alt: 'Choose your booth screen with four film-style photo strips', caption: 'Four films. Each preview strip runs through the real filter code.' },
    ],
    overview:
      'Sunday Booth is a tiny online photo booth in a pastel, 2000s scrapbook style. The whole flow (landing, film, pose, decorate, print) happens in the browser.',
    problem:
      'Photo-booth strips are fun because they’re a little ritual: the countdown, the flash, the wait for the print. Most web “booth” apps skip all of that and just give you a camera button. I wanted the ritual back, without asking anyone to upload their face to a server.',
    built_what:
      'A five-screen React app. A webcam viewfinder with countdown and auto-capture, a customizer with themes, frames, spacing, stickers, captions and a date stamp, then a printer animation that reveals the finished strip next to a player for each pose’s video.',
    features: [
      'Four film looks (Classic B&W, Pink Flash, Retro Film, Dreamy Blue) done pixel by pixel: contrast, split toning, faded blacks, vignette, seeded grain and bloom',
      'Records each pose’s 3-second countdown as video (MP4 where supported, otherwise WebM) with the same film look',
      'Retake a single photo or restart the whole session',
      'Vector stickers drawn on canvas so they stay crisp at any size',
      'Countdown tick, shutter, printer and ding synthesized with Web Audio. No audio files at all',
      'Press space on the camera screen to start a session',
    ],
    decisions: [
      { title: 'One renderer, two sizes', body: 'The on-screen preview and the downloaded PNG come from the same strip function at different scales, so what you see is exactly what you get.' },
      { title: 'Private by design', body: 'The camera stream stops when you leave the camera screen or switch tabs. Analytics only send step names, film names and counts, never photos, videos or captions.' },
      { title: 'Ships as a single file', body: 'A separate build mode bundles everything into one self-contained HTML file that even works when opened straight from disk.' },
    ],
    challenges: [
      { title: 'Browsers guard the camera', body: 'getUserMedia only works on https or localhost, and cameras fail in lots of ways. A dedicated useCamera hook handles choosing a camera and every error state.' },
      { title: 'Making filters feel like film', body: 'Instead of CSS filters, each look is processed pixel by pixel, with seeded grain so a strip looks the same every time it’s rendered.' },
    ],
    annotation: 'smile!! ♡',
  },
  {
    slug: 'myfortune',
    name: 'The Little Fortune Shop',
    repo: gh('Myfortune'),
    demo: 'https://123kjj.github.io/Myfortune/',
    category: 'creative',
    categoryLabel: 'Creative web',
    skin: 'fortune',
    tint: 'var(--color-butter)',
    ink: '#A96F56',
    tagline: 'A watercolor tea shop on a rainy evening, with a fortune waiting for you.',
    blurb:
      'Touch the jar, follow the paper scroll as it floats out, crack open the cookie and unfold a message. About 55,000 possible fortunes, each with a rarity.',
    stack: ['React', 'JavaScript', 'Vite', 'CSS', 'Web Audio', 'Web Crypto (PBKDF2)', 'Python', 'Playwright'],
    built: 'Nov 2026',
    commits: 4,
    shots: [
      { src: 'img/fortune.webp', alt: 'The Little Fortune Shop: a painted tea-shop interior with a large fortune jar under lanterns', caption: 'The painted shop. Rain on the window, flickering lanterns, a jar full of scrolls.' },
      { src: 'img/fortune-scene.webp', alt: 'The watercolor shop interior illustration used as the stage', caption: 'The 1412×928 painting the whole app is staged on.' },
    ],
    overview:
      'A cozy, illustrated web experience: an interactive tea shop where opening a fortune cookie is a small ritual instead of a button press.',
    problem:
      'Random-quote generators feel disposable. I wanted something people would come back to: fortunes that feel hand-picked, a journal to keep them in, and an atmosphere you want to sit in for a minute.',
    built_what:
      'A staged scene that scales a single watercolor painting to any screen, a multi-step fortune ritual, a two-page Fortune Journal with filters and search, and guest/member accounts that keep your journal.',
    features: [
      'Jar → floating scroll → cookie → crack → unfolding paper sequence',
      '~55,000 fortunes built from hand-written phrase banks, plus 160 hand-written signature fortunes',
      'Rarity mix (Common, Uncommon, Rare, Very Rare). Rare and Very Rare are always the hand-written ones',
      'Fortune papers styled by rarity: gold leaf, hanko seal, pressed-flower stamp',
      'Rain, lantern flicker, steam and falling petals as ambient atmosphere',
      'Guests get two free fortunes; signing up carries their journal into the new account',
    ],
    decisions: [
      { title: 'Fortunes as ids, not text', body: 'A fortune’s id records which phrases it uses, so the journal only stores ids and recently seen fortunes can be avoided.' },
      { title: 'One file knows about accounts', body: 'Accounts live in the browser today with PBKDF2-hashed passwords, and auth.js is the only file to swap for Supabase, Firebase or a real API.' },
      { title: 'Sound only after a touch', body: 'All audio is synthesized with Web Audio and created only after the first interaction, so the shop never autoplays at anyone.' },
    ],
    challenges: [
      { title: 'One painting, every screen', body: 'A useStageLayout hook scales the 1412×928 painting to fit any screen, and gives taller phones a blurred backdrop instead of awkward bars.' },
      { title: 'Cutting up the artwork', body: 'The illustrations were cut from one watercolor asset sheet with a Python script (extract_assets.py), and the full flow is tested with Playwright on desktop, phone and tablet sizes.' },
    ],
    annotation: 'open one ✿',
  },
  {
    slug: '3r-ai-lab',
    name: '3R-AI: Sort, Learn, Reuse',
    repo: gh('3r-ai-lab'),
    demo: 'https://3r-ai-lab.vercel.app',
    category: 'environment',
    categoryLabel: 'Environmental tech',
    skin: 'journal',
    tint: 'var(--color-sage)',
    ink: '#4C7A3C',
    tagline: 'Teaches students the rule behind each recycling decision.',
    blurb:
      'A game-and-guide for middle and high schoolers. Check 200+ everyday items, play a conveyor-belt sorting game, and take a before/after quiz.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase Auth', 'Firestore', 'Vitest'],
    built: 'Oct – Nov 2026',
    commits: 12,
    shots: [
      { src: 'img/3rlab.webp', alt: '3R-AI home page: Sort it right! with Sort Rush, Check an item and Quiz cards', caption: 'Home: three ways in, and a sourced fact about household recycling.' },
      { src: 'img/3rlab-play.webp', alt: 'Sort Rush game start screen with a planet that greens as you learn', caption: 'Sort Rush. The little planet turns greener as you learn rules.' },
      { src: 'img/3rlab-scan.webp', alt: 'What is it? item checker with suggestion chips like boba cup and airpods', caption: '“What is it?” Type any item and get its bin plus the rule to remember.' },
    ],
    overview:
      'The second, rebuilt version of my 3R project. Instead of only telling you which bin an item goes in, it teaches the rule behind the decision so you can sort things you’ve never looked up.',
    problem:
      'Recycling rules vary, and memorizing item-by-item answers doesn’t help with the next unfamiliar item. If students learn the rule behind a decision, they can sort things they’ve never looked up.',
    built_what:
      'A Next.js app with an item checker, the Sort Rush game, a 12-item quiz with a retake, a badge shelf, and a Problem & Methodology page that lays out the evidence, limits and sources.',
    features: [
      'Check any of 200+ student and household items: bin, the rule to remember, a craft idea and an “avoid it next time” tip',
      'Sort Rush: conveyor-belt sorting with animated bins, streaks, badges and a planet that greens as you learn',
      '12-item quiz saved anonymously, with a retake so the app can show real before/after results',
      'Emissions comparisons only from EPA WARM data. When no sourced figure exists, the app says so',
      'Works fully without Firebase; sign-in only saves progress',
    ],
    decisions: [
      { title: 'Rules instead of AI', body: 'v1 (3R AI) used AI image analysis. v2 runs on a hand-written rules engine and item library, with no AI and no API keys, so every answer traces back to a written rule.' },
      { title: 'Only sourced numbers', body: 'Every emissions figure comes from EPA WARM. If there isn’t a sourced number, the app doesn’t invent one.' },
      { title: 'Gamified for younger students', body: 'The commit history shows the shift: “Gamified the app to appeal to kids” added Sort Rush, badges and the planet.' },
    ],
    challenges: [
      { title: 'Rules vary by city', body: 'Answers follow most U.S. curbside programs, and the app is upfront that your city may differ. A location check points people to local rules.' },
      { title: 'Keeping logic honest', body: 'The rules engine, quiz, impact estimate and scenario engine are covered by Vitest tests.' },
    ],
    annotation: 'v2: no AI, all rules',
  },
  {
    slug: 'pumpkin-court',
    name: 'Pumpkin Supreme Court',
    repo: gh('Pumpkin_Court'),
    demo: 'https://pumpkincourt.vercel.app',
    category: 'games',
    categoryLabel: 'Games & stories',
    skin: 'docket',
    tint: 'var(--color-peach)',
    ink: '#8A4B2B',
    tagline: 'A courtroom comedy where you defend yourself against ridiculous pumpkin crimes.',
    blurb:
      'Six cases before Judge Jack O’Lantern. Type your defense in plain English; a small rule-based language engine decides how the court reacts.',
    stack: ['React', 'TypeScript', 'Vite', 'Vitest', 'Custom NLP engine'],
    built: 'Oct 2026',
    commits: 5,
    shots: [
      { src: 'img/pumpkin.webp', alt: 'Pumpkin Supreme Court: a candlelit courtroom with a pumpkin judge on the bench', caption: 'All rise. The Honorable Jack O’Lantern presiding.' },
      { src: 'img/pumpkin-cases.webp', alt: 'The court’s daily calendar listing six pumpkin cases', caption: 'The daily calendar: six cases, from a broccoli conspiracy to a fridge without a blanket.' },
    ],
    overview:
      'A text-driven courtroom game. Each case has its own charge, prosecutor, witnesses, hidden truth and a unique mechanic, and you argue your way to a verdict.',
    problem:
      'I wanted a game where what you type actually matters. Not a menu of four answers pretending to be a conversation.',
    built_what:
      'A game engine (state reducer, seeded RNG, conditions, dialogue, verdicts, achievements, persistence) plus six hand-written cases, each with its own mechanic.',
    features: [
      'Six cases, including “Conspiracy to Replace Pumpkin Pie with Broccoli” and “Leaving a Pumpkin in the Refrigerator Without a Blanket”',
      'A unique mechanic per case: the Pie Clock, the Forensic Hair Lab, the Livestream, the Botany Debate, the Fridge Light Problem, the Alibi Calendar',
      'Type your defense freely or pick a suggested line',
      '20 achievements',
      'The trial saves on every change, so a refresh never loses progress',
    ],
    decisions: [
      { title: 'An honest phrase matcher, not AI', body: 'The NLP is deliberately small: normalize, tokenize, stem, then phrase-match concepts with negation handling (“I did not” ≠ “I did”).' },
      { title: 'Seeded randomness', body: 'Trials use a seeded RNG, so a case can be replayed and tested deterministically.' },
      { title: 'Courtroom typography', body: 'IM Fell English, Alegreya, Courier Prime and a signature script font give it the feel of old legal papers.' },
    ],
    challenges: [
      { title: 'Understanding free text', body: 'Contractions get expanded (“won’t” → “will not”), stop words dropped and words stemmed, so lots of phrasings map to the same idea.' },
      { title: 'Testing a story', body: 'The engine has 35 Vitest tests so the cases stay winnable as the rules change.' },
    ],
    annotation: 'objection!',
  },
  {
    slug: 'phishcheck',
    name: 'PhishCheck',
    repo: gh('PhishCheck'),
    demo: 'https://phish-check-roan.vercel.app',
    category: 'security',
    categoryLabel: 'Cybersecurity',
    skin: 'ocean',
    tint: 'var(--color-blue)',
    ink: '#075E68',
    tagline: 'Don’t get hooked. Learn to spot phishing before it reaches you.',
    blurb:
      'Built for the Future Innovators Hackathon. Check a suspicious message, take a 10-message challenge, and grow a reef as you practice.',
    stack: ['React', 'JavaScript', 'Vite', 'CSS', 'Hand-drawn SVG', 'localStorage'],
    built: 'Oct 2026',
    commits: 4,
    shots: [
      { src: 'img/phishcheck.webp', alt: 'PhishCheck home page with an underwater theme and an example suspicious text', caption: 'Home starts at the bright surface and drops into deeper water.' },
      { src: 'img/phishcheck-challenge.webp', alt: 'Don’t Get Hooked challenge intro in deep teal water with coral', caption: 'Don’t Get Hooked: 10 realistic messages, 6 phishing and 4 legit.' },
      { src: 'img/phishcheck-check.webp', alt: 'Fish or Phish message analyzer with a paste box and example buttons', caption: 'Fish or Phish? Paste a message and see the warning signs.' },
    ],
    overview:
      'A small, friendly website that teaches students how to recognize phishing with realistic examples, a short challenge and a message analyzer.',
    problem:
      'Students use email, texts and online accounts every day, but phishing messages can look convincing, and many students don’t know which warning signs to look for.',
    built_what:
      'Five pages (Home, Fish or Phish?, Don’t Get Hooked, Your Reef, Contact) in an underwater world that gets deeper as you move through the app.',
    features: [
      'Analyzer flags urgency, threats, requests for passwords or codes, lookalike links (paypa1), brand names in the wrong part of the domain, shorteners and mismatched senders',
      'Challenge of 10 shuffled messages where you hover or tap links to see where they really go',
      'Your Reef grows as you practice: coral per challenge, fish per 5 correct, shells for streaks',
      'Tracks link, sender and urgency awareness separately',
      'Lists real places to report phishing (APWG, 7726, ReportFraud.ftc.gov)',
    ],
    decisions: [
      { title: 'Nothing leaves the browser', body: 'The analyzer is plain JavaScript rules. No AI, no API calls, no accounts. Progress is saved in localStorage and can be reset.' },
      { title: 'Never says “definitely a scam”', body: 'Rules can be fooled, so it reports few / some / high warning signs and explains why each matters.' },
      { title: 'Kind to wrong answers', body: 'Mistakes get “Not quite. Here’s what you might have missed.” Security content stays plain and professional.' },
    ],
    challenges: [
      { title: 'Not just “suspicious” to everything', body: 'Mixing legitimate messages into the challenge means you can’t win by flagging everything. You have to actually read.' },
      { title: 'Playful but accessible', body: 'Text on dark water meets WCAG AA contrast, and all the CSS/SVG motion switches off for people with “reduce motion” on.' },
    ],
    annotation: 'the puffer puffs up!',
  },
  {
    slug: 'spotlightly',
    name: 'Spotlightly',
    repo: gh('Spotlightly'),
    demo: 'https://spotlightly.vercel.app',
    category: 'creative',
    categoryLabel: 'Creative web',
    skin: 'stage',
    tint: 'var(--color-lavender)',
    ink: '#7C3AED',
    tagline: 'A dreamy contest platform where creators share videos, vote and celebrate winners.',
    blurb:
      'Full-stack: accounts, contest creation, YouTube entries, moderation, one-vote-per-user voting and a confetti winners podium. My biggest project by commits.',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Firebase Auth', 'Firestore', 'Framer Motion', 'Resend', 'Lucide'],
    built: 'Jun – Jul 2026',
    commits: 39,
    shots: [
      { src: 'img/spotlightly.webp', alt: 'Spotlightly home page: Where Creativity Takes Center Stage on a pastel starry background', caption: 'The celestial home page (run locally with an empty database, hence the zeros).' },
      { src: 'img/spotlightly-about.webp', alt: 'About Spotlightly page with mission, what it is, and safety cards', caption: 'About, with the mission and how fairness and safety work.' },
    ],
    overview:
      'A full-stack web platform for running creative video contests, from creating a contest to moderating entries to celebrating the winners.',
    problem:
      'Running a small creative contest usually means juggling forms, spreadsheets and comment-section voting. Spotlightly puts submissions, moderation and fair voting in one place.',
    built_what:
      'A Next.js App Router app with ten routes, Firebase Auth (email/password + Google), Firestore data with security rules, an admin dashboard and transactional emails.',
    features: [
      'Contest creation with rewards, rules and schedules, plus editable banner images',
      'YouTube video submission with URL validation and thumbnails',
      'Moderation workflow: pending → approved / rejected, with approval and rejection emails',
      'One-vote-per-user voting with real-time counts',
      'Winners page with a podium and confetti',
      'Entry reporting, legal pages and a cookie banner',
    ],
    decisions: [
      { title: 'Rules on the server, not just the UI', body: 'Firestore security rules and composite indexes back up the one-vote-per-user and moderation logic, so it can’t be skipped from the browser.' },
      { title: 'Admins are data', body: 'Admin access is a flag on a user document, and the dashboard appears in the profile menu only for those users.' },
      { title: 'Emails through API routes', body: 'Next.js API routes send approval, rejection and contact emails with Resend.' },
    ],
    challenges: [
      { title: 'Iterating in public', body: '39 commits over three weeks, including building a flyer generator and later removing it, plus banner images and video thumbnails.' },
      { title: 'Mobile-first', body: 'The whole platform is designed mobile-first and responsive.' },
    ],
    annotation: 'my biggest build ★',
  },
  {
    slug: '3rai',
    name: '3R AI',
    repo: gh('3rAI'),
    demo: 'https://3r-ai.vercel.app',
    category: 'environment',
    categoryLabel: 'Environmental tech',
    skin: 'sprout',
    tint: 'var(--color-sage)',
    ink: '#2D5323',
    tagline: 'Before you throw it away, ask why.',
    blurb:
      'The first version of my 3R idea: snap a photo and AI image analysis suggests whether to reduce, reuse or recycle it.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Google Gemini API'],
    built: 'Sep 2026',
    commits: 6,
    shots: [
      { src: 'img/3rai.webp', alt: '3R AI home: Before you throw it away, ask why, with Scan an item button and impact stats', caption: 'Home in demo mode, with an impact tracker and a daily 3R tip.' },
    ],
    overview:
      'An AI-assisted recycling helper: upload a photo of an everyday item and get a reduce / reuse / recycle recommendation plus reuse ideas.',
    problem: 'Recycling rules vary by location and most people just don’t know what to do with an item.',
    built_what:
      'A Next.js app with scan, impact and learn pages, API routes for analysis and reuse ideas, and Firebase sign-in to save progress.',
    features: [
      'Photo analysis with Gemini vision when an API key is set',
      'Works out of the box in demo mode with realistic mock results and zero keys',
      'Impact tracker for items reused, recycled and reduced',
      'Uploaded photos are analyzed and discarded, never stored',
    ],
    decisions: [
      { title: 'Swappable AI provider', body: 'Mock and real analysis are cleanly separated, and the API routes switch automatically when a key is present.' },
    ],
    challenges: [
      { title: 'Making AI calls reliable', body: 'The commit history shows me adding retry logic for Gemini calls, raising the token limit, then refactoring it back out.' },
      { title: 'Then came v2', body: 'A month later I rebuilt the idea as 3R-AI Lab, swapping the AI for a rules engine and adding a sorting game and quiz.' },
    ],
    annotation: 'where it started',
  },
  {
    slug: 'tmt',
    name: 'Teacher Manage Tasks',
    repo: gh('Teachers-Manage-Tasks-TMT-'),
    category: 'productivity',
    categoryLabel: 'Productivity',
    skin: 'note',
    tint: 'var(--color-pink)',
    ink: '#FF6F91',
    tagline: 'Three small tools that save teachers a few minutes every class.',
    blurb: 'A Streamlit app with a grade calculator, a quiz maker and a random student picker, all in one cute page.',
    stack: ['Python', 'Streamlit', 'Custom CSS', 'Dev Containers'],
    built: 'Aug 2025',
    commits: 38,
    shots: [
      { src: 'img/tmt.webp', alt: 'Teacher Manage Tasks app showing the Grade Calculator tool', caption: 'The Grade Calculator, one of three tools in the menu.' },
    ],
    overview: 'My earliest project here: a Python web app bundling three classroom helpers.',
    problem: 'Teachers repeat the same small tasks constantly: turning 18/20 into a grade, running a quick quiz, picking someone fairly.',
    built_what: 'A single-file Streamlit app with a tool menu and custom CSS for a softer look than Streamlit’s default.',
    features: [
      'Grade Calculator: score like 18/20 → percentage and letter grade',
      'Quiz Maker: enter questions and answers, then take the quiz and get a score',
      'Student Picker: paste names and pick one at random',
      'Dev Container config so it runs in Codespaces with one click',
    ],
    decisions: [
      { title: 'Streamlit for speed', body: 'Python plus Streamlit let me build a working multi-tool app quickly, using session state to hold quiz data.' },
    ],
    challenges: [
      { title: 'Learning by iterating', body: '38 commits across two days, mostly small fixes to tmt_app.py as I figured things out.' },
    ],
    annotation: 'where I started!',
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
