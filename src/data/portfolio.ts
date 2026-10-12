/**
 * Authoritative Personal Identity Profile for Seyon Tovisode.
 * Strictly adheres to user-supplied real identity assets and content.
 * 
 * Do not alter, exaggerate, or invent claims.
 */

export interface PersonalProfile {
  name: string;
  brandName: string;
  professionalTitles: readonly [
    'Full-Stack Software Engineer',
    'Digital Designer',
    'Creative Technologist'
  ];
  primaryTitle: string;
  portrait: {
    src: string;
    webpSrc?: string;
    pngSrc?: string;
    filename: string;
    localSrc: string;
    cloudSrc?: string;
    alt: string;
  };
  logo: {
    src: string;
    altSrc: string;
    alt: string;
  };
  aboutMe: {
    paragraph1: string;
    paragraph2: string;
    fullText: string;
  };
  availabilityStatus: string;
  primaryCta: string;
}

export const personalProfile: PersonalProfile = {
  name: 'Seyon Tovisode',
  brandName: 'SEYON TOVISODE',
  professionalTitles: [
    'Full-Stack Software Engineer',
    'Digital Designer',
    'Creative Technologist',
  ] as const,
  primaryTitle: 'Full-Stack Software Engineer · Digital Designer · Creative Technologist',
  portrait: {
    src: '/assets/IMG_20260909_210752.webp',
    webpSrc: '/assets/IMG_20260909_210752.webp',
    pngSrc: '/assets/IMG_20260909_210752.png',
    filename: 'IMG_20260909_210752.png',
    localSrc: '/assets/portrait.webp',
    cloudSrc: 'https://res.cloudinary.com/ihuroh0s/image/upload/f_auto,q_auto,w_800/v1791186425/IMG_20260909_210752_ysqmwk.png',
    alt: 'Seyon Tovisode — Full-Stack Software Engineer, Digital Designer, and Creative Technologist',
  },
  logo: {
    src: '/assets/logo.png',
    altSrc: '/assets/logo.jpg',
    alt: 'Seyon Tovisode Brand Insignia',
  },
  aboutMe: {
    paragraph1:
      'I design and engineer web applications, interactive software, and digital design systems. My focus is on how software feels in actual use: tactile micro-interactions, clean typographic hierarchy, and resilient engineering behind the glass.',
    paragraph2:
      'Rather than treating design and development as detached handoffs, I build across the entire stack—shaping the conceptual model, writing production TypeScript, and refining visual details until every interaction feels purposeful, responsive, and complete.',
    fullText:
      'I design and engineer web applications, interactive software, and digital design systems. My focus is on how software feels in actual use: tactile micro-interactions, clean typographic hierarchy, and resilient engineering behind the glass.\n\nRather than treating design and development as detached handoffs, I build across the entire stack—shaping the conceptual model, writing production TypeScript, and refining visual details until every interaction feels purposeful, responsive, and complete.',
  },
  availabilityStatus: 'Open for Select Projects & Roles',
  primaryCta: 'EXPLORE MY WORK',
};

export interface NavItem {
  label: string;
  id: string;
  badge?: string;
  status: 'active' | 'upcoming';
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'HOME',
    id: 'home',
    status: 'active',
    description: 'Introduction and background.',
  },
  {
    label: 'CAPABILITIES',
    id: 'capabilities',
    status: 'active',
    description: 'Graphic design, web design, brand identity, and UI/UX design disciplines.',
  },
  {
    label: 'WORK',
    id: 'work',
    status: 'active',
    description: 'Selected software applications and interactive work.',
  },
  {
    label: 'ABOUT',
    id: 'about',
    status: 'active',
    description: 'Personal background, perspective, and working philosophy.',
  },
  {
    label: 'PROCESS',
    id: 'process',
    status: 'active',
    description: 'How ideas move from initial intent to shipped software.',
  },
  {
    label: 'CONTACT',
    id: 'contact',
    status: 'active',
    description: 'Direct ways to get in touch.',
  },
];

// Re-export for clean component consumption
export const PERSONAL_DATA = {
  ...personalProfile,
  navItems: NAV_ITEMS,
};
