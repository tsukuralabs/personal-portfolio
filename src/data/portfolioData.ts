export interface ProjectLink {
  label: string
  href: string
}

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
  linkLabel?: string
  secondaryLink?: ProjectLink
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
    id: 'ai-chat-app',
    title: 'AI Chat App',
    tagline: 'Real-time messaging with group chats and Gemini AI.',
    headline:
      'Full-stack real-time messaging powered by Socket.io and Gemini AI.',
    description:
      'Supports direct and group conversations, S3 media uploads, JWT authentication, and scheduled chat archiving.',
    highlights: [
      'Real-time messaging & group chats via Socket.io',
      'Built-in Gemini AI assistant & S3 media uploads',
      'JWT authentication & automated chat archiving jobs',
    ],
    tags: ['React', 'TypeScript', 'Socket.io', 'Node.js'],
    image: '/images/project-ai-chat-app.jpg',
    link: 'https://github.com/tsukuralabs/ai-chat-app',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    tagline: 'Track expenses with AI insights, PDF parsing and payments.',
    headline:
      'Full-stack personal expense tracking with Gemini AI and PDF parsing.',
    description:
      'Built with React, Express, Sequelize, and MySQL featuring statement parsing, Cashfree payments, and spending leaderboards.',
    highlights: [
      'Gemini AI assistant & PDF statement parsing',
      'Cashfree payment integration & user leaderboard',
      'Express, Sequelize & MySQL backend with JWT auth',
    ],
    tags: ['React', 'Node.js', 'MySQL', 'Gemini AI'],
    image: '/images/project-expense-tracker.jpg',
    link: 'https://github.com/tsukuralabs/Expense-Tracking-App',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'buildershub-tech',
    title: 'BuildersHub Tech',
    tagline: 'All-in-one construction CRM, projects & sales platform.',
    headline:
      'Construction management software for contractors across web and iOS.',
    description:
      'Unifies lead tracking, project execution, estimates, invoicing, scheduling, client portals, and AI tools.',
    highlights: [
      'CRM, sales pipeline & client portal workflows',
      'Project tracking, scheduling & team communication',
      'Estimates, invoicing, payments & AI assistance',
    ],
    tags: ['Web', 'iOS', 'SaaS'],
    image: '/images/project-buildershub.jpg',
    link: 'https://www.buildershubtech.com/',
    linkLabel: 'Visit Website',
    secondaryLink: {
      label: 'App Store',
      href: 'https://apps.apple.com/ua/app/buildershub-tech/id6761206850',
    },
  },
  {
    id: 'portacourts',
    title: 'PortaCourts',
    tagline: 'Roll-out portable pickleball courts for home & events.',
    headline: 'E-commerce and rental storefront for portable pickleball courts.',
    description:
      'Showcases regulation roll-out court systems, custom event rentals, paddles, and accessories.',
    highlights: [
      'Regulation roll-out court catalog & sizing options',
      'Short- & long-term custom event rental flows',
      'Paddles, apparel & accessory storefront',
    ],
    tags: ['Web', 'E-commerce'],
    image: '/images/project-portacourts.jpg',
    link: 'https://www.portacourts.com/',
    linkLabel: 'Visit Website',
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
