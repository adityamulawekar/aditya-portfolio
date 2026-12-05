import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Menu,
  X,
  MapPin,
  Phone,
  ShieldAlert,
  Mic,
  Navigation,
  CheckCircle2,
  FileCode2,
  Search,
  FolderTree,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Award,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Command,
  Lock,
} from 'lucide-react';

// ============================================================================
// 1. DATA & CONTENT (RESUME + BEHANCE + NDA-SAFE RECRUITER NARRATIVES)
// ============================================================================

const CONTACT = {
  name: 'Aditya Ravindra Mulawekar',
  shortName: 'Aditya Mulawekar',
  email: 'amulawekar@gmail.com',
  phone: '+91 8788694454',
  location: 'Pune, Maharashtra, India',
  locationShort: 'Pune, India',
  linkedin: 'https://www.linkedin.com/in/aditya-mulawekar-790023220',
  behance: 'https://www.behance.net/adityamulawekar',
  resumeUrl:
    'https://drive.google.com/file/d/1zOi81dLUYwh08kedQO2_tPYPqg-2NZAM/view?usp=sharing',
};

const NAV_LINKS = [
  { label: 'Works', href: '#works' },
  { label: 'Archive', href: '#archive' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const FEATURED_CASE_STUDIES = [
  {
    id: 'xmlshift',
    signalTag: 'End-to-End B2B SaaS · Flagship',
    title: 'XmlShift — Enterprise B2B SaaS DITA Migration',
    role: 'Sole UI/UX Designer · Research, IA, Pipeline UX, Design System',
    summary:
      'Technical writers faced a fragmented, black-box pipeline when converting HTML and DOCX files into DITA XML. I designed a single-click automated pipeline with real-time 4-stage visibility.',
    bgHex: '#12398A',
    borderClass: 'border-white/15',
    stickyTop: 'lg:top-[84px]',
    behanceUrl:
      'https://www.behance.net/gallery/258050741/XmlShift-Enterprise-B2B-SaaS-Workflow',
    isConfidential: false,
    metrics: [
      { value: '-75%', label: 'Migration steps' },
      { value: '-25%', label: 'Onboarding time' },
      { value: '4-stage', label: 'Live visibility' },
    ],
    deepDive: {
      problem:
        'Enterprise technical writers migrating legacy HTML and DOCX documentation into DITA XML had to stitch together manual validation scripts and opaque batch uploads. When a conversion failed, users had no visibility into which stage broke or why, driving high onboarding friction and support tickets.',
      ownership:
        'Sole UI/UX Designer at Metapercept Technology Services. Owned end-to-end UX research, task analysis, user journey mapping, information architecture, interactive Figma prototyping, and component handoff for the engineering team.',
      processAndTradeoffs:
        'Early wireframes exposed raw XML parser logs directly in the main workspace, which overwhelmed non-technical writers during usability checks. I made the trade-off to abstract the pipeline into 4 scannable stages (Upload, Preflight, Post-flight, Enrichment) with plain-language status messages and an optional expandable XML output drawer for power users.',
      result: [
        '75% reduction in manual migration steps through a single-click automated pipeline.',
        '25% faster user onboarding validated through task-analysis walkthroughs.',
        'Eliminated the black-box conversion experience with real-time granular status visibility.',
      ],
    },
  },
  {
    id: 'safety-ux',
    signalTag: 'Research-Driven Concept',
    title: 'Women Ride-Hailing Safety UX',
    role: 'Product Designer · User Interviews, Journey Mapping, Emergency Flows',
    summary:
      'Late-night riders lacked fast, low-friction ways to escalate emergencies without navigating multiple screens. I designed a calm, high-contrast safety cockpit with 1-tap 112 dispatch and voice SOS.',
    bgHex: '#B84315',
    borderClass: 'border-white/15',
    stickyTop: 'lg:top-[104px]',
    behanceUrl:
      'https://www.behance.net/gallery/253378991/Women-Ride-Hailing-Safety-UX',
    isConfidential: false,
    metrics: [
      { value: '1-tap', label: '112 dispatch' },
      { value: 'Voice', label: 'SOS trigger' },
      { value: 'Live', label: 'Route guardian' },
    ],
    deepDive: {
      problem:
        'Existing ride-hailing apps bury emergency tools behind hamburger menus or require multi-step confirmations, making them unusable during high-stress late-night commutes when a rider may not be able to look closely at their screen.',
      ownership:
        'Independent Product Designer. Conducted user interviews, mapped late-night ride anxiety journeys, and designed the end-to-end mobile safety cockpit and emergency escalation prototypes.',
      processAndTradeoffs:
        'An early concept placed a persistent full-width red SOS bar at the bottom of the screen, which testers felt triggered false-positive anxiety and accidental taps. I redesigned it into a calm, high-contrast safety drawer paired with hands-free Voice SOS and an explicit 1-tap 112 Emergency Card preview.',
      result: [
        '1-tap 112 emergency dispatch bundling live GPS, vehicle plate, and audio streaming.',
        'Hands-free Voice SOS trigger for moments when physical phone interaction is unsafe.',
        'Automated route-deviation alerts shared live with trusted contacts.',
      ],
    },
  },
  {
    id: 'presto',
    signalTag: 'Targeted UX Redesign',
    title: "Redesigning Presto's Assistant Page",
    role: 'UI/UX Designer · Heuristic Audit, Visual Hierarchy, Responsive Redesign',
    summary:
      'Users struggled with visual noise and buried actions on the legacy assistant workspace. I restructured the hierarchy around clear prompt intents, scannable response blocks, and a mobile-first layout.',
    bgHex: '#181A20',
    borderClass: 'border-[#2A2D37]',
    stickyTop: 'lg:top-[124px]',
    behanceUrl:
      'https://www.behance.net/gallery/229306239/Redesigning-Prestos-Assistant-Page',
    isConfidential: false,
    metrics: [
      { value: 'Clear', label: 'Task hierarchy' },
      { value: 'Lower', label: 'Cognitive load' },
      { value: 'Mobile', label: 'First layout' },
    ],
    deepDive: {
      problem:
        "Presto's legacy assistant page suffered from competing toolbars, low-contrast secondary labels (2.8:1), and unstructured walls of text, making it difficult for users to discover primary prompt actions or scan AI outputs quickly.",
      ownership:
        'UI/UX Designer. Conducted a heuristic audit of the existing assistant workspace, redefined visual hierarchy and typography tokens, and delivered responsive desktop and mobile screens.',
      processAndTradeoffs:
        'Rather than keeping every legacy toolbar control visible simultaneously, I consolidated secondary utilities into a command-palette pattern (⌘K) and elevated structured action summaries. This traded one-click access to rarely used settings for a calmer primary reading and prompting flow.',
      result: [
        'Clearer task hierarchy with keyboard-first command discovery (⌘K).',
        'Reduced cognitive load via grouped response blocks and direct copy actions.',
        'WCAG AA contrast compliance (12.6:1 primary text) across responsive breakpoints.',
      ],
    },
  },
  {
    id: 'docmanager',
    signalTag: 'Enterprise NDA · Accessibility & Design System',
    title: 'DocManager & Enterprise AI Product Suite',
    role: 'UI/UX Designer · IA Overhaul, WCAG 2.1 AA Audit, Figma Component Library',
    summary:
      'Technical writers lost time navigating dense legacy documentation trees with contrast and screen-reader barriers. I rebuilt the IA, resolved 7 WCAG 2.1 AA violations, and shipped a reusable Figma component library across 7–8 responsive screens.',
    bgHex: '#064E3B',
    borderClass: 'border-white/15',
    stickyTop: 'lg:top-[144px]',
    behanceUrl: null,
    isConfidential: true,
    metrics: [
      { value: '-30%', label: 'Retrieval time' },
      { value: '7', label: 'WCAG 2.1 AA fixes' },
      { value: '2x', label: 'Faster navigation' },
    ],
    deepDive: null,
  },
];

const ARCHIVE_PROJECTS = [
  {
    id: 'enterprise-corp-web',
    meta: 'Jul–Sep 2025 · Web Redesign & AI Workflow',
    title: 'B2B Corporate Website Redesign',
    summary:
      'Problem: Outdated visual hierarchy slowed enterprise lead comprehension. Solution: Led a responsive Figma redesign using Figma AI, Google Stitch AI, and ChatGPT for rapid wireframing, cutting design cycle time by 50% (5–6 days saved per project).',
    ctaLabel: 'View on Behance',
    href: 'https://www.behance.net/adityamulawekar',
    tag: '-50% design cycle',
  },
];

const TOOL_CATEGORIES = ['All', 'UI/UX', 'AI Stack', 'Visual & Video', 'Front-End'];

const TOOLS_DATA = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI/UX',
    usage: 'Auto Layout component libraries, Variants, interactive prototypes, and clean dev handoff specs.',
  },
  {
    id: 'xd',
    name: 'Adobe XD',
    category: 'UI/UX',
    usage: 'Rapid wireframing, user journey mapping, and early stakeholder validation flows.',
  },
  {
    id: 'wcag',
    name: 'WCAG 2.1 AA',
    category: 'UI/UX',
    usage: 'Contrast audits, screen-reader landmarks, keyboard focus order, and inclusive component states.',
  },
  {
    id: 'material',
    name: 'Material Design',
    category: 'UI/UX',
    usage: 'Tokenized spacing, elevation rules, and mobile-first touch target ergonomics.',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Stack',
    usage: 'UX microcopy refinement, edge-case auditing, and structured front-end prototyping.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Stack',
    usage: 'User interview synthesis, task-analysis framing, and rapid IA exploration.',
  },
  {
    id: 'stitch',
    name: 'Stitch / Gemini',
    category: 'AI Stack',
    usage: 'Early layout ideation and visual direction passes, cutting design cycles by 50%.',
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    category: 'Visual & Video',
    usage: 'Custom SVG iconography, vector brand marks, and crisp product diagrams.',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'Visual & Video',
    usage: 'High-contrast UI mockups, event collateral, and visual asset retouching.',
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    category: 'Visual & Video',
    usage: 'Product feature showcases and stakeholder launch videos.',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Visual & Video',
    usage: 'Quick social assets, pitch decks, and collaborative brand templates.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Front-End',
    usage: 'Semantic document landmarks, accessible forms, and clean DOM hierarchy.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Front-End',
    usage: 'Responsive grid/flex layouts, custom properties, and 100% UI fidelity checks.',
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'Front-End',
    usage: 'Interactive prototypes, micro-interactions, and engineering handoff fluency.',
  },
];

