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
  category: 'design' | 'engineering';
  description: string;
  focusAreas: string[];
  associatedTechIds: string[];
}

export const CAPABILITIES: Capability[] = [
  // DESIGN SERVICES (Ordered: Graphic Design, Web Design, Brand Identity Design, UI/UX Design)
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    subtitle: 'Visual Communication & Composition',
    category: 'design',
    description:
      'Creating visually engaging designs that communicate ideas clearly and help brands connect with their audiences. This includes promotional graphics, social media designs, posters, digital marketing materials, and other visual communication assets.',
    focusAreas: [
      'Social media graphics',
      'Promotional and advertising designs',
      'Posters and digital graphics',
      'Marketing and communication materials',
      'Visual composition and typography',
    ],
    associatedTechIds: ['css', 'html'],
  },
  {
    id: 'web-design',
    name: 'Web Design',
    subtitle: 'Responsive Layouts & Interfaces',
    category: 'design',
    description:
      'Designing modern, responsive websites with clear layouts, thoughtful typography, and visually engaging interfaces. The focus is on creating polished digital experiences that work well across desktop, tablet, and mobile devices.',
    focusAreas: [
      'Website layout and composition',
      'Responsive design',
      'Visual hierarchy and typography',
      'Website styling and consistency',
      'Interactive visual elements',
    ],
    associatedTechIds: ['html', 'css', 'javascript', 'react'],
  },
  {
    id: 'brand-identity-design',
    name: 'Brand Identity Design',
    subtitle: 'Visual Identity Systems',
    category: 'design',
    description:
      'Developing cohesive visual identities that give brands a recognisable and consistent appearance. This involves creating visual elements that work together across digital platforms and other brand touchpoints.',
    focusAreas: [
      'Logo design',
      'Colour palette development',
      'Typography selection',
      'Visual identity systems',
      'Brand assets and consistency',
    ],
    associatedTechIds: ['css', 'html'],
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    subtitle: 'Intuitive Interfaces & Experiences',
    category: 'design',
    description:
      'Designing intuitive interfaces and user experiences for websites and digital applications. The goal is to make digital products visually consistent, easy to navigate, and comfortable to use.',
    focusAreas: [
      'User interface design',
      'Page and screen layouts',
      'Navigation and interaction patterns',
      'Usability and visual consistency',
      'Responsive interface design',
    ],
    associatedTechIds: ['html', 'css', 'javascript', 'react'],
  },

  // ENGINEERING & TECHNOLOGY CAPABILITIES (Original services preserved)
  {
    id: 'full-stack-engineering',
    name: 'Full-Stack Software Engineering',
    subtitle: 'Frontend to Backend',
    category: 'engineering',
    description:
      'Building end-to-end web applications with clean React and Next.js frontends, modular server endpoints, and reliable database architectures.',
    focusAreas: ['Application Logic', 'Full-Stack Architecture', 'Component Hierarchies', 'Data Integration'],
    associatedTechIds: ['react', 'nextjs', 'python', 'supabase', 'git', 'docker'],
  },
  {
    id: 'web-development',
    name: 'Web Development',
    subtitle: 'Performant, Accessible Web',
    category: 'engineering',
    description:
      'Writing semantic HTML, modern CSS, and lightweight JavaScript. Focused on fast initial load times, smooth scrolling, and accessible navigation.',
    focusAreas: ['Semantic Web Standards', 'Responsive Layout Systems', 'DOM & Event Mechanics', 'Edge Deployment'],
    associatedTechIds: ['html', 'css', 'javascript', 'react', 'nextjs', 'vercel'],
  },
  {
    id: 'creative-technology',
    name: 'Creative Technology',
    subtitle: 'Interaction Physics & Motion',
    category: 'engineering',
    description:
      'Bringing interfaces to life with purposeful motion—smooth hover cues, physics-inspired scroll reveals, and canvas details that reward curiosity.',
    focusAreas: ['Interactive Mechanics', 'Tactile Motion Physics', 'Sensory Interfaces', 'Generative Media'],
    associatedTechIds: ['javascript', 'react', 'python'],
  },
  {
    id: 'ai-digital-experiences',
    name: 'AI & Intelligent Systems',
    subtitle: 'Practical Model Integration',
    category: 'engineering',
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
      'M12 2L3 5l1.6 15L12 22l7.4-2L21 5l-9-3zm6 4.7l-1.3 12.6L12 20.6l-4.7-1.3L6 6.7h12zm-2.3 2.1H8.1l.2 2h5.5l-.2 2.1-1.6.4-1.6-.4-.1-1.2H8.3l.2 2.7 3.5 1 3.5-1 .5-4.5.2-1.1z',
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
      'M12 9.86a2.14 2.14 0 1 0 0 4.28 2.14 2.14 0 0 0 0-4.28zm10.6 2.14c0-1.67-1.73-3.17-4.41-4.13.48-2.81.07-5.02-1.36-5.85-.46-.26-.98-.39-1.56-.39-1.08 0-2.28.43-3.48 1.2C10.59 2.06 9.39 1.63 8.31 1.63c-.58 0-1.1.13-1.56.39-1.43.83-1.84 3.04-1.36 5.85C2.71 8.83.98 10.33.98 12s1.73 3.17 4.41 4.13c-.48 2.81-.07 5.02 1.36 5.85.46.26.98.39 1.56.39 1.08 0 2.28-.43 3.48-1.2 1.2.77 2.4 1.2 3.48 1.2.58 0 1.1-.13 1.56-.39 1.43-.83 1.84-3.04 1.36-5.85 2.68-.96 4.41-2.46 4.41-4.13zm-6.4-9.03c.88.51 1.21 2.18.88 4.49a16.8 16.8 0 0 0-2.99-.6 17 17 0 0 0-1.85-2.61c1.13-.76 2.27-1.22 3.15-1.22.3 0 .58.06.81.19zm-3.04 5.79c.42.59.82 1.21 1.19 1.86.37.65.69 1.3.96 1.94-.27.64-.59 1.29-.96 1.94-.37.65-.77 1.27-1.19 1.86-.78.08-1.58.12-2.37.12s-1.59-.04-2.37-.12a16.8 16.8 0 0 1-1.19-1.86 16.8 16.8 0 0 1-.96-1.94c.27-.64.59-1.29.96-1.94.37-.65.77-1.27 1.19-1.86.78-.08 1.58-.12 2.37-.12s1.59.04 2.37.12zm-5.77-5.79c.23-.13.51-.19.81-.19.88 0 2.02.46 3.15 1.22a17 17 0 0 0-1.85 2.61c-1.06.14-2.06.35-2.99.6-.33-2.31 0-3.98.88-4.49zm-1.92 12.6C3.41 14.57 2.28 13.3 2.28 12s1.13-2.57 3.19-3.43c.23 1.07.56 2.18.97 3.29-.41 1.11-.74 2.22-.97 3.29zm1.92 5.46c-.88-.51-1.21-2.18-.88-4.49.93.25 1.93.46 2.99.6.56.92 1.18 1.79 1.85 2.61-1.13.76-2.27 1.22-3.15 1.22-.3 0-.58-.06-.81-.19zm8.81 0c-.23.13-.51.19-.81.19-.88 0-2.02-.46-3.15-1.22a17 17 0 0 0 1.85-2.61c1.06-.14 2.06-.35 2.99-.6.33 2.31 0 3.98-.88 4.49zm2.33-5.46c-.23-1.07-.56-2.18-.97-3.29.41-1.11.74-2.22.97-3.29 2.06.86 3.19 2.13 3.19 3.43s-1.13 2.57-3.19 3.43z',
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

export type DesignToolCategory = 'Graphic Design' | 'UI/UX & Web Design' | 'Research & Inspiration';

export interface DesignTool {
  id: string;
  name: string;
  category: DesignToolCategory;
  badge: string;
  description: string;
  svgPath: string;
  viewBox?: string;
  roleNote: string;
  platformType?: string;
}

export const DESIGN_TOOLS: DesignTool[] = [
  // GRAPHIC DESIGN TOOLS
  {
    id: 'coreldraw',
    name: 'CorelDRAW',
    category: 'Graphic Design',
    badge: 'Vector & Print',
    roleNote: 'Vector Graphics & Layout',
    description:
      'Vector design and layout work for logos, illustrations, promotional materials, and print-ready graphics.',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 2C7.58 2 4 5.58 4 10c0 3.1 1.76 5.8 4.35 7.14L8 20h8l-.35-2.86C18.24 15.8 20 13.1 20 10c0-4.42-3.58-8-8-8zm-1.5 17h3v1.5h-3V19zm1.5-15.5c3.58 0 6.5 2.92 6.5 6.5 0 2.5-1.42 4.68-3.51 5.77l-.49.25.32 2.48H9.68l.32-2.48-.49-.25C7.42 14.68 6 12.5 6 10c0-3.58 2.92-6.5 6.5-6.5zm-3.5 6.5c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5z',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Graphic Design',
    badge: 'Digital & Social',
    roleNote: 'Digital Visual Assets',
    description:
      'Creating social media designs, promotional graphics, presentations, and other digital visual content.',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.96 14.77c-2.39.09-4.38-1.55-4.49-3.76-.11-2.22 1.68-4.14 4.07-4.23 1.49-.06 2.82.68 3.44 1.83l-1.64.95c-.38-.68-1.11-1.07-1.89-1.04-1.35.05-2.36 1.15-2.29 2.47.07 1.3 1.22 2.29 2.57 2.24.96-.04 1.76-.64 2.05-1.49l1.71.69c-.64 1.46-1.99 2.29-3.53 2.34z',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    category: 'Graphic Design',
    badge: 'Raster & Editing',
    roleNote: 'Image Editing & Raster Graphics',
    description:
      'Professional image editing, raster graphics, photo manipulation, texture compositing, and visual artwork preparation.',
    viewBox: '0 0 24 24',
    svgPath:
      'M0 0v24h24V0H0zm9.646 13.918c-.46 0-.877-.076-1.25-.23a2.31 2.31 0 0 1-.926-.684v3.834H5.652V7.162h3.518c1.34 0 2.383.336 3.125 1.008.742.672 1.113 1.625 1.113 2.859 0 1.25-.375 2.219-1.125 2.906-.75.688-1.625.983-2.637.983zm6.305 2.92c-.883 0-1.637-.176-2.262-.527l.633-1.617c.563.305 1.18.457 1.852.457.515 0 .914-.102 1.195-.305.281-.203.422-.492.422-.867 0-.305-.102-.555-.305-.75-.203-.195-.57-.398-1.102-.609-.851-.34-1.465-.73-1.84-1.172-.375-.441-.562-1.023-.562-1.746 0-.961.363-1.727 1.09-2.297.726-.57 1.68-.855 2.859-.855.773 0 1.488.145 2.145.434l-.621 1.629c-.563-.258-1.125-.387-1.688-.387-.492 0-.875.102-1.148.305-.273.203-.41.48-.41.832 0 .281.109.52.328.715.219.195.617.41 1.195.645.852.344 1.469.738 1.852 1.184.383.445.574 1.02.574 1.723 0 .984-.367 1.766-1.102 2.344-.734.578-1.758.867-3.066.867zM9.54 9.072H7.47v2.965h2.07c.574 0 1.008-.14 1.301-.422.293-.281.44-.707.44-1.277 0-.469-.14-.836-.422-1.102-.281-.265-.66-.164-1.319-.164z',
  },

  // UI/UX & WEB DESIGN
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI/UX & Web Design',
    badge: 'Interface & Prototype',
    roleNote: 'UI/UX & Interactive Design',
    description:
      'Designing modern website interfaces, mobile application UI/UX flows, scalable design systems, and interactive prototypes.',
    viewBox: '0 0 24 24',
    svgPath:
      'M8 24a4 4 0 0 1-4-4 4 4 0 0 1 4-4h4v4a4 4 0 0 1-4 4zM4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4zm0-8a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4zm8 0h4a4 4 0 0 1 4 4 4 4 0 0 1-4 4h-4V0zm4 8a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z',
  },

  // RESEARCH & INSPIRATION PLATFORMS
  {
    id: 'pinterest',
    name: 'Pinterest',
    category: 'Research & Inspiration',
    badge: 'Visual Research',
    roleNote: 'Research & Inspiration Platform',
    platformType: 'Visual Research Platform',
    description:
      'Exploring visual references, researching design directions, collecting inspiration, and developing creative ideas before starting a project.',
    viewBox: '0 0 24 24',
    svgPath:
      'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12.004-5.379 12.004-12.004C24.01 5.367 18.644 0 12.017 0z',
  },
  {
    id: 'behance',
    name: 'Behance',
    category: 'Research & Inspiration',
    badge: 'Portfolio Benchmark',
    roleNote: 'Portfolio Research & References',
    platformType: 'Creative Showcase Platform',
    description:
      'Exploring curated global design showcases, professional portfolio case studies, and brand system references.',
    viewBox: '0 0 24 24',
    svgPath:
      'M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.666 0-5.5-2.583-5.5-5.5 0-3.354 2.146-5.5 5.5-5.5 3.375 0 5.094 2.375 5.094 5.375 0 .427-.042.802-.094 1.125h-8.5c.083 1.833 1.208 3 3.5 3 1.5 0 2.5-.75 2.875-1.5h1.851zm-7.646-3.5h6.5c-.125-1.5-1.125-2.5-3.125-2.5-2 0-3.125 1-3.375 2.5zm-9.08-4.5c1.479 0 2.5.708 2.5 2.125 0 .938-.479 1.646-1.292 1.958 1.063.313 1.792 1.146 1.792 2.375 0 1.792-1.375 2.542-3.146 2.542h-6.845v-9h6.991zm-4.991 3.5h4.5c.708 0 1.208-.375 1.208-1 0-.667-.5-1-1.208-1h-4.5v2zm0 3.5h4.625c.875 0 1.375-.375 1.375-1.125 0-.708-.5-1.125-1.375-1.125h-4.625v2.25z',
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    category: 'Research & Inspiration',
    badge: 'Interface Trends',
    roleNote: 'Interface Inspiration & Exploration',
    platformType: 'Design Discovery Platform',
    description:
      'Interface inspiration, micro-interaction scouting, creative color palettes, and visual design trend exploration.',
    viewBox: '0 0 24 24',
    svgPath:
      'M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm9.89 10.94a10.02 10.02 0 0 1-5.188 6.444c-.382-.777-.828-1.574-1.34-2.385 3.125-1.218 5.67-1.353 6.528-1.379.006-.062.012-.124.012-.187 0-.853-.153-1.67-.432-2.43.143-.021.284-.042.42-.063zm-7.062 7.842a9.98 9.98 0 0 1-2.828.406c-3.473 0-6.523-1.782-8.307-4.496.342-.047 2.47-.32 4.908-.32 1.332 0 2.825.078 4.394.238.643 1.246 1.229 2.656 1.833 4.172zm-8.835-5.946c-.02-.276-.034-.555-.034-.836 0-2.348.813-4.512 2.176-6.223.23.367.478.74.743 1.118-2.073 2.37-2.885 5.941-2.885 5.941zm3.896-7.854c1.47-1.328 3.413-2.146 5.551-2.146 1.487 0 2.88.396 4.086 1.086-.723 1.156-1.92 2.766-3.486 4.708-2.227-.852-4.48-1.688-6.151-2.148v-.006c0-.501-.004-.997-.004-1.494zm5.021 7.218c-1.458-.15-2.868-.222-4.14-.222-1.996 0-3.693.189-4.225.26-.064-.426-.1-.861-.1-1.306 0-1.84.58-3.548 1.569-4.957 1.558.435 3.66 1.218 5.766 2.018-.737 1.344-1.378 2.784-1.87 4.207zm1.884 1.21c.491.776.917 1.536 1.278 2.274-2.164.733-4.133 1.059-5.498 1.189-.575-1.428-1.129-2.753-1.734-3.926 1.258-.138 2.628-.211 4.053-.211 1.002 0 1.905.026 2.701.074.45-.198.887-.417 1.306-.653l-.106 1.253z',
  },
];
