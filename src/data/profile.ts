// Every fact on the site lives in this file. To change what the page says,
// change it here; the components only decide how it looks.
// Rule: only facts from docs/portfolio-context.md (Part 3, profile doc).
// No phone number: a public page only needs email and LinkedIn.

export const profile = {
  name: 'Kukkapalli Abhilash',
  shortName: 'Abhilash K.',
  initials: 'AK',
  role: 'Full-stack developer',
  // Typed out letter by letter in the hero.
  intro:
    'Full-stack developer and CSE student in Hyderabad. I build web apps end to end, from the interface people use to the server that keeps it fair.',
  // One line under the name in the side column.
  tagline: 'I build web apps end to end, from the interface people use to the server that keeps it fair.',
  status: 'Open to frontend and full-stack internships',
  email: 'abhilashstudy1@gmail.com',
  links: {
    github: 'https://github.com/abhilashstack-00',
    linkedin: 'https://www.linkedin.com/in/abhilash-k-340158330/',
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
    ', and I like the part where the server has to keep things fair and fast for everyone using it.',
  ],
  [
    'My favourite project so far is ',
    'IPL Strategy Arena',
    ', a real-time auction game where two players bid for IPL teams and score from real match results. In July 2026 I worked as a ',
    'frontend intern at InAmigos Foundation',
    ', an NGO, building and reviewing their web pages.',
  ],
  [
    "Outside code I'm a cricket and IPL fan. I'm learning in public and I'm ",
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
    when: '2024 – 2028',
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
    text: 'Two-player IPL fantasy auction game. Find an opponent online, invite a friend with a code, or play a computer opponent with three levels. Live open bidding with a timer that extends on every raise; points come from real IPL results. Guest login, light and dark themes, works on a phone.',
    hardest:
      'The game froze in production. Moving the database backup off the request path cut bid response time from about 4 s to under 200 ms. 91 automated attack and functional checks run on every push.',
    tags: ['React', 'Node.js', 'Express', 'Socket.io', 'SQLite', 'Turso', 'Tailwind CSS'],
    image: {
      src: '/shots/auction-dark-560.webp',
      width: 560,
      height: 350,
      alt: 'IPL Strategy Arena auction screen: a team up for bidding, the current highest bid and a countdown timer',
    },
  },
  {
    name: 'Restaurant Reservation Platform',
    live: 'https://abhilashstack-00.github.io/Project-Restaurant_Reservation_System/',
    liveLabel: 'Live demo',
    code: 'https://github.com/abhilashstack-00/Project-Restaurant_Reservation_System',
    text: 'Customers book tables and admins manage them, with JWT login and separate roles. Each party gets the smallest free table that fits.',
    hardest:
      'Two people booking the same table at the same moment. A unique index in MongoDB rejects the second booking, and the app retries with the next table that fits.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    art: 'tables',
  },
  {
    name: 'TRAMS landing page',
    live: 'https://trams-website-chi.vercel.app/',
    liveLabel: 'Live demo',
    code: 'https://github.com/abhilashstack-00/trams-website',
    text: 'A UI practice build of an existing agency design: a responsive landing page with 6 sections made from reusable components, for phone and desktop.',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'TanStack Router'],
    image: {
      src: '/shots/trams-560.webp',
      width: 560,
      height: 354,
      alt: 'TRAMS landing page: a large headline with highlighted words above a row of team photos',
    },
  },
]

// The Skills section. Only list what I can explain in an interview.
export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Socket.io', 'JWT auth'] },
  { group: 'Databases', items: ['MongoDB', 'SQLite', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'] },
]

// The Achievements section. "icon" picks the picture: trophy for a win, people for a team role.
export const achievements = [
  {
    when: '2026',
    title: 'Runner-up, TechTriX 2026',
    text: 'Second place in the web development event.',
    icon: 'trophy' as const,
  },
  {
    when: '2026',
    title: 'Organising team, Ideafusion 2026',
    text: 'Helped organise a national-level ideathon.',
    icon: 'team' as const,
  },
]

// The Contact section at the end of the page.
export const contact = {
  heading: 'Have an internship role in mind? Let’s talk.',
  text: 'I’m looking for a frontend or full-stack developer internship: remote, hybrid, or on-site in Hyderabad. Email is the quickest way to reach me, and my full resume is on LinkedIn.',
}
