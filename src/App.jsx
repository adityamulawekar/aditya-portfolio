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
// 2. INLINE SVG APP ICONS FOR TOOLKIT DOCK
// ============================================================================

const ToolAppIcon = memo(function ToolAppIcon({ id }) {
  switch (id) {
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" />
          <path d="M12 9h3a3 3 0 1 1 0 6h-3V9Z" fill="#1ABCFE" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
        </svg>
      );
    case 'xd':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#470137" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FF61F6" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Xd
          </text>
        </svg>
      );
    case 'wcag':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#064E3B" />
          <text x="12" y="15" textAnchor="middle" fill="#00E599" fontSize="8.5" fontWeight="700" fontFamily="monospace">
            AA
          </text>
        </svg>
      );
    case 'material':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#1849A9" />
          <path d="M7 8.5h10v7H7z" fill="#FFFFFF" />
          <path d="M7 8.5l5 4.5 5-4.5" fill="none" stroke="#1849A9" strokeWidth="1.5" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#D97757" />
          <path d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#10A37F" />
          <circle cx="12" cy="12" r="5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="12" cy="12" r="1.8" fill="#FFFFFF" />
        </svg>
      );
    case 'stitch':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#1A73E8" />
          <path d="M12 5.5L13.8 10.2L18.5 12L13.8 13.8L12 18.5L10.2 13.8L5.5 12L10.2 10.2Z" fill="#FFFFFF" />
        </svg>
      );
    case 'illustrator':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#330000" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FF9A00" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Ai
          </text>
        </svg>
      );
    case 'photoshop':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#001E36" />
          <text x="12" y="15.5" textAnchor="middle" fill="#31A8FF" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Ps
          </text>
        </svg>
      );
    case 'premiere':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#00005B" />
          <text x="12" y="15.5" textAnchor="middle" fill="#9999FF" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Pr
          </text>
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#00C4CC" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            C
          </text>
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#E34F26" />
          <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="monospace">
            H5
          </text>
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#1572B6" />
          <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="monospace">
            CS
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <text x="12" y="15.5" textAnchor="middle" fill="#171315" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            JS
          </text>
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