const EXPERIENCE_TIMELINE = [
  {
    id: 'metapercept',
    period: 'Jul 2025 – Oct 2026',
    role: 'UI/UX Designer',
    org: 'Metapercept Technology Services and Solutions LLP',
    location: 'Pune, India (Onsite)',
    highlights: [
      'Designed end-to-end UX for the B2B SaaS DITA migration platform (XmlShift), cutting migration steps by 75% and onboarding time by 25%.',
      'Built a 4-stage live migration pipeline visualizer (Upload, Preflight, Post-flight, Enrichment) to eliminate the black-box conversion experience.',
      'Rebuilt DocManager Information Architecture, reducing document retrieval time by 30% and fixing 7 WCAG 2.1 AA violations.',
      'Maintained scalable Figma Auto Layout & Variants systems, cutting dev rework by 30% and design cycle time by 50% with AI-assisted workflows.',
    ],
  },
];

const EDUCATION_DOSSIERS = [
  {
    id: 'be-cs',
    degree: 'Bachelor of Computer Engineering',
    institution: "Pune District Education Association's College of Engineering",
    location: 'Pune, India',
    year: 'Jun 2024',
    scoreValue: '7.38',
    scoreLabel: 'CGPA',
    focus: 'Software Engineering, HCI Foundations & Web Systems',
    campusNote: 'President, Cultural Club (2023–24) — led event branding for 500+ attendees',
  },
  {
    id: 'diploma-cs',
    degree: 'Diploma in Computer Engineering',
    institution: 'MIT Polytechnic',
    location: 'Chh. Sambhajinagar, India',
    year: 'Aug 2021',
    scoreValue: '90.97%',
    scoreLabel: 'DISTINCTION',
    focus: 'Core Computer Science, Web Technologies & Systems Fundamentals',
    campusNote: null,
  },
];

const CREDENTIAL_PASSES = [
  {
    id: 'young-performer',
    badge: 'HONOR · 2026',
    title: 'Young Performer Award',
    issuer: 'Metapercept Technology Services',
    detail: 'Recognized for product velocity, WCAG 2.1 AA delivery, and AI-assisted design workflows.',
    dark: true,
  },
  {
    id: 'uiux-cert',
    badge: 'CERTIFICATION · 2024–2025',
    title: 'UI/UX Design Certification',
    issuer: 'Design Principles, User Research & Wireframing',
    detail: 'Completed end-to-end UX research, usability testing, and interactive prototyping curriculum.',
    dark: false,
    accentHex: '#1849A9',
  },
  {
    id: 'ai-cert',
    badge: 'CERTIFICATION · 2021',
    title: 'Adobe Illustrator Advanced',
    issuer: 'Vector Graphics, Gradients & Automation',
    detail: 'Precision vector systems, icon grids, and scalable brand asset production.',
    dark: false,
    accentHex: '#171315',
  },
];

// ============================================================================
// 2. INLINE SVG APP ICONS FOR TOOLKIT DOCK (UPDATED FROM change-logo.txt)
// ============================================================================

