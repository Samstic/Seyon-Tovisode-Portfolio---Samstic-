/**
 * Authoritative Contact Channels & Information for Seyon Tovisode.
 * 
 * Verified Real Channels:
 * - WhatsApp (Priority 01): https://wa.me/qr/GKM2HGLGBEUAI1
 * - Gmail (Priority 02): seyontovisode@gmail.com
 * - Instagram (Priority 03): https://www.instagram.com/samstic_tovis?stkn=MWpnamczem1wZ2pkdA==
 * - LinkedIn (Priority 04): https://www.linkedin.com/in/seyon-tovisode-86b499436?utm_source=share_via&utm_content=profile&utm_medium=member_android
 */

export interface ContactChannel {
  id: 'whatsapp' | 'email' | 'instagram' | 'linkedin';
  name: string;
  type: 'whatsapp' | 'email' | 'instagram' | 'linkedin';
  priority: number;
  priorityLabel: string;
  value: string;
  displayHandle: string;
  href: string;
  isExternal: boolean;
  statusNote: string;
  ariaLabel: string;
}

export interface ContactConfig {
  sectionLabel: string;
  headline: string;
  subheadline: string;
  availabilityBadge: string;
  primaryActionLabel: string;
  primaryEmail: string;
  channels: ContactChannel[];
  projectTypes: string[];
}

const WHATSAPP_PREFILLED_MSG = encodeURIComponent(
  "Hello Seyon, I came across your portfolio and I'd like to get in touch with you."
);

const EMAIL_SUBJECT = encodeURIComponent("Hello Seyon — Portfolio Enquiry");
const EMAIL_BODY = encodeURIComponent(
  "Hello Seyon,\n\nI came across your portfolio and I'd like to get in touch with you.\n\nThank you."
);

export const CONTACT_CONFIG: ContactConfig = {
  sectionLabel: '05 · CONTACT',
  headline: 'GET IN TOUCH',
  subheadline:
    'Available for select software engineering, interface design, and intelligent systems projects. Whether you have a specific build in mind or want to talk through an idea, feel free to reach out.',
  availabilityBadge: 'Available for Select Projects',
  primaryActionLabel: 'Send an Email',
  primaryEmail: 'seyontovisode@gmail.com',
  channels: [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      type: 'whatsapp',
      priority: 1,
      priorityLabel: 'Fastest Response',
      value: 'Direct WhatsApp contact',
      displayHandle: 'Direct Message',
      href: `https://wa.me/qr/GKM2HGLGBEUAI1?text=${WHATSAPP_PREFILLED_MSG}`,
      isExternal: true,
      statusNote: 'Direct message',
      ariaLabel: 'Contact Seyon on WhatsApp',
    },
    {
      id: 'email',
      name: 'Gmail',
      type: 'email',
      priority: 2,
      priorityLabel: 'Direct Inbox',
      value: 'seyontovisode@gmail.com',
      displayHandle: 'seyontovisode@gmail.com',
      href: `mailto:seyontovisode@gmail.com?subject=${EMAIL_SUBJECT}&body=${EMAIL_BODY}`,
      isExternal: false,
      statusNote: 'Project inquiries & notes',
      ariaLabel: 'Email Seyon',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      type: 'instagram',
      priority: 3,
      priorityLabel: 'Visuals & Design',
      value: '@samstic_tovis',
      displayHandle: '@samstic_tovis',
      href: 'https://www.instagram.com/samstic_tovis?stkn=MWpnamczem1wZ2pkdA==',
      isExternal: true,
      statusNote: 'Creative & design work',
      ariaLabel: "Visit Seyon's Instagram",
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      type: 'linkedin',
      priority: 4,
      priorityLabel: 'Professional Profile',
      value: 'Seyon Tovisode',
      displayHandle: 'Seyon Tovisode',
      href: 'https://www.linkedin.com/in/seyon-tovisode-86b499436?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      isExternal: true,
      statusNote: 'Professional network',
      ariaLabel: "Visit Seyon's LinkedIn",
    },
  ],
  projectTypes: [
    'Web Application / Platform',
    'Mobile Application',
    'Interface Design & System',
    'Applied AI Tool / Integration',
    'Interactive Web Experience',
  ],
};
