/**
 * Authoritative Capabilities and Technology Data Architecture.
 * Strictly adheres to verified candidate list and professional positioning.
 * No invented claims, fake percentages, or unverified project-tech linkages.
 */

export interface ProjectReference {
  id: string;
  name: string;
  url: string;
  status: 'active' | 'upcoming-milestone';
  verifiedTechnologiesNote?: string;
}

export const VERIFIED_PORTFOLIO_PROJECTS: ProjectReference[] = [
  {
    id: 'phynies-kitchen',
    name: "Phynie's Kitchen",
    url: 'https://phynieskitchen.netlify.app/',
    status: 'active',
    verifiedTechnologiesNote: 'Specific technology association pending confirmation in Projects milestone',
  },
  {
    id: 'art-gallery',
    name: 'Art Gallery',
    url: 'https://artgalleryviewer.lovable.app',
    status: 'active',
    verifiedTechnologiesNote: 'Specific technology association pending confirmation in Projects milestone',
  },
  {
    id: 'vision-context-ai',
    name: 'VisionContext AI',
    url: 'https://vision-detective-engine.lovable.app',
    status: 'active',
    verifiedTechnologiesNote: 'Specific technology association pending confirmation in Projects milestone',
  },
  {
    id: 'eden-bible',
    name: 'Eden Bible',
    url: 'https://eden-bible.lovable.app',
    status: 'active',
    verifiedTechnologiesNote: 'Specific technology association pending confirmation in Projects milestone',
  },
];

export interface Capability {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  associatedTechIds: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'full-stack-engineering',
    name: 'Full-Stack Software Engineering',
    subtitle: 'Frontend to Backend',
    description:
      'Building end-to-end web applications with clean React and Next.js frontends, modular server endpoints, and reliable database architectures.',
    focusAreas: ['Application Logic', 'Full-Stack Architecture', 'Component Hierarchies', 'Data Integration'],
    associatedTechIds: ['react', 'nextjs', 'python', 'supabase', 'git', 'docker'],
  },
  {
    id: 'web-development',
    name: 'Web Development',
    subtitle: 'Performant, Accessible Web',
    description:
      'Writing semantic HTML, modern CSS, and lightweight JavaScript. Focused on fast initial load times, smooth scrolling, and accessible navigation.',
    focusAreas: ['Semantic Web Standards', 'Responsive Layout Systems', 'DOM & Event Mechanics', 'Edge Deployment'],
    associatedTechIds: ['html', 'css', 'javascript', 'react', 'nextjs', 'vercel'],
  },
  {
    id: 'digital-design',
    name: 'Digital & UI/UX Design',
    subtitle: 'Typography & Visual Systems',
    description:
      'Designing high-contrast dark themes, intentional typographic scales, and consistent spacing systems that keep interfaces readable and calm.',
    focusAreas: ['Design Systems', 'Dark-Mode Systems', 'Typography & Rhythm', 'Spatial Layout'],
    associatedTechIds: ['html', 'css', 'javascript'],
  },
  {
    id: 'creative-technology',
    name: 'Creative Technology',
    subtitle: 'Interaction Physics & Motion',
    description:
      'Bringing interfaces to life with purposeful motion—smooth hover cues, physics-inspired scroll reveals, and canvas details that reward curiosity.',
    focusAreas: ['Interactive Mechanics', 'Tactile Motion Physics', 'Sensory Interfaces', 'Generative Media'],
    associatedTechIds: ['javascript', 'react', 'python'],
  },
  {
    id: 'ai-digital-experiences',
    name: 'AI & Intelligent Systems',
    subtitle: 'Practical Model Integration',
    description:
      'Connecting computer vision models, LLM APIs, and intelligent data pipelines directly into functional web tools without unnecessary friction.',
    focusAreas: ['Model Integration', 'Algorithmic Workflows', 'Dynamic Interfaces', 'Intelligent Pipelines'],
    associatedTechIds: ['python', 'supabase', 'vercel', 'nextjs'],
  },
];

export interface Technology {
  id: string;
  name: string;
  category: 'Frontend & UI' | 'Languages & Full-Stack' | 'Data & Platform' | 'DevOps & Tooling';
  description: string;
  symbol: string;
  svgPath: string;
  viewBox?: string;
  relatedProjects: ProjectReference[];
}