const ToolAppIcon = memo(function ToolAppIcon({ id }) {
  switch (id) {
    case 'figma':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#0acf83" d="M45.5 129c11.9 0 21.5-9.6 21.5-21.5V86H45.5C33.6 86 24 95.6 24 107.5S33.6 129 45.5 129m0 0" />
          <path fill="#a259ff" d="M24 64.5C24 52.6 33.6 43 45.5 43H67v43H45.5C33.6 86 24 76.4 24 64.5m0 0" />
          <path fill="#f24e1e" d="M24 21.5C24 9.6 33.6 0 45.5 0H67v43H45.5C33.6 43 24 33.4 24 21.5m0 0" />
          <path fill="#ff7262" d="M67 0h21.5C100.4 0 110 9.6 110 21.5S100.4 43 88.5 43H67zm0 0" />
          <path fill="#1abcfe" d="M110 64.5c0 11.9-9.6 21.5-21.5 21.5S67 76.4 67 64.5S76.6 43 88.5 43S110 52.6 110 64.5m0 0" />
        </svg>
      );
    case 'xd':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#470137" d="M22.667 1.6h82.666C117.867 1.6 128 11.733 128 24.267v79.466c0 12.534-10.133 22.667-22.667 22.667H22.667C10.133 126.4 0 116.267 0 103.733V24.267C0 11.733 10.133 1.6 22.667 1.6" />
          <path fill="#ff61f6" d="m67.307 34.4l-16 26.4l17.066 28c.107.213.16.427.107.64s-.267.053-.587.107H55.68c-.853 0-1.44-.054-1.813-.587c-1.12-2.24-2.294-4.427-3.414-6.667c-1.12-2.186-2.346-4.426-3.626-6.72s-2.56-4.586-3.84-6.933h-.107c-1.12 2.293-2.347 4.587-3.573 6.88a899 899 0 0 0-3.627 6.827c-1.227 2.24-2.453 4.533-3.68 6.72c-.213.533-.64.586-1.227.586H19.04c-.213 0-.373.107-.373-.16a.74.74 0 0 1 .106-.586l16.587-27.2l-16.16-27.36c-.16-.214-.213-.427-.107-.534c.107-.16.32-.213.534-.213h12.106c.267 0 .534.053.747.107c.213.106.373.266.533.48c1.014 2.293 2.187 4.586 3.414 6.88c1.28 2.293 2.506 4.533 3.84 6.773c1.28 2.24 2.453 4.48 3.573 6.773h.107c1.12-2.346 2.293-4.64 3.466-6.88s2.4-4.48 3.627-6.72s2.4-4.533 3.573-6.72c.054-.213.16-.426.32-.533c.214-.107.427-.16.694-.107H66.88a.49.49 0 0 1 .587.374c.053.053-.054.266-.16.373m24.64 56.267c-3.947.053-7.894-.747-11.467-2.4c-3.36-1.547-6.133-4.107-8.053-7.254c-1.974-3.253-2.934-7.306-2.934-12.16c-.053-3.946.96-7.84 2.934-11.253c2.026-3.467 4.96-6.347 8.48-8.267c3.733-2.08 8.213-3.093 13.493-3.093c.267 0 .64 0 1.12.053c.48.054 1.013.054 1.653.107V29.547c0-.374.16-.587.534-.587h10.826c.267-.053.48.16.534.373v50.88c0 .96.053 2.027.106 3.2c.107 1.12.16 2.187.214 3.094c0 .373-.16.693-.534.853a40.7 40.7 0 0 1-8.693 2.56c-2.72.48-5.44.747-8.213.747M97.173 80V56.533c-.48-.106-.96-.213-1.44-.266a19 19 0 0 0-1.76-.107c-2.08 0-4.16.427-6.026 1.387a11.96 11.96 0 0 0-4.534 3.946c-1.173 1.707-1.76 4-1.76 6.774a14.9 14.9 0 0 0 .907 5.493c.533 1.44 1.333 2.72 2.4 3.787a9.2 9.2 0 0 0 3.627 2.133c1.44.48 2.933.693 4.426.693c.8 0 1.547-.053 2.24-.106c.694.053 1.28-.054 1.92-.267" />
        </svg>
      );
    case 'wcag':
      return (
        <img
          src="https://www.w3.org/WAI/WCAG21/wcag2.1AA-v"
          alt="Level AA conformance, W3C Web Content Accessibility Guidelines 2.1"
          className="h-7 w-auto object-contain"
        />
      );
    case 'material':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M0 0h32v32H0z" fill="none" />
          <path fill="#1b50e0" d="M16 0C7.172 0 0 7.172 0 16s7.172 16 16 16s16-7.172 16-16S24.828 0 16 0m0 1c3.828 0 7.307 1.443 9.958 3.802H6.041A14.92 14.92 0 0 1 15.999 1zM6.417 5.802h19.167l-9.583 19.161zm-1.615.24v19.917A14.92 14.92 0 0 1 1 16.001c0-3.828 1.443-7.307 3.802-9.958zm22.396 0A14.92 14.92 0 0 1 31 16c0 3.828-1.443 7.307-3.802 9.958zm-21.396.76L15.5 26.198H5.802zm20.396 0v19.396H16.5l9.703-19.396zM6.042 27.198h19.917C23.219 29.651 19.673 31 16.001 31s-7.219-1.349-9.958-3.802z" />
        </svg>
      );
    case 'claude':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#d97757" d="m25.144 85.096l25.159-14.118l.421-1.23l-.421-.68h-1.23l-4.21-.26l-14.377-.388l-12.466-.518l-12.078-.648l-3.044-.648l-2.85-3.755l.292-1.879l2.558-1.716l3.659.324l8.095.55l12.143.842l8.807.519l13.05 1.36h2.072l.292-.842l-.713-.518l-.55-.519l-12.564-8.516l-13.6-9.002l-7.123-5.18l-3.853-2.623l-1.943-2.461l-.842-5.375l3.497-3.853l4.695.323l1.198.324l4.76 3.659l10.168 7.869l13.276 9.779l1.943 1.619l.777-.55l.097-.39l-.875-1.457l-7.22-13.049l-7.707-13.276l-3.432-5.504l-.907-3.304c-.323-1.36-.55-2.492-.55-3.885L33.53.712L35.73 0l5.311.713l2.235 1.942l3.302 7.545l5.343 11.884l8.29 16.158l2.428 4.792l1.295 4.436l.486 1.36h.842v-.777l.68-9.099l1.263-11.172l1.23-14.377l.421-4.047L70.864 4.5l3.983-2.623l3.109 1.49l2.558 3.658l-.356 2.364l-1.522 9.876l-2.979 15.478l-1.943 10.362h1.133l1.296-1.295l5.245-6.962l8.808-11.01l3.886-4.37l4.533-4.825l2.914-2.3h5.505l4.047 6.023l-1.813 6.218l-5.666 7.188l-4.696 6.087l-6.735 9.067l-4.21 7.253l.39.583l1.003-.097l15.219-3.238l8.224-1.49l9.811-1.683l4.437 2.072l.485 2.105l-1.748 4.306l-10.491 2.59l-12.305 2.461l-18.328 4.34l-.226.162l.259.323l8.257.778l3.53.194h8.645l16.093 1.198l4.21 2.784l2.525 3.4l-.421 2.59l-6.476 3.304l-8.743-2.073l-20.4-4.857l-6.993-1.749h-.972v.583l5.829 5.7l10.685 9.649l13.373 12.434l.68 3.076l-1.716 2.429l-1.813-.26l-11.754-8.84l-4.534-3.982l-10.264-8.646h-.68v.907l2.364 3.465l12.499 18.78l.647 5.764l-.906 1.878l-3.238 1.133l-3.562-.647l-7.318-10.265l-7.545-11.56l-6.087-10.361l-.745.421l-3.595 38.694l-1.683 1.975l-3.886 1.49l-3.238-2.46l-1.716-3.984l1.716-7.868l2.072-10.265l1.684-8.16l1.522-10.135l.906-3.368l-.064-.226l-.745.097l-7.642 10.492l-11.624 15.704l-9.197 9.843l-2.201.875l-3.82-1.976l.355-3.53l2.137-3.14l12.726-16.19l7.674-10.038l4.954-5.796l-.033-.842h-.29L22.066 98.987l-6.023.777l-2.59-2.429l.324-3.982l1.23-1.296l10.168-6.994Z" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#171315]" viewBox="0 0 512 512" aria-hidden="true">
          <path d="M0 0h512v512H0z" fill="none" />
          <path fill="currentColor" d="M132.4 291.9c-18.9-11-31.9-35-31.9-58c0-27.5 16.8-52.2 42.2-61.8v79.6c0 4.5 1.7 7.6 5.8 10l87.5 50.8l-30.9 17.8c-1.7 1-4.5 1-6.2 0zm31.6-42.2l30.6 18.2V166.6c0-4.5 1.7-7.6 5.8-10l69-40.2c-11.7-9.3-26.1-14.4-41.2-14.4c-38.8 0-67.3 28.1-67.3 65.6v76.5c0 2.5.7 4.2 3.1 5.6m48.8 29.1l41.5 23.3l41.2-23.3v-49.4l-41.2-23.3l-41.5 23.3zm0-105v35.7l87.5-51.1c4.1-2.4 7.9-2.1 11.3 0l69.3 40.5c.7-3.1.7-6.9.7-9.6c0-34.7-26.4-66.9-68.3-66.9c-11 0-22.3 2.4-31.2 7.6l-66.2 38.4c-2.5 1.3-3.1 3-3.1 5.4M512 256c0 141.4-114.6 256-256 256S0 397.4 0 256S114.6 0 256 0s256 114.6 256 256m-85.7 18.4c0-24-10.3-47-29.2-63.8c1.7-7.2 3.1-14.8 3.1-22c0-48.4-39.5-84.8-84.8-84.8c-9.3 0-18.5 1.7-27.5 4.8c-15.4-15.4-36.4-25.1-59.7-25.1c-41.2 0-75.5 29.5-83.1 68.7c-38.4 9.6-63.2 45.3-63.2 81.7c0 24 10.3 47 29.2 63.8c-1.7 7.2-3.1 14.8-3.1 22c0 48.4 39.5 84.8 84.8 84.8c9.3 0 18.5-1.7 27.5-4.8c15.4 15.4 36.4 25.1 59.7 25.1c41.2 0 75.5-29.5 83.1-68.7c38.4-9.6 63.2-45.3 63.2-81.7m-50.5-58L309.2 178c-1.7-1-4.5-1-6.2 0l-30.9 17.8l87.9 51.1c4.1 2.4 5.8 5.5 5.8 10v79.3c25.4-9.6 41.9-34.7 41.9-61.8c0-23-13-47.1-31.9-58m-80.3 118v-35.7L208 349.5c-4.1 2.4-7.6 2.4-11.7 0l-69-39.8c-.3 3.1-.7 6.5-.7 10c0 36.7 28.8 66.2 68.3 66.2c11 0 22.3-2.4 31.2-7.6l66.2-38.4c2.5-1.3 3.2-3.1 3.2-5.5m49.1-75.8l-30.9-18.2v101.3c0 4.5-1.7 7.6-5.8 10l-69 40.2c11.7 9.3 26.1 14.4 41.2 14.4c38.8 0 67.6-28.1 67.6-65.6v-76.5c0-2.5-.7-4.2-3.1-5.6" />
        </svg>
      );
    case 'stitch':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <defs>
            <path id="SVGLwxKdd0s" fill="#00b95c" d="M20.184 82.608c10.753-.525 18.918-12.244 18.237-26.174c-.68-13.93-9.95-24.797-20.703-24.271S-1.2 44.407-.519 58.337s9.95 24.797 20.703 24.271" />
            <path id="SVGT9BAbb4m" fill="#000" d="M32.447 0c.68 0 1.273.465 1.439 1.125a39 39 0 0 0 1.999 5.905q3.23 7.5 8.854 13.125q5.626 5.626 13.125 8.855a39 39 0 0 0 5.906 1.999c.66.166 1.124.758 1.124 1.438s-.464 1.273-1.125 1.439a39 39 0 0 0-5.905 1.999q-7.5 3.23-13.125 8.854q-5.625 5.626-8.854 13.125a39 39 0 0 0-2 5.906a1.485 1.485 0 0 1-1.438 1.124c-.68 0-1.272-.464-1.438-1.125a39 39 0 0 0-2-5.905q-3.227-7.5-8.854-13.125q-5.625-5.625-13.125-8.854a39 39 0 0 0-5.905-2A1.485 1.485 0 0 1 0 32.448c0-.68.465-1.272 1.125-1.438a39 39 0 0 0 5.905-2q7.5-3.228 13.125-8.854q5.626-5.624 8.855-13.125a39 39 0 0 0 1.999-5.905A1.485 1.485 0 0 1 32.447 0" />
          </defs>
          <g fill="none">
            <path fill="#ffe432" d="M-5.859 50.734c7.498 2.663 16.116-2.33 19.249-11.152s-.406-18.131-7.904-20.794s-16.116 2.33-19.25 11.151c-3.132 8.822.407 18.132 7.905 20.795" filter="url(#SVGvfO3YbvO)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#fc413d" d="M27.433 21.649c10.3 0 18.651-8.535 18.651-19.062s-8.35-19.062-18.651-19.062S8.78-7.94 8.78 2.587s8.35 19.062 18.652 19.062z" filter="url(#SVGSTpOYd3b)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <use href="#SVGLwxKdd0s" filter="url(#SVGmOLV3bhh)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <use href="#SVGLwxKdd0s" filter="url(#SVGmOLV3bhh)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#00b95c" d="M30.954 74.181c9.014-5.485 11.427-17.976 5.389-27.9c-6.038-9.925-18.241-13.524-27.256-8.04c-9.015 5.486-11.428 17.977-5.39 27.902c6.04 9.924 18.242 13.523 27.257 8.038" filter="url(#SVGVWaCgauB)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#3186ff" d="M67.391 42.993c10.132 0 18.346-7.91 18.346-17.666S77.523 7.66 67.391 7.66s-18.346 7.91-18.346 17.667s8.214 17.666 18.346 17.666" filter="url(#SVGPdjLxeeN)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#fbbc04" d="M-13.065 40.944c9.33 7.094 22.959 4.869 30.442-4.972c7.483-9.84 5.987-23.569-3.343-30.663S-8.924.439-16.408 10.28c-7.483 9.84-5.986 23.57 3.343 30.664" filter="url(#SVGSbWx5bQW)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#3186ff" d="M34.74 51.43c11.135 7.656 25.896 5.524 32.968-4.764s3.779-24.832-7.357-32.488C49.215 6.52 34.455 8.654 27.382 18.94c-7.072 10.288-3.779 24.833 7.357 32.49Z" filter="url(#SVGLIlv0dhR)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#749bff" d="M54.984-2.336c2.833 3.852-.808 11.34-8.131 16.727s-15.557 6.631-18.39 2.78c-2.833-3.853.807-11.342 8.13-16.728s15.558-6.631 18.39-2.78z" filter="url(#SVGEmd5stao)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#fc413d" d="M31.727 16.104C43.053 5.598 46.94-8.626 40.41-15.666S19.404-19.898 8.078-9.392s-15.214 24.73-8.683 31.77c6.53 7.04 21.006 4.232 32.332-6.274" filter="url(#SVGCvRGidom)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <path fill="#ffee48" d="M8.51 53.838c6.732 4.818 14.46 5.55 17.262 1.636c2.802-3.915-.384-10.994-7.116-15.812s-14.46-5.55-17.261-1.636c-2.802 3.915.383 10.994 7.115 15.812" filter="url(#SVGOR8Eqcgw)" mask="url(#SVGY0PXekXx)" transform="scale(1.97245)" />
            <defs>
              <linearGradient id="SVG1oAMmOOu" x1="18.447" x2="52.153" y1="43.42" y2="15.004" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4893fc" />
                <stop offset=".27" stopColor="#4893fc" />
                <stop offset=".777" stopColor="#969dff" />
                <stop offset="1" stopColor="#bd99fe" />
              </linearGradient>
              <linearGradient id="SVGOnedZoDA" x1="18.447" x2="52.153" y1="43.42" y2="15.004" gradientUnits="userSpaceOnUse" href="#SVG1oAMmOOu" />
              <filter id="SVGvfO3YbvO" width="39.274" height="43.217" x="-19.824" y="13.152" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="2.46" />
              </filter>
              <filter id="SVGSTpOYd3b" width="84.868" height="85.688" x="-15.001" y="-40.257" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="11.891" />
              </filter>
              <filter id="SVGmOLV3bhh" width="79.454" height="90.916" x="-20.776" y="11.927" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="10.109" />
              </filter>
              <filter id="SVGVWaCgauB" width="79.731" height="81.505" x="-19.845" y="15.459" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="10.109" />
              </filter>
              <filter id="SVGPdjLxeeN" width="75.117" height="73.758" x="29.832" y="-11.552" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="9.606" />
              </filter>
              <filter id="SVGSbWx5bQW" width="78.135" height="78.758" x="-38.583" y="-16.253" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="8.706" />
              </filter>
              <filter id="SVGLIlv0dhR" width="78.877" height="77.539" x="8.107" y="-5.966" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="7.775" />
              </filter>
              <filter id="SVGEmd5stao" width="56.272" height="51.81" x="13.587" y="-18.488" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="6.957" />
              </filter>
              <filter id="SVGCvRGidom" width="70.856" height="69.306" x="-15.526" y="-31.297" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="5.876" />
              </filter>
              <filter id="SVGOR8Eqcgw" width="55.501" height="51.571" x="-14.168" y="20.964" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2001_67" stdDeviation="7.273" />
              </filter>
              <mask id="SVGY0PXekXx" maskUnits="userSpaceOnUse">
                <use href="#SVGT9BAbb4m" />
                <path fill="url(#SVGOnedZoDA)" d="M32.447 0c.68 0 1.273.465 1.439 1.125a39 39 0 0 0 1.999 5.905q3.23 7.5 8.854 13.125q5.626 5.626 13.125 8.855a39 39 0 0 0 5.906 1.999c.66.166 1.124.758 1.124 1.438s-.464 1.273-1.125 1.439a39 39 0 0 0-5.905 1.999q-7.5 3.23-13.125 8.854q-5.625 5.626-8.854 13.125a39 39 0 0 0-2 5.906a1.485 1.485 0 0 1-1.438 1.124c-.68 0-1.272-.464-1.438-1.125a39 39 0 0 0-2-5.905q-3.227-7.5-8.854-13.125q-5.625-5.625-13.125-8.854a39 39 0 0 0-5.905-2A1.485 1.485 0 0 1 0 32.448c0-.68.465-1.272 1.125-1.438a39 39 0 0 0 5.905-2q7.5-3.228 13.125-8.854q5.626-5.624 8.855-13.125a39 39 0 0 0 1.999-5.905A1.485 1.485 0 0 1 32.447 0" />
              </mask>
            </defs>
          </g>
        </svg>
      );
    case 'illustrator':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#300" d="M22.7 1.6h82.7c12.5 0 22.7 10.1 22.7 22.7v79.5c0 12.5-10.1 22.7-22.7 22.7H22.7C10.1 126.4 0 116.3 0 103.7V24.3C0 11.7 10.1 1.6 22.7 1.6" />
          <path fill="#ff9a00" d="M61.9 76.3H42l-4 12.5c-.1.5-.5.8-1 .7H27c-.6 0-.7-.3-.6-1l17.2-49.4c.2-.5.3-1.1.5-1.8c.2-1.1.3-2.3.3-3.5c-.1-.3.2-.5.4-.6h13.8c.4 0 .6.2.7.4l19.5 54.9c.2.6 0 .9-.5.9H67.1c-.4.1-.7-.2-.9-.6zM45.1 65.4h13.5c-.3-1.1-.7-2.5-1.2-3.8c-.5-1.4-1-3-1.4-4.6c-.5-1.7-1-3.3-1.5-4.9c-.5-1.7-1-3.2-1.4-4.7q-.6-2.25-1.2-4.2h-.1q-.75 3.45-1.8 6.9c-.8 2.6-1.6 5.2-2.5 7.9c-.8 2.7-1.6 5.2-2.4 7.4m45.6-22.7c-1.8.1-3.5-.6-4.7-1.9s-1.9-3.1-1.8-4.9c-.1-1.8.6-3.5 1.9-4.7s3-1.9 4.7-1.9c2.1 0 3.7.6 4.9 1.9s1.8 3 1.8 4.7c.1 1.8-.6 3.6-1.9 4.9s-3.1 2-4.9 1.9m-6 46.3V47.9c0-.5.2-.7.7-.7H96c.5 0 .7.3.7.7V89c0 .6-.2.9-.7.9H85.5c-.5-.1-.8-.4-.8-.9" />
        </svg>
      );
    case 'photoshop':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#001e36" d="M22.667 1.6h82.666C117.867 1.6 128 11.733 128 24.267v79.466c0 12.534-10.133 22.667-22.667 22.667H22.667C10.133 126.4 0 116.267 0 103.733V24.267C0 11.733 10.133 1.6 22.667 1.6" />
          <path fill="#31a8ff" d="M45.867 33.333c-1.6 0-3.2 0-4.853.054c-1.654.053-3.201.053-4.641.107c-1.44.053-2.773.053-4.053.106c-1.227.053-2.08.053-2.987.053c-.373 0-.533.213-.533.587v54.88c0 .48.213.694.64.694h10.347c.373-.054.64-.374.586-.747v-17.12c1.013 0 1.76 0 2.294.053c.533.053 1.386.053 2.666.053c4.374 0 8.374-.48 12-1.813c3.467-1.28 6.454-3.52 8.587-6.507q3.2-4.48 3.2-11.36c0-2.4-.426-4.693-1.226-6.933A17 17 0 0 0 64 39.36a19.05 19.05 0 0 0-7.147-4.374c-2.987-1.12-6.613-1.653-10.986-1.653m1.19 10.505c1.9.036 3.75.368 5.476 1.068c1.547.587 2.827 1.654 3.734 3.04a8.8 8.8 0 0 1 1.227 4.748c0 2.346-.534 4.16-1.654 5.493c-1.174 1.333-2.667 2.347-4.373 2.827c-1.974.64-4.054.959-6.134.959h-2.827c-.64 0-1.332-.053-2.079-.106v-17.92c.373-.054 1.12-.107 2.187-.053c1.013-.054 2.239-.054 3.626-.054q.41-.01.817-.002m44.73 2.723c-3.787 0-6.934.586-9.44 1.866c-2.293 1.067-4.267 2.773-5.6 4.906c-1.173 1.974-1.814 4.16-1.814 6.454a11.45 11.45 0 0 0 1.227 5.44a13.8 13.8 0 0 0 4.054 4.533a32.6 32.6 0 0 0 7.573 3.84c2.613 1.013 4.373 1.813 5.227 2.506c.853.694 1.28 1.387 1.28 2.134c0 .96-.587 1.867-1.44 2.24c-.96.48-2.4.747-4.427.747c-2.133 0-4.267-.267-6.294-.8a22.8 22.8 0 0 1-6.613-2.613c-.16-.107-.32-.16-.48-.053c-.16.106-.213.319-.213.479v9.28c-.053.427.213.8.587 1.013a21.5 21.5 0 0 0 5.44 1.707c2.4.48 4.799.693 7.252.693c3.84 0 7.041-.586 9.654-1.706c2.4-.96 4.48-2.613 5.973-4.747a12.4 12.4 0 0 0 2.08-7.093a11.5 11.5 0 0 0-1.226-5.493c-1.014-1.814-2.454-3.307-4.214-4.427a38.6 38.6 0 0 0-8.213-3.894a49 49 0 0 1-3.787-1.76c-.693-.373-1.333-.853-1.813-1.44c-.32-.427-.533-.906-.533-1.386s.16-1.013.426-1.44c.374-.533.96-.907 1.653-1.067c1.014-.266 2.134-.427 3.2-.374c2.027 0 4 .267 5.974.694c1.814.373 3.52.96 5.12 1.814c.213.106.48.106.96 0a.66.66 0 0 0 .267-.534v-8.693c0-.214-.054-.427-.107-.64c-.107-.213-.32-.427-.533-.48A18.8 18.8 0 0 0 98.4 47.04a46 46 0 0 0-6.613-.48z" />
        </svg>
      );
    case 'premiere':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 512 512" aria-hidden="true">
          <path d="M0 0h512v512H0z" fill="none" />
          <path fill="#00005b" d="M90.7 6.4h330.7c50.1 0 90.7 40.5 90.7 90.7V415c0 50.1-40.5 90.7-90.7 90.7H90.7C40.5 505.6 0 465.1 0 414.9V97.1C0 46.9 40.5 6.4 90.7 6.4" />
          <path fill="#99f" d="M121.6 356.3V136.5c0-1.5.6-2.3 2.1-2.3c3.6 0 7 0 11.9-.2c5.1-.2 10.5-.2 16.2-.4c5.8-.2 11.9-.2 18.6-.4c6.6-.2 13-.2 19.4-.2c17.5 0 32 2.1 43.9 6.6c10.7 3.6 20.5 9.6 28.6 17.5c6.8 6.8 12.2 15.1 15.6 24.3c3.2 9 4.9 18.1 4.9 27.7c0 18.3-4.3 33.5-12.8 45.4s-20.5 20.9-34.3 26c-14.5 5.3-30.5 7.3-48 7.3c-5.1 0-8.5 0-10.7-.2s-5.1-.2-9.2-.2v68.5c.2 1.5-.9 2.8-2.3 3h-41.4c-1.7 0-2.6-.9-2.6-2.8zm46.5-180.7v71.7c3 .2 5.8.4 8.3.4h11.3c8.3 0 16.6-1.3 24.5-3.8c6.8-1.9 12.8-6 17.5-11.3c4.5-5.3 6.6-12.6 6.6-22c.2-6.6-1.5-13.2-4.9-19c-3.6-5.5-8.7-9.8-14.9-12.2c-7.9-3.2-16.4-4.5-25.2-4.3c-5.5 0-10.5 0-14.5.2c-4.2-.2-7.2.1-8.7.3m145.5 12.6h37.3c2.1 0 3.8 1.5 4.5 3.4c.6 1.7 1.1 3.4 1.3 5.3c.4 2.1.9 4.5 1.1 6.6c.2 2.3.4 4.9.4 7.7c6.4-7.5 14.1-13.7 22.8-18.3c9.8-5.5 21.1-8.3 32.4-8.3c1.5-.2 2.8.9 3 2.3v42.5c0 1.7-1.1 2.3-3.4 2.3c-7.7-.2-15.6.4-23 2.1c-6.2 1.3-12.2 3.2-17.9 5.8c-4.1 1.9-7.9 4.5-10.9 7.9v108.8c0 2.1-.9 3-2.8 3h-42c-1.7.2-3.2-.9-3.4-2.6v-119c0-5.1 0-10.5-.2-16s-.2-11.1-.4-16.6c0-4.9-.4-9.6-.9-14.5c-.2-1.1.4-2.1 1.5-2.3c0-.4.4-.4.6-.1" />
        </svg>
      );
    case 'canva':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M0 0h80v80H0z" fill="none" />
          <g fill="none">
            <g clipPath="url(#SVGFqrTtczy)">
              <path fill="#7d2ae7" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="url(#SVGd8hhpebI)" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="url(#SVGXjE8Ac6X)" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="url(#SVG1MVRi0Vl)" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="url(#SVGlcMqmcyN)" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="#fff" d="M57.27 48.205c-.331 0-.622.279-.924.888c-3.414 6.922-9.31 11.82-16.133 11.82c-7.89 0-12.776-7.122-12.776-16.96c0-16.668 9.286-26.304 17.443-26.304c3.811 0 6.139 2.395 6.139 6.207c0 4.524-2.57 6.919-2.57 8.514c0 .716.445 1.15 1.328 1.15c3.55 0 7.715-4.078 7.715-9.84c0-5.585-4.862-9.691-13.018-9.691c-13.48 0-25.46 12.497-25.46 29.788c0 13.384 7.643 22.23 19.436 22.23c12.517 0 19.754-12.454 19.754-16.497c0-.895-.457-1.305-.935-1.305" />
            </g>
            <defs>
              <radialGradient id="SVGd8hhpebI" cx="0" cy="0" r="1" gradientTransform="rotate(-49.416 84.778 18.66)scale(61.8733)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6420ff" />
                <stop offset="1" stopColor="#6420ff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="SVGXjE8Ac6X" cx="0" cy="0" r="1" gradientTransform="rotate(54.703 1.799 25.019)scale(69.7735)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00c4cc" />
                <stop offset="1" stopColor="#00c4cc" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="SVG1MVRi0Vl" cx="0" cy="0" r="1" gradientTransform="rotate(-45.195 92.905 16.89)scale(61.1242 28.1118)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6420ff" />
                <stop offset="1" stopColor="#6420ff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="SVGlcMqmcyN" cx="0" cy="0" r="1" gradientTransform="rotate(66.52 8.14 30.33)scale(62.9836 105.512)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00c4cc" stopOpacity=".726" />
                <stop offset="0" stopColor="#00c4cc" />
                <stop offset="1" stopColor="#00c4cc" stopOpacity="0" />
              </radialGradient>
              <clipPath id="SVGFqrTtczy">
                <path fill="#fff" d="M0 0h80v80H0z" />
              </clipPath>
            </defs>
          </g>
        </svg>
      );
    case 'html5':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#e44d26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198l-45.019 12.48z" />
          <path fill="#f16529" d="m64 116.8l36.378-10.086l8.559-95.878H64z" />
          <path fill="#ebebeb" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692l3.382 37.927H64zm0 35.743l-.061.017l-15.327-4.14l-.979-10.975H33.816l1.928 21.609l28.193 7.826l.063-.017z" />
          <path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849l-15.35 4.143v14.319l28.215-7.82l.207-2.325l3.234-36.233l.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092l.628-6.978l.329-3.692z" />
        </svg>
      );
    case 'css3':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#1572b6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754l-45.243 12.543z" />
          <path fill="#33a9dc" d="m64.001 117.062l36.559-10.136l8.601-96.354h-45.16z" />
          <path fill="#fff" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711l-3.4 38.114h-30.95z" />
          <path fill="#ebebeb" d="m64.083 87.349l-.061.018l-15.403-4.159l-.985-11.031H33.752l1.937 21.717l28.331 7.863l.063-.018z" />
          <path fill="#fff" d="m81.127 64.675l-1.666 18.522l-15.426 4.164v14.39l28.354-7.858l.208-2.337l2.406-26.881z" />
          <path fill="#ebebeb" d="M64.048 23.435v13.831H30.64l-.277-3.108l-.63-7.012l-.331-3.711zm-.047 27.996v13.831H48.792l-.277-3.108l-.631-7.012l-.33-3.711z" />
        </svg>
      );
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#f0db4f" d="M1.408 1.408h125.184v125.185H1.408z" />
          <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981c-3.832-1.761-8.104-3.022-9.377-5.926c-.452-1.69-.512-2.642-.226-3.665c.821-3.32 4.784-4.355 7.925-3.403c2.023.678 3.938 2.237 5.093 4.724c5.402-3.498 5.391-3.475 9.163-5.879c-1.381-2.141-2.118-3.129-3.022-4.045c-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235c-5.926 6.724-4.236 18.492 2.975 23.335c7.104 5.332 17.54 6.545 18.873 11.531c1.297 6.104-4.486 8.08-10.234 7.378c-4.236-.881-6.592-3.034-9.139-6.949c-4.688 2.713-4.688 2.713-9.508 5.485c1.143 2.499 2.344 3.63 4.26 5.795c9.068 9.198 31.76 8.746 35.83-5.176c.165-.478 1.261-3.666.38-8.581M69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149c-1.713 3.558-6.152 3.117-8.175 2.427c-2.059-1.012-3.106-2.451-4.319-4.485c-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901c4.462 2.678 10.459 3.499 16.731 2.059c4.082-1.189 7.604-3.652 9.448-7.401c2.666-4.915 2.094-10.864 2.07-17.444c.06-10.735.001-21.468.001-32.237" />
        </svg>
      );
  }
});

