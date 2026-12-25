// Every fact on the site lives in this file. To change what the page says,
// change it here; the components only decide how it looks.
// Rule: only facts from docs/portfolio-context.md (Part 3, profile doc) or the project's own README.
// No phone number: a public page only needs email and LinkedIn.

export const profile = {
  name: 'Kukkapalli Abhilash',
  shortName: 'Abhilash K.',
  initials: 'AK',
  role: 'Full-stack developer',
  // Typed out letter by letter in the hero.
  intro:
    'Full-stack developer and CSE student in Hyderabad. I build web apps with React and Node.js, lately live cricket apps and a server booking tool.',
  // One line under the name in the side column.
  tagline: "I build web apps with React and Node.js. Right now I'm working on Krikbuzz Live, a cricket match centre.",
  status: 'Open to frontend and full-stack internships',
  email: 'abhilashstudy1@gmail.com',
  links: {
    github: 'https://github.com/abhilashstack-00',
    linkedin: 'https://www.linkedin.com/in/abhilash-k-340158330/',
    // The file is in public/. This copy has no phone number, because anyone can open it.
    resume: '/Abhilash_K_Resume.pdf',
  },
}

// The About section. Each item is one paragraph; words in "strong" are highlighted.
// Written as [plain text, highlighted text, plain text, ...] so no HTML is needed.
export const about: string[][] = [
  [
    "I'm a ",
    'Computer Science student',
    ' at Guru Nanak Institutions Technical Campus in Hyderabad (B.Tech, 2024 to 2028). I build full-stack web apps with ',
    'React and Node.js',
    ", and I've ended up liking the server side most: making sure nobody can cheat and the game doesn't freeze.",
  ],
  [
    'My favourite project so far is ',
    'IPL Strategy Arena',
    ', a real-time auction game where two players bid for IPL teams and score from real match results. In July 2026 I worked as a ',
    'frontend intern at InAmigos Foundation',
    ', an NGO, building and reviewing their web pages.',
  ],
  [
    "Outside code I'm a cricket and IPL fan. I post what I'm building on LinkedIn, and I'm ",
    'looking for a frontend or full-stack internship',
    '.',
  ],
]

export type Entry = {
  when: string
  title: string
  place: string
  url?: string
  text: string
  tags: string[]
}

// The Experience section, newest first.
export const experience: Entry[] = [
  {
    when: 'Jul 2026',
    title: 'Frontend Web Development Intern',
    place: 'InAmigos Foundation',
    text: 'Built responsive pages for an NGO in HTML, CSS and JavaScript: an awareness site with 8+ sections and a 7-page concept covering projects, impact, donations, volunteering and contact. Reviewed their live website and proposed improvements: an impact dashboard, volunteer onboarding and donation tracking. Designed a feature concept in Figma.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Figma'],
  },
  {
    when: '2024 to 2028',
    title: 'B.Tech, Computer Science & Engineering',
    place: 'Guru Nanak Institutions Technical Campus',
    text: 'Bachelor of Technology in Computer Science and Engineering, Hyderabad. Expected to graduate in 2028.',
    tags: [],
  },
]

export type Project = {
  name: string
  live: string
  code: string
  liveLabel: string
  text: string
  // The hardest problem solved. Leave it out if there isn't a real one to tell.
  hardest?: string
  tags: string[]
  // Picture on the left of the card. "art" means a drawn graphic instead of a screenshot.
  image?: { src: string; width: number; height: number; alt: string }
  art?: 'tables'
}