export const CANDIDATE_TECHNOLOGIES: Technology[] = [
  {
    id: 'html',
    name: 'HTML5',
    category: 'Frontend & UI',
    description: 'Semantic markup architecture, accessible document structure, and modern web standards foundation.',
    symbol: 'HTML',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 2L3 5l1.6 15L12 22l7.4-2L21 5l-9-3zm6.1 4.7l-.3 3.3H8.3l.2 2h9l-.6 6-4.9 1.4-4.9-1.4-.3-3.7h2.2l.2 1.8 2.8.8 2.8-.8.3-3.1H7.8L7.1 6.7h11z',
    relatedProjects: [],
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Frontend & UI',
    description: 'Modern stylesheet architecture, responsive grid algorithms, flexbox layouts, and custom design tokens.',
    symbol: 'CSS',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 2L3 5l1.6 15L12 22l7.4-2L21 5l-9-3zm6 4.7l-1.3 12.6L12 20.6l-4.7-1.3L6 6.7h12zm-2.3 2.1H8.1l.2 2h5.5l-.2 2.1-1.6.4-1.6-.4-.1-1.2H8.3l.2 2.7 3.5 1 3.5-1 .5-4.5.2-1.1h-8',
    relatedProjects: [],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages & Full-Stack',
    description: 'Core dynamic programming language powering reactive state, asynchronous pipelines, and browser interaction.',
    symbol: 'JS',
    viewBox: '0 0 24 24',
    svgPath:
      'M3 3h18v18H3V3zm10.7 13.9c.7 1.1 1.7 1.8 3.2 1.8 1.4 0 2.3-.7 2.3-1.7 0-1.2-.9-1.6-2.5-2.3l-.8-.3c-2.3-1-3.8-2.3-3.8-5 0-2.5 1.9-4.4 4.8-4.4 2.1 0 3.6.7 4.6 2.5l-2.4 1.5c-.5-.9-1.2-1.3-2.2-1.3-1 0-1.7.6-1.7 1.4 0 1 .7 1.4 2.1 2l.8.3c2.7 1.1 4.2 2.4 4.2 5.3 0 3-2.3 4.7-5.5 4.7-3.1 0-4.9-1.5-5.8-3.3l2.7-1.2zm-7.4.2c.4.8.9 1.4 1.8 1.4 1 0 1.5-.5 1.5-2.2v-7.9h3.1v8c0 3.2-1.8 4.6-4.4 4.6-2.3 0-3.7-1.2-4.4-2.7l2.4-1.2z',
    relatedProjects: [],
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend & UI',
    description: 'Component-driven user interface architecture, reactive state hooks, and declarative DOM reconciliation.',
    symbol: 'React',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm0-7.5C6.5 2 2 4.2 2 7c0 2.2 2.9 4.1 7.1 4.7-1.4 1.4-2.3 3.1-2.3 4.8 0 3.7 4 6.5 9 6.5 5 0 9-2.8 9-6.5 0-1.7-.9-3.4-2.3-4.8 4.2-.6 7.1-2.5 7.1-4.7 0-2.8-4.5-5-9.9-5zM12 3.8c4.6 0 8.1 1.7 8.1 3.2s-3.5 3.2-8.1 3.2S3.9 8.5 3.9 7s3.5-3.2 8.1-3.2z',
    relatedProjects: [],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Languages & Full-Stack',
    description: 'Production React framework offering server-side rendering, hybrid static generation, and edge API routing.',
    symbol: 'Next',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.7 14.5l-5.4-7.2v7.2H8.5V7.5h2.1l5.4 7.2V7.5h1.8v9h-2.1z',
    relatedProjects: [],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages & Full-Stack',
    description: 'High-level programming language applied for backend computation, data processing, and AI system scripts.',
    symbol: 'Py',
    viewBox: '0 0 24 24',
    svgPath:
      'M11.9 2c-3.1 0-4.9.4-4.9 2.5v1.9h5v.6H4.8C2.7 7 2 8.8 2 11.9c0 3.2.7 4.9 2.8 4.9h1.7v-2.3c0-2.2 1.9-4.1 4.1-4.1h5.3v-.6H12V7.1h4.9c2.1 0 3.8-1.7 3.8-3.8 0-1.1-.9-1.3-3.8-1.3h-5zm-1.8 1.4a.8.8 0 110 1.6.8.8 0 010-1.6zm2 18.6c3.1 0 4.9-.4 4.9-2.5v-1.9h-5v-.6h7.2c2.1 0 2.8-1.8 2.8-4.9 0-3.2-.7-4.9-2.8-4.9h-1.7v2.3c0 2.2-1.9 4.1-4.1 4.1H8.1v.6H12v2.7H7.1c-2.1 0-3.8 1.7-3.8 3.8 0 1.1.9 1.3 3.8 1.3h4.9zm1.8-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z',
    relatedProjects: [],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'DevOps & Tooling',
    description: 'Distributed version control system ensuring cryptographic code history integrity and branching models.',
    symbol: 'Git',
    viewBox: '0 0 24 24',
    svgPath:
      'M21.7 10.7l-8.4-8.4c-.8-.8-2.2-.8-3 0L8.6 4l3.8 3.8c.8-.3 1.8-.1 2.4.6.7.7.8 1.7.5 2.5l3.6 3.6c.8-.3 1.8-.1 2.5.5.9.9.9 2.5 0 3.4s-2.5.9-3.4 0c-.7-.7-.9-1.8-.5-2.6l-3.4-3.4v4.7c.3.2.6.5.7.8.6 1 .3 2.3-.7 2.9-1 .6-2.3.3-2.9-.7-.6-1-.3-2.3.7-2.9.4-.2.8-.3 1.2-.3v-5c-.4 0-.8-.1-1.2-.3-.8-.5-1.1-1.5-.9-2.4L7 6.4 2.3 11c-.8.8-.8 2.2 0 3l8.4 8.4c.8.8 2.2.8 3 0l8-8c.8-.8.8-2.1 0-2.9z',
    relatedProjects: [],
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'DevOps & Tooling',
    description: 'Containerized deployment infrastructure ensuring deterministic application environments and microservices.',
    symbol: 'Docker',
    viewBox: '0 0 24 24',
    svgPath:
      'M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185zm-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.186.185.186zm0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186zm-2.954 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H8.075a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186zm0 2.714h2.119a.186.186 0 00.185-.185V9.006a.185.185 0 00-.185-.186H8.075a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H5.12a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954 0h2.119a.186.186 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.166a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zM23.953 11.93c-.45-.306-1.42-.424-2.223-.153-.16-.39-.413-.74-.753-1.026-.525-.444-1.23-.623-1.956-.493-.058-.008-.118-.013-.178-.013a3.52 3.52 0 00-.811.096l-.328.082-.09-.326c-.347-1.258-1.52-2.14-2.853-2.14h-.233V6.103c0-.986-.8-1.787-1.787-1.787h-2.118a1.79 1.79 0 00-1.787 1.787v1.853h-.33c-.988 0-1.788.8-1.788 1.787v1.854H6.55c-.987 0-1.787.8-1.787 1.786v.233c-1.332 0-2.505.882-2.853 2.14l-.09.326-.328-.082a3.535 3.535 0 00-.811-.096c-.06 0-.12.005-.178.013-.726-.13-1.43.05-1.956.493-.34.286-.593.636-.753 1.026-.803-.27-1.773-.153-2.223.153A2.84 2.84 0 000 13.987c0 4.957 4.018 8.975 8.975 8.975h6.05c4.957 0 8.975-4.018 8.975-8.975 0-.79-.314-1.547-.847-2.057z',
    relatedProjects: [],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Data & Platform',
    description: 'PostgreSQL database backend architecture, vector embeddings, instant APIs, and managed data storage.',
    symbol: 'Supa',
    viewBox: '0 0 24 24',
    svgPath:
      'M11.9 1.5L3.4 12.3c-.4.5-.1 1.3.6 1.3h6.9L8.7 22.5c-.3.7.6 1.2 1.1.6l8.8-10.8c.4-.5.1-1.3-.6-1.3h-6.9l2.2-8.9c.3-.7-.6-1.2-1.4-.6z',
    relatedProjects: [],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'DevOps & Tooling',
    description: 'Global edge network delivery platform, serverless compute execution, and CI/CD deployment infrastructure.',
    symbol: 'Vercel',
    viewBox: '0 0 24 24',
    svgPath: 'M12 2L2 20h20L12 2z',
    relatedProjects: [],
  },
];