// ============================================================================
// 3. INTERACTIVE CASE STUDY UI MOCKUPS (MEMOIZED)
// ============================================================================

const XmlShiftMockup = memo(function XmlShiftMockup() {
  const [stageIdx, setStageIdx] = useState(2);
  const stages = [
    { key: 'Upload', note: 'api_guide_v4.docx parsed (42 sections)' },
    { key: 'Preflight', note: 'DTD schema verified · 0 broken xrefs' },
    { key: 'Post-flight', note: 'DITA 1.3 topics validated · 100% pass' },
    { key: 'Enrichment', note: 'Metadata tags & TOC map generated' },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#171315] rounded-[12px] border border-[#E5E7EB] p-5 w-full">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <FileCode2 className="w-4 h-4 text-[#12398A]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold">XmlShift Pipeline</span>
        </div>
        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-[#EEF2FF] text-[#12398A]">
          Click a stage
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
        {stages.map((st, idx) => {
          const active = idx === stageIdx;
          const done = idx < stageIdx;
          return (
            <button
              key={st.key}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`text-left p-2.5 rounded-[8px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12398A] ${
                active
                  ? 'border-[#12398A] bg-[#12398A] text-[#FFFFFF]'
                  : done
                  ? 'border-[#E5E7EB] bg-[#F8FAFC] text-[#171315]'
                  : 'border-[#E5E7EB] bg-[#FFFFFF] text-[#6B7280]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px]">0{idx + 1}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#064E3B]" aria-hidden="true" />}
              </div>
              <div className="text-xs font-semibold">{st.key}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 p-3 rounded-[8px] bg-[#FAFAFA] border border-[#E5E7EB] flex items-center justify-between gap-2">
        <div className="font-mono text-xs text-[#171315] truncate">
          {stages[stageIdx].note}
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#064E3B] shrink-0">
          LIVE
        </span>
      </div>
    </div>
  );
});

const SafetyUxMockup = memo(function SafetyUxMockup() {
  const [sosArmed, setSosArmed] = useState(false);
  const [voiceActive, setVoiceActive] = useState(true);

  return (
    <div className="bg-[#FFFFFF] text-[#171315] rounded-[12px] border border-[#E5E7EB] p-5 w-full max-w-[380px] mx-auto">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-[#B84315]" aria-hidden="true" />
          <span className="text-xs font-semibold">Night Ride · Route Guardian</span>
        </div>
        <span className="font-mono text-[11px] text-[#064E3B] font-semibold">ON ROUTE</span>
      </div>

      <div className="mt-4 space-y-2.5">
        <button
          type="button"
          onClick={() => setSosArmed((v) => !v)}
          className={`w-full p-3.5 rounded-[8px] border flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84315] ${
            sosArmed
              ? 'bg-[#D92D20] border-[#D92D20] text-[#FFFFFF]'
              : 'bg-[#FFF5F2] border-[#F3D1C6] text-[#171315]'
          }`}
        >
          <div className="flex items-center gap-2.5 text-left">
            <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold">
                {sosArmed ? '112 Dispatch Card Armed' : '1-Tap 112 Emergency Dispatch'}
              </div>
              <div className={`text-[11px] ${sosArmed ? 'text-white/90' : 'text-[#6B7280]'}`}>
                {sosArmed ? 'Sharing GPS + MH-12-AB-4092 + Audio' : 'Tap to preview live dispatch state'}
              </div>
            </div>
          </div>
          <span className="font-mono text-[11px] font-semibold">
            {sosArmed ? 'RESET' : 'TEST'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setVoiceActive((v) => !v)}
          className="w-full p-3 rounded-[8px] border border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171315]"
        >
          <div className="flex items-center gap-2.5">
            <Mic className="w-4 h-4 text-[#171315]" aria-hidden="true" />
            <span className="text-xs font-medium">Hands-Free Voice SOS Trigger</span>
          </div>
          <span
            className={`font-mono text-[11px] px-2 py-0.5 rounded-[4px] ${
              voiceActive
                ? 'bg-[#171315] text-[#FFFFFF]'
                : 'bg-[#E5E7EB] text-[#6B7280]'
            }`}
          >
            {voiceActive ? 'LISTENING' : 'PAUSED'}
          </span>
        </button>
      </div>
    </div>
  );
});

const PrestoMockup = memo(function PrestoMockup() {
  const [intent, setIntent] = useState('Summarize');
  const intents = ['Summarize', 'Draft Reply', 'Audit'];
  const outputs = {
    Summarize: '3 key blockers extracted from Q3 release notes with owner tags.',
    'Draft Reply': 'Clean stakeholder update drafted in 42 words — ready to copy.',
    Audit: 'Contrast ratio 12.6:1 verified across primary text and ⌘K palette.',
  };

  return (
    <div className="bg-[#FFFFFF] text-[#171315] rounded-[12px] border border-[#E5E7EB] p-5 w-full">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <Command className="w-4 h-4 text-[#171315]" aria-hidden="true" />
          <span className="text-xs font-semibold">Presto Assistant · Clean Workspace</span>
        </div>
        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] border border-[#E5E7EB] text-[#6B7280]">
          ⌘K
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {intents.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setIntent(item)}
            className={`px-3 py-1.5 rounded-[6px] text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9] ${
              intent === item
                ? 'bg-[#171315] text-[#FFFFFF] border-[#171315]'
                : 'bg-[#FFFFFF] text-[#171315] border-[#E5E7EB] hover:bg-[#FAFAFA]'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-4 p-3.5 rounded-[8px] bg-[#FAFAFA] border border-[#E5E7EB]">
        <div className="font-mono text-[10px] text-[#6B7280] mb-1">STRUCTURED OUTPUT</div>
        <p className="text-xs text-[#171315] leading-relaxed">{outputs[intent]}</p>
      </div>
    </div>
  );
});

const DocManagerMockup = memo(function DocManagerMockup() {
  const [filter, setFilter] = useState('All');
  const docs = [
    { name: 'DITA_Schema_Rules.xml', tag: 'System', contrast: 'AAA' },
    { name: 'Release_Notes_2026.dita', tag: 'Docs', contrast: 'AA' },
    { name: 'Token_Spec_v2.fig', tag: 'System', contrast: 'AAA' },
  ];
  const visible = filter === 'All' ? docs : docs.filter((d) => d.tag === filter);

  return (
    <div className="bg-[#FFFFFF] text-[#171315] rounded-[12px] border border-[#E5E7EB] p-5 w-full">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <FolderTree className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
          <span className="text-xs font-semibold">DocManager IA · WCAG 2.1 AA</span>
        </div>
        <div className="flex items-center gap-1">
          {['All', 'System', 'Docs'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-2 py-0.5 rounded-[4px] font-mono text-[11px] transition-colors ${
                filter === tab
                  ? 'bg-[#064E3B] text-[#FFFFFF]'
                  : 'text-[#6B7280] hover:text-[#171315]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {visible.map((doc) => (
          <div
            key={doc.name}
            className="px-3 py-2 rounded-[6px] border border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Search className="w-3.5 h-3.5 text-[#6B7280] shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs truncate">{doc.name}</span>
            </div>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[4px] bg-[#ECFDF5] text-[#064E3B] font-semibold shrink-0">
              WCAG {doc.contrast}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

const CaseStudyMockup = memo(function CaseStudyMockup({ id }) {
  if (id === 'xmlshift') return <XmlShiftMockup />;
  if (id === 'safety-ux') return <SafetyUxMockup />;
  if (id === 'presto') return <PrestoMockup />;
  return <DocManagerMockup />;
});

// ============================================================================
// 4. CASE STUDY THINKING MODAL (4-PART RECRUITER STRUCTURE)
// ============================================================================

function CaseStudyModal({ study, onClose }) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && study.deepDive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#09090B]/70 flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#171315] w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[12px] border border-[#E5E7EB]"
          >
            <div
              className="p-6 text-[#FFFFFF] flex items-start justify-between gap-4"
              style={{ backgroundColor: study.bgHex }}
            >
              <div>
                <p className="font-mono text-xs text-white/80">{study.signalTag}</p>
                <h3
                  id="case-study-modal-title"
                  className="font-display text-2xl font-semibold mt-1"
                >
                  {study.title}
                </h3>
                <p className="text-xs text-white/85 mt-1">{study.role}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="p-2 rounded-[8px] bg-white/15 hover:bg-white/25 text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs font-semibold text-[#1849A9]">
                  01. THE PROBLEM
                </h4>
                <p className="text-sm text-[#171315] leading-relaxed mt-2">
                  {study.deepDive.problem}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <h4 className="font-mono text-xs font-semibold text-[#1849A9]">
                  02. MY ROLE &amp; OWNERSHIP
                </h4>
                <p className="text-sm text-[#171315] leading-relaxed mt-2">
                  {study.deepDive.ownership}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <h4 className="font-mono text-xs font-semibold text-[#1849A9]">
                  03. PROCESS, TRADE-OFFS &amp; WHAT CHANGED
                </h4>
                <p className="text-sm text-[#171315] leading-relaxed mt-2">
                  {study.deepDive.processAndTradeoffs}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <h4 className="font-mono text-xs font-semibold text-[#1849A9]">
                  04. MEASURED RESULT
                </h4>
                <ul className="mt-2 space-y-2">
                  {study.deepDive.result.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#171315]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-4 rounded-[8px] border border-[#E5E7EB] text-sm font-medium text-[#171315] hover:bg-[#FAFAFA]"
                >
                  Close
                </button>
                {study.behanceUrl && (
                  <a
                    href={study.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-10 px-5 rounded-[8px] bg-[#171315] text-[#FFFFFF] text-sm font-medium hover:bg-[#1849A9] transition-colors"
                  >
                    View full screens on Behance
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================================================================
// 5. PLAYABLE "ADITYA" PAC-MAN ARCADE CANVAS (NEON EMERALD + BLUE MAZE)
// ============================================================================

// 31 columns x 9 rows maze spelling A-D-I-T-Y-A in glowing blue walls
const MAZE_TEMPLATE = [
  '###############################',
  '#...###..###..###..###..#.#..##',
  '#.#.#.#.#..#...#....#...#.#.#.#',
  '#.#.###.#..#...#....#....#..###',
  '#.#.#.#.#..#...#....#....#..#.#',
  '#.#.#.#..##...###...#....#..#.#',
  '#.............................#',
  '#..###...###...###...###...##.#',
  '###############################',
];

const ROWS = MAZE_TEMPLATE.length;
const COLS = MAZE_TEMPLATE[0].length;

const AdityaPacManArcade = memo(function AdityaPacManArcade() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'won' | 'gameover'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const gameRef = useRef({
    grid: [],
    pac: { x: 1, y: 6, dx: 1, dy: 0, nextDx: 1, nextDy: 0, mouth: 0 },
    ghosts: [
      { x: 15, y: 6, dx: -1, dy: 0, color: '#FF4D6D' },
      { x: 29, y: 6, dx: -1, dy: 0, color: '#00E599' },
    ],
    score: 0,
    dotsLeft: 0,
  });

  const initBoard = useCallback(() => {
    const grid = MAZE_TEMPLATE.map((row) => row.split(''));
    let dotsLeft = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] === '.') dotsLeft++;
      }
    }
    grid[6][1] = ' ';
    dotsLeft = Math.max(0, dotsLeft - 1);
    gameRef.current = {
      grid,
      pac: { x: 1, y: 6, dx: 1, dy: 0, nextDx: 1, nextDy: 0, mouth: 0 },
      ghosts: [
        { x: 15, y: 6, dx: -1, dy: 0, color: '#FF4D6D' },
        { x: 29, y: 6, dx: -1, dy: 0, color: '#00E599' },
      ],
      score: 0,
      dotsLeft,
    };
    setScore(0);
  }, []);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parentWidth = canvas.parentElement ? canvas.parentElement.clientWidth : 720;
    const cellSize = Math.max(10, Math.floor(parentWidth / COLS));
    const width = cellSize * COLS;
    const height = cellSize * ROWS;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, width, height);

    const { grid, pac, ghosts } = gameRef.current;
    if (!grid.length) return;

    // Draw neon blue walls & dots
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const ch = grid[r][c];
        const px = c * cellSize;
        const py = r * cellSize;
        if (ch === '#') {
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(px + 2, py + 2, cellSize - 4, cellSize - 4);
        } else if (ch === '.') {
          ctx.fillStyle = '#E5E7EB';
          ctx.beginPath();
          ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(1.5, cellSize * 0.12), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Draw Pac-Man
    const cx = pac.x * cellSize + cellSize / 2;
    const cy = pac.y * cellSize + cellSize / 2;
    const radius = cellSize * 0.4;
    const angleOffset = pac.mouth % 2 === 0 ? 0.25 : 0.06;
    let rotation = 0;
    if (pac.dx === -1) rotation = Math.PI;
    else if (pac.dy === -1) rotation = -Math.PI / 2;
    else if (pac.dy === 1) rotation = Math.PI / 2;

    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(
      cx,
      cy,
      radius,
      rotation + angleOffset * Math.PI,
      rotation + (2 - angleOffset) * Math.PI
    );
    ctx.closePath();
    ctx.fill();

    // Draw ghosts
    ghosts.forEach((g) => {
      const gx = g.x * cellSize + cellSize / 2;
      const gy = g.y * cellSize + cellSize / 2;
      ctx.fillStyle = g.color;
      ctx.beginPath();
      ctx.arc(gx, gy, cellSize * 0.36, Math.PI, 0);
      ctx.lineTo(gx + cellSize * 0.36, gy + cellSize * 0.34);
      ctx.lineTo(gx - cellSize * 0.36, gy + cellSize * 0.34);
      ctx.closePath();
      ctx.fill();
    });
  }, []);

  useEffect(() => {
    initBoard();
    drawFrame();
    const onResize = () => drawFrame();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [initBoard, drawFrame]);

  const setDirection = useCallback((dx, dy) => {
    gameRef.current.pac.nextDx = dx;
    gameRef.current.pac.nextDy = dy;
  }, []);

  useEffect(() => {
    if (status !== 'playing') return;

    const onKeyDown = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setDirection(0, -1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setDirection(0, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setDirection(-1, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setDirection(1, 0);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    const tick = setInterval(() => {
      const state = gameRef.current;
      const { grid, pac, ghosts } = state;

      // Try queued direction first
      const tryX = pac.x + pac.nextDx;
      const tryY = pac.y + pac.nextDy;
      if (
        tryY >= 0 &&
        tryY < ROWS &&
        tryX >= 0 &&
        tryX < COLS &&
        grid[tryY][tryX] !== '#'
      ) {
        pac.dx = pac.nextDx;
        pac.dy = pac.nextDy;
      }

      const nx = pac.x + pac.dx;
      const ny = pac.y + pac.dy;
      if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS && grid[ny][nx] !== '#') {
        pac.x = nx;
        pac.y = ny;
      }
      pac.mouth += 1;

      if (grid[pac.y][pac.x] === '.') {
        grid[pac.y][pac.x] = ' ';
        state.score += 10;
        state.dotsLeft -= 1;
        setScore(state.score);
        setHighScore((prev) => Math.max(prev, state.score));
        if (state.dotsLeft <= 0) {
          setStatus('won');
          drawFrame();
          return;
        }
      }

      // Move ghosts
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];
      for (const g of ghosts) {
        const valid = dirs.filter(([dx, dy]) => {
          const gx = g.x + dx;
          const gy = g.y + dy;
          return gy >= 0 && gy < ROWS && gx >= 0 && gx < COLS && grid[gy][gx] !== '#';
        });
        if (valid.length) {
          const forward = valid.find(([dx, dy]) => dx === g.dx && dy === g.dy);
          const pick =
            forward && Math.random() < 0.7
              ? forward
              : valid[Math.floor(Math.random() * valid.length)];
          g.dx = pick[0];
          g.dy = pick[1];
          g.x += g.dx;
          g.y += g.dy;
        }
        if (g.x === pac.x && g.y === pac.y) {
          setStatus('gameover');
          drawFrame();
          return;
        }
      }

      drawFrame();
    }, 175);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      clearInterval(tick);
    };
  }, [status, setDirection, drawFrame]);

  const handleStart = () => {
    initBoard();
    setStatus('playing');
    drawFrame();
  };

  return (
    <div className="mt-12 border border-[#27272A] rounded-[12px] bg-[#09090B] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#27272A] font-mono text-xs">
        <div className="flex items-center gap-4">
          <span className="text-[#00E599] font-semibold">ADITYA ARCADE</span>
          <span className="text-[#A1A1AA]">
            SCORE: <strong className="text-[#FFFFFF]">{score}</strong>
          </span>
          <span className="text-[#A1A1AA]">
            BEST: <strong className="text-[#FFFFFF]">{highScore}</strong>
          </span>
        </div>
        <span className="text-[#71717A]">Arrow keys or WASD</span>
      </div>

      <div className="relative w-full overflow-hidden rounded-[8px] border border-[#1E293B] bg-[#09090B]">
        <canvas ref={canvasRef} className="block mx-auto" />

        {status !== 'playing' && (
          <div className="absolute inset-0 bg-[#09090B]/75 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <p className="font-mono text-xs text-[#E4E4E7]">
              {status === 'won'
                ? 'MAZE CLEARED — NICE WORK'
                : status === 'gameover'
                ? `GAME OVER · SCORE ${score}`
                : 'NAVIGATE THE ADITYA MAZE'}
            </p>
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-[8px] bg-[#00E599] text-[#09090B] font-mono text-xs font-bold hover:bg-[#34D399] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              {status === 'idle' ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  PLAY
                </>
              ) : (
                <>
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  PLAY AGAIN
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Touch D-Pad for Mobile */}
      <div className="mt-4 flex sm:hidden flex-col items-center gap-1.5">
        <button
          type="button"
          aria-label="Move Up"
          onClick={() => setDirection(0, -1)}
          className="w-11 h-11 rounded-[8px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A]"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Move Left"
            onClick={() => setDirection(-1, 0)}
            className="w-11 h-11 rounded-[8px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Move Down"
            onClick={() => setDirection(0, 1)}
            className="w-11 h-11 rounded-[8px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A]"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Move Right"
            onClick={() => setDirection(1, 0)}
            className="w-11 h-11 rounded-[8px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
});

// ============================================================================
// 6. MAIN PORTFOLIO APPLICATION
// ============================================================================

export default function PortfolioApp() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // About section interactive state
  const [activeToolCat, setActiveToolCat] = useState('All');
  const [selectedToolId, setSelectedToolId] = useState('figma');
  const [expandedRoleId, setExpandedRoleId] = useState('metapercept');

  const visibleTools =
    activeToolCat === 'All'
      ? TOOLS_DATA
      : TOOLS_DATA.filter((t) => t.category === activeToolCat);

  const selectedTool =
    TOOLS_DATA.find((t) => t.id === selectedToolId) || TOOLS_DATA[0];

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT.email).catch(() => {});
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171315] antialiased selection:bg-[#1849A9] selection:text-[#FFFFFF]">
      {/* Load General Sans, Plus Jakarta Sans & JetBrains Mono */}
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=general-sans@500,600,700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        html { scroll-behavior: smooth; }
        body { font-family: 'Plus Jakarta Sans', 'General Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
        .font-display { font-family: 'General Sans', 'Plus Jakarta Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; font-variant-numeric: tabular-nums; }
      `}</style>

      {/* Skip to content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-[#171315] focus:text-[#FFFFFF] focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Sticky Minimal Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-[#171315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9] rounded-[4px]"
          >
            ADITYA
          </a>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#525866] hover:text-[#171315] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9] rounded-[4px]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[8px] border border-[#E5E7EB] bg-[#FFFFFF] text-[#171315] text-sm font-medium hover:bg-[#FAFAFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9]"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#064E3B]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
            <a
              href={CONTACT.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[8px] bg-[#171315] text-[#FFFFFF] text-sm font-medium hover:bg-[#1849A9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9] focus-visible:ring-offset-2"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            aria-label={isMobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileNavOpen}
            className="md:hidden p-2 rounded-[8px] border border-[#E5E7EB] text-[#171315]"
          >
            {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobileNavOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-[#E5E7EB] bg-[#FFFFFF]"
              aria-label="Mobile Navigation"
            >
              <div className="px-5 py-4 flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2 text-sm font-medium text-[#171315]"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-1 h-11 w-full rounded-[8px] border border-[#E5E7EB] bg-[#FFFFFF] text-[#171315] text-sm font-medium"
                >
                  {emailCopied ? 'Email copied to clipboard' : `Copy ${CONTACT.email}`}
                </button>
                <a
                  href={CONTACT.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 h-11 w-full rounded-[8px] bg-[#171315] text-[#FFFFFF] text-sm font-medium hover:bg-[#1849A9] transition-colors"
                >
                  View Resume (Google Drive)
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">
        {/* HERO SECTION */}
        <section id="top" className="pt-14 pb-12 sm:pt-20 sm:pb-16">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] text-xs font-medium text-[#525866]">
                <MapPin className="w-3.5 h-3.5 text-[#1849A9]" aria-hidden="true" />
                Aditya Mulawekar · B2B SaaS UI/UX Designer · {CONTACT.locationShort}
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[74px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#171315] mt-6 max-w-4xl mx-auto">
                Turning complex B2B workflows into clear products
              </h1>

              <p className="text-base sm:text-lg text-[#525866] leading-relaxed mt-5 max-w-2xl mx-auto">
                I design WCAG 2.1 AA compliant interfaces, scalable Figma systems, and
                AI-accelerated product workflows for enterprise engineering and technical teams.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#works"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-[#171315] text-[#FFFFFF] text-sm font-medium hover:bg-[#1849A9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9] focus-visible:ring-offset-2"
                >
                  View Featured Works
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] border border-[#E5E7EB] bg-[#FFFFFF] text-[#171315] text-sm font-medium hover:bg-[#FAFAFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
                      Copied {CONTACT.email}
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Email Aditya
                    </>
                  )}
                </button>
                <a
                  href={CONTACT.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-11 px-4 rounded-[8px] text-sm font-medium text-[#171315] hover:text-[#1849A9] underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Resume
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Compact Architectural 3-Metric Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 border border-[#E5E7EB] rounded-[12px] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB] bg-[#FFFFFF]">
              <div className="p-4 text-center">
                <div className="font-mono text-2xl font-semibold text-[#171315]">-75%</div>
                <div className="text-xs text-[#6B7280] mt-1">DITA migration steps on XmlShift</div>
              </div>
              <div className="p-4 text-center">
                <div className="font-mono text-2xl font-semibold text-[#171315]">WCAG 2.1 AA</div>
                <div className="text-xs text-[#6B7280] mt-1">7 accessibility violations resolved</div>
              </div>
              <div className="p-4 text-center">
                <div className="font-mono text-2xl font-semibold text-[#171315]">-50%</div>
                <div className="text-xs text-[#6B7280] mt-1">Design cycle time with AI workflows</div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED CASE STUDIES (COLOR-BLOCKED STICKY STACK) */}
        <section id="works" className="py-10 sm:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#171315]">
                  Selected works
                </h2>
                <p className="text-sm sm:text-base text-[#525866] mt-2 max-w-xl">
                  Four product case studies ordered by signal strength — with interactive UI
                  previews and transparent decision-making.
                </p>
              </div>
              <a
                href={CONTACT.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171315] hover:text-[#1849A9] underline underline-offset-4"
              >
                Full Behance profile
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-8">
              {FEATURED_CASE_STUDIES.map((study) => (
                <article
                  key={study.id}
                  style={{ backgroundColor: study.bgHex }}
                  className={`lg:sticky ${study.stickyTop} rounded-[16px] border ${study.borderClass} text-[#FFFFFF] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}
                >
                  {/* Left Column */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-white/10 border border-white/15 font-mono text-[11px] text-white/90">
                      {study.signalTag}
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-tight">
                        {study.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 mt-2">{study.role}</p>
                    </div>

                    <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                      {study.summary}
                    </p>

                    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/15">
                      {study.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-mono text-xl sm:text-2xl font-semibold">
                            {m.value}
                          </div>
                          <div className="text-xs text-white/75 mt-0.5">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {study.isConfidential ? (
                        <span className="inline-flex items-center gap-2 h-11 px-4 rounded-[8px] bg-white/10 border border-white/25 text-white/95 text-xs sm:text-sm font-mono">
                          <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          NDA Company Project · Walkthrough on Request
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => setActiveCaseStudy(study)}
                            className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-[#FFFFFF] text-[#171315] text-sm font-semibold hover:bg-[#F4F5F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171315]"
                          >
                            Read Case Study
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                          {study.behanceUrl && (
                            <a
                              href={study.behanceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-[8px] border border-white/30 text-[#FFFFFF] text-sm font-medium hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                            >
                              View on Behance
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Interactive Coded UI Mockup */}
                  <div className="lg:col-span-6">
                    <CaseStudyMockup id={study.id} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FEW MORE WORKS / ARCHIVE */}
        <section id="archive" className="py-16 border-t border-[#E5E7EB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#171315]">
                Few more works
              </h2>
              <p className="text-sm sm:text-base text-[#525866] mt-2">
                Selected experiments and visual direction.
              </p>
            </div>

            <div className="space-y-8">
              {ARCHIVE_PROJECTS.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-[12px] border border-[#E5E7EB] bg-[#FFFFFF]"
                >
                  {/* Studio Framed Visual */}
                  <div className="lg:col-span-6 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[10px] p-6">
                    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-4 space-y-3">
                      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                        </div>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-[#171315] text-[#FFFFFF]">
                          {item.tag}
                        </span>
                      </div>
                      <div className="grid grid-cols-12 gap-3 pt-1">
                        <div className="col-span-7 space-y-2">
                          <div className="h-3 w-3/4 bg-[#171315] rounded-[2px]" />
                          <div className="h-2 w-full bg-[#E5E7EB] rounded-[2px]" />
                          <div className="h-2 w-5/6 bg-[#E5E7EB] rounded-[2px]" />
                          <div className="h-7 w-28 bg-[#1849A9] rounded-[4px] mt-3" />
                        </div>
                        <div className="col-span-5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[6px] p-2.5 flex flex-col justify-between">
                          <div className="font-mono text-[10px] text-[#6B7280]">AI WIREFRAME</div>
                          <div className="font-mono text-sm font-semibold text-[#171315]">
                            5–6d saved
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Narrative */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="font-mono text-xs text-[#6B7280]">{item.meta}</div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#171315]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                      {item.summary}
                    </p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-[#171315] text-[#FFFFFF] text-sm font-medium hover:bg-[#1849A9] transition-colors"
                    >
                      {item.ctaLabel}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT, VISUAL TOOLKIT, WORK EXPERIENCE, ACADEMICS & CREDENTIALS */}
        <section id="about" className="py-16 border-t border-[#E5E7EB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
            {/* Part A: Human Story & Studio Snapshot */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#171315]">
                  About me
                </h2>
                <p className="text-base text-[#171315] leading-relaxed">
                  I am a Computer Engineering graduate turned B2B SaaS UI/UX Designer based in
                  Pune. Because I understand how HTML, CSS, and component trees behave in
                  production, my Figma files hand off cleanly without layout surprises.
                </p>
                <p className="text-base text-[#525866] leading-relaxed">
                  My focus sits at the intersection of structured information architecture,
                  WCAG 2.1 AA accessibility, and AI-assisted design workflows that cut
                  wireframing cycles in half while raising craft.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-[12px] border border-[#E5E7EB] bg-[#FAFAFA] p-6 space-y-4">
                <div className="font-mono text-xs font-semibold text-[#1849A9]">
                  STUDIO SNAPSHOT
                </div>
                <dl className="divide-y divide-[#E5E7EB] text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B7280]">Base</dt>
                    <dd className="font-medium text-[#171315]">{CONTACT.locationShort}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B7280]">Core Focus</dt>
                    <dd className="font-medium text-[#171315]">B2B SaaS &amp; Design Systems</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B7280]">Velocity</dt>
                    <dd className="font-mono font-medium text-[#171315]">-50% with AI stack</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B7280]">Recognition</dt>
                    <dd className="font-medium text-[#171315]">Young Performer, 2026</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Part B: Visual App Icon Toolkit Dock */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#171315]">
                    Daily toolkit
                  </h3>
                  <p className="text-sm text-[#6B7280] mt-1">
                    Select any app icon to see how it fits into my product workflow.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 p-1 rounded-[10px] border border-[#E5E7EB] bg-[#FAFAFA]">
                  {TOOL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveToolCat(cat)}
                      className={`relative px-3 py-1.5 rounded-[7px] text-xs font-medium transition-colors ${
                        activeToolCat === cat
                          ? 'text-[#FFFFFF]'
                          : 'text-[#525866] hover:text-[#171315]'
                      }`}
                    >
                      {activeToolCat === cat && (
                        <motion.span
                          layoutId="activeToolTab"
                          className="absolute inset-0 rounded-[7px] bg-[#171315]"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                {visibleTools.map((tool) => {
                  const isSelected = tool.id === selectedTool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setSelectedToolId(tool.id)}
                      className={`p-3.5 rounded-[10px] border text-left flex flex-col items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1849A9] ${
                        isSelected
                          ? 'border-[#171315] bg-[#FAFAFA]'
                          : 'border-[#E5E7EB] bg-[#FFFFFF] hover:border-[#9CA3AF]'
                      }`}
                    >
                      <ToolAppIcon id={tool.id} />
                      <span className="text-xs font-medium text-[#171315] text-center">
                        {tool.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-[10px] border border-[#E5E7EB] bg-[#FAFAFA] flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2.5 shrink-0">
                  <ToolAppIcon id={selectedTool.id} />
                  <span className="font-mono text-xs font-semibold text-[#171315]">
                    How I use {selectedTool.name}:
                  </span>
                </div>
                <p className="text-sm text-[#525866]">{selectedTool.usage}</p>
              </div>
            </div>

            {/* Part C: Work Experience */}
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#171315]">
                  Work experience
                </h3>
                <p className="text-sm text-[#6B7280] mt-1">
                  End-to-end B2B SaaS product design, accessibility audits, and Figma systems.
                </p>
              </div>

              <div className="space-y-3">
                {EXPERIENCE_TIMELINE.map((role) => {
                  const isOpen = expandedRoleId === role.id;
                  return (
                    <div
                      key={role.id}
                      className="rounded-[12px] border border-[#E5E7EB] bg-[#FFFFFF] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedRoleId(isOpen ? null : role.id)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFAFA] transition-colors"
                      >
                        <div>
                          <div className="font-mono text-xs text-[#1849A9] font-semibold">
                            {role.period} · {role.location}
                          </div>
                          <h4 className="font-display text-xl font-semibold text-[#171315] mt-1">
                            {role.role}
                          </h4>
                          <p className="text-sm text-[#525866]">{role.org}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6B7280] shrink-0">
                          {isOpen ? 'Hide details' : 'View impact'}
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-[#E5E7EB]"
                          >
                            <ul className="p-5 sm:p-6 space-y-2.5 bg-[#FAFAFA]">
                              {role.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 text-sm text-[#171315]"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Part D: Academic Foundation (Distinct 2-Column Degree Dossier Grid) */}
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#171315]">
                  Academic foundation
                </h3>
                <p className="text-sm text-[#6B7280] mt-1">
                  Computer Engineering training that grounds my design systems in real front-end constraints.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {EDUCATION_DOSSIERS.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-[12px] border border-[#E5E7EB] bg-[#FFFFFF] flex flex-col justify-between overflow-hidden"
                  >
                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-10 h-10 rounded-[8px] border border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-center text-[#171315]">
                          <GraduationCap className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-lg font-semibold text-[#171315]">
                            {edu.scoreValue}
                          </div>
                          <div className="font-mono text-[10px] text-[#6B7280]">
                            {edu.scoreLabel}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-display text-lg font-semibold text-[#171315]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm text-[#525866] mt-1">{edu.institution}</p>
                        <p className="text-xs text-[#6B7280] mt-2">{edu.focus}</p>
                        {edu.campusNote && (
                          <p className="mt-2.5 pt-2.5 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
                            <span className="font-medium text-[#171315]">Campus activity:</span>{' '}
                            {edu.campusNote}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-6 py-3 bg-[#FAFAFA] border-t border-[#E5E7EB] flex items-center justify-between font-mono text-xs text-[#6B7280]">
                      <span>{edu.location}</span>
                      <span>{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Part E: Verified Credentials & Honors */}
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#171315]">
                  Credentials &amp; honors
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CREDENTIAL_PASSES.map((pass) => (
                  <div
                    key={pass.id}
                    style={
                      !pass.dark && pass.accentHex
                        ? { borderTopColor: pass.accentHex, borderTopWidth: '3px' }
                        : undefined
                    }
                    className={`rounded-[12px] border p-5 flex flex-col justify-between gap-4 ${
                      pass.dark
                        ? 'bg-[#171315] border-[#27272A] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#E5E7EB] text-[#171315]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] font-semibold ${
                            pass.dark ? 'text-[#00E599]' : 'text-[#6B7280]'
                          }`}
                        >
                          {pass.badge}
                        </span>
                        <Award
                          className={`w-4 h-4 ${
                            pass.dark ? 'text-[#00E599]' : 'text-[#171315]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="font-display text-base font-semibold">{pass.title}</h4>
                      <p
                        className={`text-xs font-medium ${
                          pass.dark ? 'text-white/80' : 'text-[#525866]'
                        }`}
                      >
                        {pass.issuer}
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          pass.dark ? 'text-white/70' : 'text-[#6B7280]'
                        }`}
                      >
                        {pass.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* PURE DARK FOOTER & PLAYABLE "ADITYA" PAC-MAN ARCADE */}
      <footer id="contact" className="bg-[#09090B] text-[#FFFFFF] border-t border-[#27272A] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto space-y-5">
            <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
              Let&apos;s Talk
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Open to B2B SaaS Product Design and UI/UX Design roles. Reach out directly for
              full NDA project walkthroughs or collaboration.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-[#FFFFFF] text-[#09090B] text-sm font-semibold hover:bg-[#00E599] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E599]"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Copied {CONTACT.email}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    {CONTACT.email}
                  </>
                )}
              </button>
              <a
                href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 h-11 px-4 rounded-[8px] border border-[#27272A] text-sm text-[#E4E4E7] hover:border-[#52525B] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {CONTACT.phone}
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]">
            <div className="flex items-center gap-5">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                Behance
              </a>
              <a
                href={CONTACT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                Resume
              </a>
            </div>
            <div className="font-mono">© {new Date().getFullYear()} {CONTACT.shortName}</div>
          </div>

          {/* Playable ADITYA Pac-Man Arcade */}
          <AdityaPacManArcade />
        </div>
      </footer>

      {/* Case Study Thinking Modal */}
      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </div>
  );
}