// The Projects section, best first.
export const projects: Project[] = [
  {
    name: 'IPL Strategy Arena',
    live: 'https://abhilashstack-00.github.io/Ipl_game/',
    liveLabel: 'Play as guest',
    code: 'https://github.com/abhilashstack-00/Ipl_game',
    text: 'A two-player IPL fantasy auction game. Find an opponent online, invite a friend with a code, or play the computer on one of three levels. Bidding is live, and every raise puts more time on the clock. Points come from real IPL results. You can play as a guest without signing up, on a phone too.',
    hardest:
      'The game froze in production after I moved its database to Turso, because every bid waited on the network. Making Turso a background backup instead cut bid response time from about 4 s to under 200 ms. 135 automated attack and functional checks and 45 unit tests also run on every push.',
    tags: ['React', 'Node.js', 'Express', 'Socket.io', 'SQLite', 'Turso', 'Tailwind CSS'],
    image: {
      src: '/shots/auction-dark-560.webp',
      width: 560,
      height: 350,
      alt: 'IPL Strategy Arena auction screen: a team up for bidding, the current highest bid and a countdown timer',
    },
  },
  {
    name: 'Envault',
    live: 'https://envault-demo.onrender.com/demo',
    liveLabel: 'Try the demo',
    code: 'https://github.com/abhilashstack-00/envault',
    text: "Teams book time on their shared test servers, so two people don't end up using the same one. It suggests a free server, and a deploy check stops anyone who hasn't booked the one they're deploying to. The demo needs no account, but it can take about a minute to wake up.",
    hardest:
      'Two people asking for the same time at the same moment. A unique index in the database decides who gets it, not a check in the code. Of 20 overlapping requests sent at once, exactly 1 succeeds; without the index, all 20 did.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Three.js'],
    image: {
      src: '/shots/envault-board-560.webp',
      width: 560,
      height: 350,
      alt: 'Envault board: four test servers on a timeline, showing who has booked each one and until when',
    },
  },
  {
    name: 'Krikbuzz Live',
    live: 'https://krikbuzz-production-cad50ff7.up.railway.app',
    liveLabel: 'Watch the match',
    code: 'https://github.com/abhilashstack-00/Krikbuzz',
    text: 'A cricket match centre for phones. A simulated match bowls a ball every 3 seconds, and fans follow the score, predict overs, chat and ask an AI about the match.',
    hardest:
      'Phones that lose their signal in the middle of an over. Every ball has a number, so a phone that comes back gets the ones it missed. In a load test with 50 people watching the live site, nobody missed a ball and 95% of balls arrived within 80 ms.',
    tags: ['React', 'Node.js', 'Express', 'WebSockets', 'PostgreSQL', 'Gemini API'],
    image: {
      src: '/shots/krikbuzz-wide-560.webp',
      width: 560,
      height: 350,
      alt: 'Krikbuzz Live: the score on a hanging scoreboard on the left, and every ball of the match described on the right',
    },
  },
  {
    name: 'Restaurant Reservation Platform',
    live: 'https://abhilashstack-00.github.io/Project-Restaurant_Reservation_System/',
    liveLabel: 'Live demo',
    code: 'https://github.com/abhilashstack-00/Project-Restaurant_Reservation_System',
    text: 'Customers book tables and admins manage them, with JWT login and separate roles. Each party gets the smallest free table that fits. The first login can take up to a minute.',
    hardest:
      'Two people booking the same table at the same moment. A unique index in MongoDB rejects the second booking, and the app retries with the next table that fits.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    art: 'tables',
  },
]

// The Skills section. Only list what I can explain in an interview.
export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Socket.io', 'WebSockets', 'JWT auth'] },
  { group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'SQLite', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Postman', 'Figma'] },
]

// The Achievements section.
export const achievements = [
  {
    when: '2026',
    title: 'Runner-up, TechTriX 2026',
    text: 'Second place in the web development event.',
  },
  {
    when: '2026',
    title: 'Organising team, Ideafusion 2026',
    text: 'Helped organise a national-level ideathon.',
  },
]

// The Contact section at the end of the page.
export const contact = {
  heading: 'Have an internship opening? Email me.',
  text: "I'm looking for a frontend or full-stack developer internship: remote, hybrid, or on-site in Hyderabad. Email is the quickest way to reach me.",
}
