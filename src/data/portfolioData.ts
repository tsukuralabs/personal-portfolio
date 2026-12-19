export interface ProjectItem {
  id: string
  title: string
  tagline: string
  headline: string
  description: string
  highlights: string[]
  tags: string[]
  image: string
  link: string
}

export interface JournalArticle {
  id: string
  title: string
  subtitle: string
  date: string
  image: string
  readTime: string
  excerpt: string
  content: string[]
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
] as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ridemates',
    title: 'RideMates',
    tagline: 'A community app for travelers, riders and explorers.',
    headline: 'A community app for travelers, riders and explorers.',
    description: 'Discover people, plan journeys and explore together.',
    highlights: [
      'Discover people & plan rides together',
      'Explore groups and events',
      'Connect. Travel. Share.',
    ],
    tags: ['React Native', 'TypeScript'],
    image: '/images/project-ridemates.jpg',
    link: 'https://github.com',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    tagline: 'Track, analyze and manage your daily expenses.',
    headline: 'Smart personal finance tracking and visual spending insights.',
    description:
      'Built for effortless daily expense logging, category analytics, and clear monthly budgeting.',
    highlights: [
      'Real-time spending breakdown & category charts',
      'Automated recurring bill & budget alerts',
      'Clean SQL-backed reporting & CSV export',
    ],
    tags: ['React', 'Node.js', 'MySQL'],
    image: '/images/project-expense-tracker.jpg',
    link: 'https://github.com',
  },
  {
    id: 'techelusive-studio',
    title: 'Techelusive Studio',
    tagline: 'Ideas. Products. Impact.',
    headline: 'Product engineering studio crafting modern web experiences.',
    description:
      'Designing and shipping fast, refined digital products from concept through production launch.',
    highlights: [
      'End-to-end design systems & frontend craft',
      'Performance-first Next.js & TypeScript architecture',
      'Rapid prototyping to scalable production apps',
    ],
    tags: ['Next.js', 'Tailwind', 'TS'],
    image: '/images/project-techelusive-studio.jpg',
    link: 'https://github.com',
  },
]

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'human-brain-decision-making',
    title: 'The Human Brain and Decision Making',
    subtitle: 'How our brain makes choices...',
    date: 'Dec 02, 2025',
    image: '/images/blog-brain.jpg',
    readTime: '5 min read',
    excerpt:
      'How cognitive heuristics, prediction loops, and uncertainty shape the choices we make when building complex systems.',
    content: [
      'Every piece of software is a reflection of human judgment under uncertainty. Long before we write our first function, our brains are running silent simulations—weighing trade-offs, predicting failure modes, and pruning branches.',
      'Understanding dual-process thinking helps engineers recognize when fast intuition speeds up architecture and when slow analytical verification prevents subtle distributed-system bugs.',
    ],
  },
  {
    id: 'what-i-learned-in-japan',
    title: 'What I Learned in Japan',
    subtitle: 'A journey of culture and code...',
    date: 'Nov 15, 2025',
    image: '/images/blog-japan.jpg',
    readTime: '4 min read',
    excerpt:
      'Notes on quiet precision, intentional craftsmanship, and why negative space matters as much in interfaces as in architecture.',
    content: [
      'Walking through misty temple courtyards at dawn teaches you something immediate about restraint. Nothing is ornamental without purpose; every timber joint and stone step earns its place.',
      'Bringing that mindset back to product engineering changed how I design systems—fewer moving parts, calmer surfaces, and deeper care for the details people feel before they notice.',
    ],
  },
  {
    id: 'why-i-love-building-things',
    title: 'Why I Love Building Things',
    subtitle: 'Because it feels right...',
    date: 'Nov 01, 2025',
    image: '/images/blog-code.jpg',
    readTime: '3 min read',
    excerpt:
      'From late-night prototypes to production infrastructure, turning an abstract idea into something tangible remains endlessly magnetic.',
    content: [
      'There is a singular moment in every build when static lines of code suddenly respond like a living system. That transition—from thought to interactive reality—is what keeps curiosity alive.',
      'Whether it is a mobile community app, a robotics simulation, or an expressive interface, the joy lies equally in exploring the unknown and refining the craft.',
    ],
  },
]
