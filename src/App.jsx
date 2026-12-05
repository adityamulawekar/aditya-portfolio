import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import {
  ArrowLeft,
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
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Lock,
  Sun,
  Moon,
  Image as ImageIcon,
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
    slug: 'xmlshift',
    signalTag: 'End-to-End B2B SaaS · Flagship',
    title: 'XmlShift — Enterprise B2B SaaS Workflow',
    role: 'Sole UI/UX Designer · Research, IA, Pipeline UX, Design System',
    summary:
      'Technical writers faced a fragmented, black-box pipeline when converting HTML and DOCX files into DITA XML. I designed a single-click automated pipeline with real-time 6-stage visibility.',
    bgHex: '#12398A',
    borderClass: 'border-white/15',
    stickyTop: 'lg:top-[84px]',
    behanceUrl:
      'https://www.behance.net/gallery/258050741/XmlShift-Enterprise-B2B-SaaS-Workflow',
    isConfidential: false,
    image: {
      src: '/images/1.jpg',
      alt: 'XmlShift Zero-Touch DITA Migration Engine enterprise B2B SaaS pipeline UI showing automated 6-stage DOCX to DITA conversion',
      variant: 'landscape',
      bgHex: '#0B1120',
      aspectLabel: '16:10 · Landscape Dashboard',
      caption: 'Figure 01 · Automated DOCX-to-DITA pipeline with real-time 6-stage telemetry and direct GitHub handoff.',
    },
    metrics: [
      { value: '75%', label: 'Fewer steps' },
      { value: '25%', label: 'Faster onboarding' },
      { value: '6', label: 'Stages visualized' },
    ],
    editorial: {
      metaLine: 'B2B Enterprise SaaS · 2026 · Web Application',
      thesis:
        'Turning a manual 5-gate XML conversion wizard into a zero-touch automated pipeline with live stage telemetry.',
      ledger: {
        role: 'Sole UI/UX Designer',
        timeline: 'Jul 2025 – Feb 2026',
        platformTools: 'Web SaaS · Figma, WCAG 2.1 AA',
        primaryOutcome: '75% fewer manual steps',
      },
      contextProblem:
        'Enterprise technical writers migrating legacy HTML and DOCX specifications into OASIS DITA XML had to run manual validation scripts and opaque batch uploads. When a conversion failed, writers had no visibility into which backend step broke or why, creating onboarding delays and engineering support tickets.',
      frictionPoints: [
        'Five disconnected manual handoffs between file upload, pre-flight validation, XML transformation, and repository push.',
        'Raw parser error logs exposed to non-technical writers without plain-language recovery guidance.',
        'No live progress feedback during long batch conversions, causing duplicate uploads and abandoned sessions.',
      ],
      constraintCallout:
        'Engineering constraint: The backend XML parser ran 6 fixed asynchronous stages that could not be merged. The interface had to make backend latency feel transparent without exposing raw terminal noise.',
      ownershipBullets: [
        'Owned end-to-end UX research, task analysis, and user journey mapping with enterprise technical writers.',
        'Architected the 6-stage live pipeline status model (Upload, Pre-Flight Check, Transformation, Post-Flight Check, Enrichment, Ready) and 1-click GitHub push handoff.',
        'Built the responsive Figma Auto Layout component library and partnered with front-end engineers through QA.',
      ],
      tradeoffs: [
        {
          rejected: 'Exposing live raw XML parser logs directly in the primary workspace.',
          shipped: 'Abstracted the pipeline into 6 scannable status nodes with plain-language summaries and an expandable XML report drawer for power users.',
        },
        {
          rejected: 'Requiring manual confirmation clicks between each backend validation gate.',
          shipped: 'Single-click asynchronous execution that auto-advances across all 6 stages and only pauses on blocking schema errors.',
        },
      ],
      whatChanged:
        'In v1 usability walkthroughs, writers hesitated after conversion finished because the download archive and GitHub sync buttons carried equal visual weight. In v2, I separated "Conversion Stage Reports" from "Next Actions", making direct repository synchronization the clear primary continuation while keeping stage reports one click away.',
      outcomePoints: [
        'Reduced manual migration steps by 75% through a single-click automated pipeline.',
        'Cut new user onboarding time by 25%, validated during task-analysis sessions.',
        'Eliminated the black-box conversion experience with live visibility across all 6 backend stages.',
      ],
      reflection:
        'Enterprise tools rarely need more controls on screen. Giving technical writers predictable state visibility and one clear recovery path mattered far more than exposing every backend parameter.',
    },
  },
  {
    id: 'safety-ux',
    slug: 'women-safety-ux',
    signalTag: 'Research-Driven Concept',
    title: 'Women Ride-Hailing Safety UX',
    role: 'Product Designer · User Interviews, Journey Mapping, Emergency Flows',
    summary:
      'Late-night riders lacked fast, low-friction ways to escalate emergencies without navigating multiple screens. I designed a calm, high-contrast safety cockpit with 2-second hold-to-SOS 112 dispatch and zero-tap live tracking.',
    bgHex: '#B84315',
    borderClass: 'border-white/15',
    stickyTop: 'lg:top-[104px]',
    behanceUrl:
      'https://www.behance.net/gallery/253378991/Women-Ride-Hailing-Safety-UX',
    isConfidential: false,
    image: {
      src: '/images/UX-Case-Study-2.png',
      alt: 'Women Ride-Hailing Safety UX mobile Safety Dashboard showing live tracking, driver details, and 2-second press-and-hold 112 SOS button',
      variant: 'portrait',
      bgHex: null,
      aspectLabel: '9:19 · Mobile Phone Mockup',
      caption: 'Figure 01 · High-contrast mobile Safety Dashboard with 2-second press-and-hold 112 SOS trigger and trusted-contact quick actions.',
    },
    metrics: [
      { value: '112', label: 'Direct dispatch' },
      { value: '2s', label: 'Hold-to-SOS' },
      { value: '0-Tap', label: 'Live tracking' },
    ],
    editorial: {
      metaLine: 'Mobile Product Concept · 2025 · iOS & Android',
      thesis:
        'Designing a calm, thumb-reachable late-night safety cockpit that escalates to 112 and trusted contacts without accidental triggers.',
      ledger: {
        role: 'Product Designer',
        timeline: '4 Weeks · Concept Sprint',
        platformTools: 'Mobile · Figma, User Interviews',
        primaryOutcome: '2s intentional 112 SOS flow',
      },
      contextProblem:
        'Existing ride-hailing apps bury emergency controls inside nested menus or require multi-step confirmations. During high-stress late-night commutes, riders need immediate access to location sharing, driver verification, and emergency dispatch without reading dense screens.',
      frictionPoints: [
        'Emergency actions hidden 3 to 4 taps deep behind profile or trip-support menus.',
        'High anxiety around accidental emergency calls when SOS buttons use single-tap triggers.',
        'Fragmented sharing flows that force riders to switch apps to send live trip details to family.',
      ],
      constraintCallout:
        'Ergonomic constraint: Under stress or in a moving vehicle, fine motor accuracy drops. Every critical action had to sit in the natural thumb zone with clear visual confirmation and zero ambiguity.',
      ownershipBullets: [
        'Conducted qualitative interviews with daily female commuters to map late-night ride anxiety triggers.',
        'Defined the information architecture for the active-trip Safety Dashboard and emergency escalation states.',
        'Designed high-contrast mobile UI components and interactive Figma prototypes for usability testing.',
      ],
      tradeoffs: [
        {
          rejected: 'A single-tap full-width red SOS bar pinned to the bottom of the screen.',
          shipped: 'A centered 2-second press-and-hold SOS trigger that prevents pocket dials while remaining unmistakable in an emergency.',
        },
        {
          rejected: 'Requiring riders to manually toggle live tracking after boarding.',
          shipped: 'Zero-tap live tracking enabled automatically once a trip starts, paired with a persistent status pill and 1-tap trusted-contact link sharing.',
        },
      ],
      whatChanged:
        'Early prototypes displayed only the SOS button and a map, which left testers unsure whether their driver details were automatically attached to an alert. In v2, I surfaced the verified driver card, vehicle plate, trip time, and an explicit note confirming that holding SOS dispatches directly to 112 and trusted contacts.',
      outcomePoints: [
        'Direct 112 emergency dispatch bundling live GPS coordinates and vehicle registration details.',
        '2-second press-and-hold activation balancing speed with protection against accidental triggers.',
        'Zero-tap live tracking and 1-tap location link sharing for trusted contacts.',
      ],
      reflection:
        'Safety UX should feel reassuring rather than alarming. Calm hierarchy and explicit confirmation copy reduced rider hesitation more effectively than loud warning banners.',
    },
  },
  {
    id: 'presto',
    slug: 'presto-assistant',
    signalTag: 'Targeted UX Redesign',
    title: "Redesigning Presto's Assistant Page",
    role: 'UI/UX Designer · Heuristic Audit, Visual Hierarchy, Responsive Redesign',
    summary:
      'Users struggled with visual noise and buried actions on the legacy assistant workspace. I restructured the hierarchy around 1-click task launches, clear AI credit visibility, and a guided empty state.',
    bgHex: '#181A20',
    borderClass: 'border-[#2A2D37]',
    stickyTop: 'lg:top-[124px]',
    behanceUrl:
      'https://www.behance.net/gallery/229306239/Redesigning-Prestos-Assistant-Page',
    isConfidential: false,
    image: {
      src: '/images/Desktop-1.png',
      alt: 'Presto AI Assistant dark-mode desktop interface showing left navigation, AI credit tracker, prompt bar, and quick task chips',
      variant: 'landscape',
      bgHex: '#0F1115',
      aspectLabel: '16:10 · Dark Desktop UI',
      caption: 'Figure 01 · Redesigned Presto AI Assistant workspace featuring guided empty state, 1-click task launch, and persistent credit visibility.',
    },
    metrics: [
      { value: '1-Click', label: 'Task launch' },
      { value: 'Clear', label: 'Credit visibility' },
      { value: 'Guided', label: 'Empty state' },
    ],
    editorial: {
      metaLine: 'AI Workspace Redesign · 2025 · Desktop Web',
      thesis:
        'Replacing a cluttered AI assistant screen with a focused dark-mode workspace, guided prompt chips, and transparent usage limits.',
      ledger: {
        role: 'UI/UX Designer',
        timeline: '2 Weeks · Heuristic Redesign',
        platformTools: 'Desktop Web · Figma, Heuristic Audit',
        primaryOutcome: 'Guided 1-click task launch',
      },
      contextProblem:
        "Presto's legacy assistant page presented competing toolbars, low-contrast secondary labels, and a blank canvas that left new users unsure how to start. Users also hit AI credit limits unexpectedly because remaining quota was buried in account settings.",
      frictionPoints: [
        'Blank empty state with no starter prompts or clear call to create a first task.',
        'Hidden AI credit usage causing unexpected mid-session interruptions.',
        'Visual noise from ungrouped navigation items and inconsistent dark-surface contrast.',
      ],
      constraintCallout:
        'Design constraint: The redesign needed to preserve all existing sidebar destinations (Home, Assistant, Actions, Reports, Helpers, Spaces, Marketplace) while making the central prompting canvas feel calm and immediately actionable.',
      ownershipBullets: [
        'Ran a heuristic usability audit covering contrast ratios, empty-state guidance, and keyboard navigation.',
        'Rebuilt the dark-mode surface hierarchy, sidebar grouping, and command-bar prompt composer.',
        'Introduced inline starter prompt chips and a persistent plan/credit indicator in the lower-left sidebar.',
      ],
      tradeoffs: [
        {
          rejected: 'Showing a dense grid of 12+ template cards on the empty assistant screen.',
          shipped: 'A single focused "+ New Task" action paired with two lightweight starter chips ("Summarize last week\'s report", "Create onboarding checklist") directly under the prompt bar.',
        },
        {
          rejected: 'Hiding plan quota inside Settings to keep the sidebar minimal.',
          shipped: 'Placed a compact "25 of 25 AI credits left" meter in the sidebar footer and a dismissible tip about long chats near the composer.',
        },
      ],
      whatChanged:
        'During design critique, the first dark-mode pass used pure black (#000000) backgrounds that made text edges harsh during long reading sessions. I shifted to layered warm-charcoal surfaces with clear border separation and elevated contrast on interactive controls.',
      outcomePoints: [
        '1-click task launch from the empty state with guided starter prompts.',
        'Persistent AI credit visibility in the sidebar without interrupting the prompt flow.',
        'Cleaner visual hierarchy across navigation, history, and multimodal prompt input.',
      ],
      reflection:
        'Empty states are the real onboarding of an AI product. Giving users one obvious next action and transparent credit limits removes hesitation before they type their first prompt.',
    },
  },
  {
    id: 'docmanager',
    slug: 'docmanager',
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
    image: null,
    metrics: [
      { value: '30%', label: 'Faster retrieval' },
      { value: '7', label: 'WCAG issues fixed' },
      { value: '2x', label: 'Faster navigation' },
    ],
    editorial: null,
  },
];

const PUBLIC_CASE_STUDIES = FEATURED_CASE_STUDIES.filter((s) => !s.isConfidential);

const ARCHIVE_PROJECTS = [
  {
    id: 'b2b-corporate-web',
    tag: 'WEB · AI WORKFLOW',
    meta: '2025 · Responsive B2B Web',
    statusLabel: 'Shipped in-house · Previous role',
    title: 'B2B Corporate Website Redesign',
    summary:
      'Redesigned a multi-page B2B corporate marketing website with responsive Figma Auto Layout grids, WCAG 2.1 AA contrast compliance, and AI-accelerated wireframing that saved 5–6 days per sprint.',
    note: 'Figma files and before/after flows are available to walk through live on a call.',
    href: '#contact',
    ctaLabel: 'Request live walkthrough',
  },
];

const TOOL_CATEGORIES = [
  'All',
  'UI & Systems',
  'AI Workflow',
  'Visual & Motion',
  'Front-End',
];

const TOOLS_DATA = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI & Systems',
    usage:
      'Primary workspace for Auto Layout design systems, component variants, interactive prototypes, and developer handoff.',
  },
  {
    id: 'xd',
    name: 'Adobe XD',
    category: 'UI & Systems',
    usage:
      'Legacy enterprise prototype reviews, stakeholder walkthroughs, and migrating older product files into Figma.',
  },
  {
    id: 'wcag',
    name: 'WCAG 2.1 AA',
    category: 'UI & Systems',
    usage:
      'Contrast auditing, keyboard focus order, target sizing, and screen-reader semantics baked into every UI spec.',
  },
  {
    id: 'material',
    name: 'Material',
    category: 'UI & Systems',
    usage:
      'Reference architecture for elevation, density tokens, and predictable enterprise component ergonomics.',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Workflow',
    usage:
      'UX copy refinement, edge-case flow stress-testing, and rapid interactive React/Tailwind prototyping.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Workflow',
    usage:
      'User interview synthesis, information architecture clustering, and heuristic audit checklists.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'AI Workflow',
    usage:
      'Competitive research synthesis, content modeling, and accelerated wireframe exploration.',
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    category: 'Visual & Motion',
    usage:
      'Custom vector iconography, crisp empty-state illustrations, and SVG optimization for production UI.',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'Visual & Motion',
    usage:
      'High-resolution UI mockups, visual asset retouching, and presentation frames for case studies.',
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    category: 'Visual & Motion',
    usage:
      'Editing short product walkthrough reels and interactive prototype demos for stakeholder reviews.',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Visual & Motion',
    usage:
      'Fast stakeholder decks, sprint summary visuals, and non-design team templates.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Front-End',
    usage:
      'Semantic landmark structure, accessible form controls, and ARIA-ready markup during engineering QA.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Front-End',
    usage:
      'Flexbox/Grid responsiveness, design token custom properties, and motion-safe transitions.',
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'Front-End',
    usage:
      'Building functional interactive prototypes and speaking the same state/component language as engineers.',
  },
];

// ============================================================================
// 2. TOOLKIT BRAND SVGS (UPLOADED SVGS + WCAG 2.1 AA BADGE)
// ============================================================================

const ToolAppIcon = memo(function ToolAppIcon({ id }) {
  switch (id) {
    case 'figma':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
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
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#470137" d="M22.667 1.6h82.666C117.867 1.6 128 11.733 128 24.267v79.466c0 12.534-10.133 22.667-22.667 22.667H22.667C10.133 126.4 0 116.267 0 103.733V24.267C0 11.733 10.133 1.6 22.667 1.6" />
          <path fill="#ff61f6" d="m67.307 34.4l-16 26.4l17.066 28c.107.213.16.427.107.64s-.267.053-.587.107H55.68c-.853 0-1.44-.054-1.813-.587c-1.12-2.24-2.294-4.427-3.414-6.667c-1.12-2.186-2.346-4.426-3.626-6.72s-2.56-4.586-3.84-6.933h-.107c-1.12 2.293-2.347 4.587-3.573 6.88a899 899 0 0 0-3.627 6.827c-1.227 2.24-2.453 4.533-3.68 6.72c-.213.533-.64.586-1.227.586H19.04c-.213 0-.373.107-.373-.16a.74.74 0 0 1 .106-.586l16.587-27.2l-16.16-27.36c-.16-.214-.213-.427-.107-.534c.107-.16.32-.213.534-.213h12.106c.267 0 .534.053.747.107c.213.106.373.266.533.48c1.014 2.293 2.187 4.586 3.414 6.88c1.28 2.293 2.506 4.533 3.84 6.773c1.28 2.24 2.453 4.48 3.573 6.773h.107c1.12-2.346 2.293-4.64 3.466-6.88s2.4-4.48 3.627-6.72s2.4-4.533 3.573-6.72c.054-.213.16-.426.32-.533c.214-.107.427-.16.694-.107H66.88a.49.49 0 0 1 .587.374c.053.053-.054.266-.16.373m24.64 56.267c-3.947.053-7.894-.747-11.467-2.4c-3.36-1.547-6.133-4.107-8.053-7.254c-1.974-3.253-2.934-7.306-2.934-12.16c-.053-3.946.96-7.84 2.934-11.253c2.026-3.467 4.96-6.347 8.48-8.267c3.733-2.08 8.213-3.093 13.493-3.093c.267 0 .64 0 1.12.053c.48.054 1.013.054 1.653.107V29.547c0-.374.16-.587.534-.587h10.826c.267-.053.48.16.534.373v50.88c0 .96.053 2.027.106 3.2c.107 1.12.16 2.187.214 3.094c0 .373-.16.693-.534.853a40.7 40.7 0 0 1-8.693 2.56c-2.72.48-5.44.747-8.213.747M97.173 80V56.533c-.48-.106-.96-.213-1.44-.266a19 19 0 0 0-1.76-.107c-2.08 0-4.16.427-6.026 1.387a11.96 11.96 0 0 0-4.534 3.946c-1.173 1.707-1.76 4-1.76 6.774a14.9 14.9 0 0 0 .907 5.493c.533 1.44 1.333 2.72 2.4 3.787a9.2 9.2 0 0 0 3.627 2.133c1.44.48 2.933.693 4.426.693c.8 0 1.547-.053 2.24-.106c.694.053 1.28-.054 1.92-.267" />
        </svg>
      );
    case 'wcag':
      return (
        <span className="h-8 px-1.5 rounded-[5px] bg-[#FFFFFF] border border-[var(--border-hairline)] inline-flex items-center justify-center shrink-0">
          <img
            src="https://www.w3.org/WAI/WCAG21/wcag2.1AA-v"
            alt="Level AA conformance, W3C Web Content Accessibility Guidelines 2.1"
            className="h-6 w-auto object-contain"
          />
        </span>
      );
    case 'material':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h32v32H0z" fill="none" />
          <path fill="#1b50e0" d="M16 0C7.172 0 0 7.172 0 16s7.172 16 16 16s16-7.172 16-16S24.828 0 16 0m0 1c3.828 0 7.307 1.443 9.958 3.802H6.041A14.92 14.92 0 0 1 15.999 1zM6.417 5.802h19.167l-9.583 19.161zm-1.615.24v19.917A14.92 14.92 0 0 1 1 16.001c0-3.828 1.443-7.307 3.802-9.958zm22.396 0A14.92 14.92 0 0 1 31 16c0 3.828-1.443 7.307-3.802 9.958zm-21.396.76L15.5 26.198H5.802zm20.396 0v19.396H16.5l9.703-19.396zM6.042 27.198h19.917C23.219 29.651 19.673 31 16.001 31s-7.219-1.349-9.958-3.802z" />
        </svg>
      );
    case 'claude':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#d97757" d="m25.144 85.096l25.159-14.118l.421-1.23l-.421-.68h-1.23l-4.21-.26l-14.377-.388l-12.466-.518l-12.078-.648l-3.044-.648l-2.85-3.755l.292-1.879l2.558-1.716l3.659.324l8.095.55l12.143.842l8.807.519l13.05 1.36h2.072l.292-.842l-.713-.518l-.55-.519l-12.564-8.516l-13.6-9.002l-7.123-5.18l-3.853-2.623l-1.943-2.461l-.842-5.375l3.497-3.853l4.695.323l1.198.324l4.76 3.659l10.168 7.869l13.276 9.779l1.943 1.619l.777-.55l.097-.39l-.875-1.457l-7.22-13.049l-7.707-13.276l-3.432-5.504l-.907-3.304c-.323-1.36-.55-2.492-.55-3.885L33.53.712L35.73 0l5.311.713l2.235 1.942l3.302 7.545l5.343 11.884l8.29 16.158l2.428 4.792l1.295 4.436l.486 1.36h.842v-.777l.68-9.099l1.263-11.172l1.23-14.377l.421-4.047L70.864 4.5l3.983-2.623l3.109 1.49l2.558 3.658l-.356 2.364l-1.522 9.876l-2.979 15.478l-1.943 10.362h1.133l1.296-1.295l5.245-6.962l8.808-11.01l3.886-4.37l4.533-4.825l2.914-2.3h5.505l4.047 6.023l-1.813 6.218l-5.666 7.188l-4.696 6.087l-6.735 9.067l-4.21 7.253l.39.583l1.003-.097l15.219-3.238l8.224-1.49l9.811-1.683l4.437 2.072l.485 2.105l-1.748 4.306l-10.491 2.59l-12.305 2.461l-18.328 4.34l-.226.162l.259.323l8.257.778l3.53.194h8.645l16.093 1.198l4.21 2.784l2.525 3.4l-.421 2.59l-6.476 3.304l-8.743-2.073l-20.4-4.857l-6.993-1.749h-.972v.583l5.829 5.7l10.685 9.649l13.373 12.434l.68 3.076l-1.716 2.429l-1.813-.26l-11.754-8.84l-4.534-3.982l-10.264-8.646h-.68v.907l2.364 3.465l12.499 18.78l.647 5.764l-.906 1.878l-3.238 1.133l-3.562-.647l-7.318-10.265l-7.545-11.56l-6.087-10.361l-.745.421l-3.595 38.694l-1.683 1.975l-3.886 1.49l-3.238-2.46l-1.716-3.984l1.716-7.868l2.072-10.265l1.684-8.16l1.522-10.135l.906-3.368l-.064-.226l-.745.097l-7.642 10.492l-11.624 15.704l-9.197 9.843l-2.201.875l-3.82-1.976l.355-3.53l2.137-3.14l12.726-16.19l7.674-10.038l4.954-5.796l-.033-.842h-.29L22.066 98.987l-6.023.777l-2.59-2.429l.324-3.982l1.23-1.296l10.168-6.994Z" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-8 h-8 shrink-0 text-[var(--text-primary)]" aria-hidden="true">
          <path d="M0 0h512v512H0z" fill="none" />
          <path fill="currentColor" d="M132.4 291.9c-18.9-11-31.9-35-31.9-58c0-27.5 16.8-52.2 42.2-61.8v79.6c0 4.5 1.7 7.6 5.8 10l87.5 50.8l-30.9 17.8c-1.7 1-4.5 1-6.2 0zm31.6-42.2l30.6 18.2V166.6c0-4.5 1.7-7.6 5.8-10l69-40.2c-11.7-9.3-26.1-14.4-41.2-14.4c-38.8 0-67.3 28.1-67.3 65.6v76.5c0 2.5.7 4.2 3.1 5.6m48.8 29.1l41.5 23.3l41.2-23.3v-49.4l-41.2-23.3l-41.5 23.3zm0-105v35.7l87.5-51.1c4.1-2.4 7.9-2.1 11.3 0l69.3 40.5c.7-3.1.7-6.9.7-9.6c0-34.7-26.4-66.9-68.3-66.9c-11 0-22.3 2.4-31.2 7.6l-66.2 38.4c-2.5 1.3-3.1 3-3.1 5.4M512 256c0 141.4-114.6 256-256 256S0 397.4 0 256S114.6 0 256 0s256 114.6 256 256m-85.7 18.4c0-24-10.3-47-29.2-63.8c1.7-7.2 3.1-14.8 3.1-22c0-48.4-39.5-84.8-84.8-84.8c-9.3 0-18.5 1.7-27.5 4.8c-15.4-15.4-36.4-25.1-59.7-25.1c-41.2 0-75.5 29.5-83.1 68.7c-38.4 9.6-63.2 45.3-63.2 81.7c0 24 10.3 47 29.2 63.8c-1.7 7.2-3.1 14.8-3.1 22c0 48.4 39.5 84.8 84.8 84.8c9.3 0 18.5-1.7 27.5-4.8c15.4 15.4 36.4 25.1 59.7 25.1c41.2 0 75.5-29.5 83.1-68.7c38.4-9.6 63.2-45.3 63.2-81.7m-50.5-58L309.2 178c-1.7-1-4.5-1-6.2 0l-30.9 17.8l87.9 51.1c4.1 2.4 5.8 5.5 5.8 10v79.3c25.4-9.6 41.9-34.7 41.9-61.8c0-23-13-47.1-31.9-58m-80.3 118v-35.7L208 349.5c-4.1 2.4-7.6 2.4-11.7 0l-69-39.8c-.3 3.1-.7 6.5-.7 10c0 36.7 28.8 66.2 68.3 66.2c11 0 22.3-2.4 31.2-7.6l66.2-38.4c2.5-1.3 3.2-3.1 3.2-5.5m49.1-75.8l-30.9-18.2v101.3c0 4.5-1.7 7.6-5.8 10l-69 40.2c11.7 9.3 26.1 14.4 41.2 14.4c38.8 0 67.6-28.1 67.6-65.6v-76.5c0-2.5-.7-4.2-3.1-5.6" />
        </svg>
      );
    case 'gemini':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <defs>
            <linearGradient id="geminiGradPortfolio" x1="18" y1="110" x2="110" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3186ff" />
              <stop offset="35%" stopColor="#00b95c" />
              <stop offset="68%" stopColor="#fbbc04" />
              <stop offset="100%" stopColor="#fc413d" />
            </linearGradient>
          </defs>
          <path
            fill="url(#geminiGradPortfolio)"
            d="M64 0c1.34 0 2.51.92 2.84 2.22a77 77 0 0 0 3.94 11.65c4.25 9.86 10.1 18.67 17.46 25.89c7.22 7.36 16.03 13.21 25.89 17.46a77 77 0 0 0 11.65 3.94A2.93 2.93 0 0 1 128 64a2.93 2.93 0 0 1-2.22 2.84a77 77 0 0 0-11.65 3.94c-9.86 4.25-18.67 10.1-25.89 17.46c-7.36 7.22-13.21 16.03-17.46 25.89a77 77 0 0 0-3.94 11.65A2.93 2.93 0 0 1 64 128a2.93 2.93 0 0 1-2.84-2.22a77 77 0 0 0-3.94-11.65c-4.25-9.86-10.1-18.67-17.46-25.89c-7.22-7.36-16.03-13.21-25.89-17.46a77 77 0 0 0-11.65-3.94A2.93 2.93 0 0 1 0 64a2.93 2.93 0 0 1 2.22-2.84a77 77 0 0 0 11.65-3.94c9.86-4.25 18.67-10.1 25.89-17.46c7.36-7.22 13.21-16.03 17.46-25.89a77 77 0 0 0 3.94-11.65A2.93 2.93 0 0 1 64 0Z"
          />
        </svg>
      );
    case 'illustrator':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#300" d="M22.7 1.6h82.7c12.5 0 22.7 10.1 22.7 22.7v79.5c0 12.5-10.1 22.7-22.7 22.7H22.7C10.1 126.4 0 116.3 0 103.7V24.3C0 11.7 10.1 1.6 22.7 1.6" />
          <path fill="#ff9a00" d="M61.9 76.3H42l-4 12.5c-.1.5-.5.8-1 .7H27c-.6 0-.7-.3-.6-1l17.2-49.4c.2-.5.3-1.1.5-1.8c.2-1.1.3-2.3.3-3.5c-.1-.3.2-.5.4-.6h13.8c.4 0 .6.2.7.4l19.5 54.9c.2.6 0 .9-.5.9H67.1c-.4.1-.7-.2-.9-.6zM45.1 65.4h13.5c-.3-1.1-.7-2.5-1.2-3.8c-.5-1.4-1-3-1.4-4.6c-.5-1.7-1-3.3-1.5-4.9c-.5-1.7-1-3.2-1.4-4.7q-.6-2.25-1.2-4.2h-.1q-.75 3.45-1.8 6.9c-.8 2.6-1.6 5.2-2.5 7.9c-.8 2.7-1.6 5.2-2.4 7.4m45.6-22.7c-1.8.1-3.5-.6-4.7-1.9s-1.9-3.1-1.8-4.9c-.1-1.8.6-3.5 1.9-4.7s3-1.9 4.7-1.9c2.1 0 3.7.6 4.9 1.9s1.8 3 1.8 4.7c.1 1.8-.6 3.6-1.9 4.9s-3.1 2-4.9 1.9m-6 46.3V47.9c0-.5.2-.7.7-.7H96c.5 0 .7.3.7.7V89c0 .6-.2.9-.7.9H85.5c-.5-.1-.8-.4-.8-.9" />
        </svg>
      );
    case 'photoshop':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#001e36" d="M22.667 1.6h82.666C117.867 1.6 128 11.733 128 24.267v79.466c0 12.534-10.133 22.667-22.667 22.667H22.667C10.133 126.4 0 116.267 0 103.733V24.267C0 11.733 10.133 1.6 22.667 1.6" />
          <path fill="#31a8ff" d="M45.867 33.333c-1.6 0-3.2 0-4.853.054c-1.654.053-3.201.053-4.641.107c-1.44.053-2.773.053-4.053.106c-1.227.053-2.08.053-2.987.053c-.373 0-.533.213-.533.587v54.88c0 .48.213.694.64.694h10.347c.373-.054.64-.374.586-.747v-17.12c1.013 0 1.76 0 2.294.053c.533.053 1.386.053 2.666.053c4.374 0 8.374-.48 12-1.813c3.467-1.28 6.454-3.52 8.587-6.507q3.2-4.48 3.2-11.36c0-2.4-.426-4.693-1.226-6.933A17 17 0 0 0 64 39.36a19.05 19.05 0 0 0-7.147-4.374c-2.987-1.12-6.613-1.653-10.986-1.653m1.19 10.505c1.9.036 3.75.368 5.476 1.068c1.547.587 2.827 1.654 3.734 3.04a8.8 8.8 0 0 1 1.227 4.748c0 2.346-.534 4.16-1.654 5.493c-1.174 1.333-2.667 2.347-4.373 2.827c-1.974.64-4.054.959-6.134.959h-2.827c-.64 0-1.332-.053-2.079-.106v-17.92c.373-.054 1.12-.107 2.187-.053c1.013-.054 2.239-.054 3.626-.054q.41-.01.817-.002m44.73 2.723c-3.787 0-6.934.586-9.44 1.866c-2.293 1.067-4.267 2.773-5.6 4.906c-1.173 1.974-1.814 4.16-1.814 6.454a11.45 11.45 0 0 0 1.227 5.44a13.8 13.8 0 0 0 4.054 4.533a32.6 32.6 0 0 0 7.573 3.84c2.613 1.013 4.373 1.813 5.227 2.506c.853.694 1.28 1.387 1.28 2.134c0 .96-.587 1.867-1.44 2.24c-.96.48-2.4.747-4.427.747c-2.133 0-4.267-.267-6.294-.8a22.8 22.8 0 0 1-6.613-2.613c-.16-.107-.32-.16-.48-.053c-.16.106-.213.319-.213.479v9.28c-.053.427.213.8.587 1.013a21.5 21.5 0 0 0 5.44 1.707c2.4.48 4.799.693 7.252.693c3.84 0 7.041-.586 9.654-1.706c2.4-.96 4.48-2.613 5.973-4.747a12.4 12.4 0 0 0 2.08-7.093a11.5 11.5 0 0 0-1.226-5.493c-1.014-1.814-2.454-3.307-4.214-4.427a38.6 38.6 0 0 0-8.213-3.894a49 49 0 0 1-3.787-1.76c-.693-.373-1.333-.853-1.813-1.44c-.32-.427-.533-.906-.533-1.386s.16-1.013.426-1.44c.374-.533.96-.907 1.653-1.067c1.014-.266 2.134-.427 3.2-.374c2.027 0 4 .267 5.974.694c1.814.373 3.52.96 5.12 1.814c.213.106.48.106.96 0a.66.66 0 0 0 .267-.534v-8.693c0-.214-.054-.427-.107-.64c-.107-.213-.32-.427-.533-.48A18.8 18.8 0 0 0 98.4 47.04a46 46 0 0 0-6.613-.48z" />
        </svg>
      );
    case 'premiere':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h512v512H0z" fill="none" />
          <path fill="#00005b" d="M90.7 6.4h330.7c50.1 0 90.7 40.5 90.7 90.7V415c0 50.1-40.5 90.7-90.7 90.7H90.7C40.5 505.6 0 465.1 0 414.9V97.1C0 46.9 40.5 6.4 90.7 6.4" />
          <path fill="#99f" d="M121.6 356.3V136.5c0-1.5.6-2.3 2.1-2.3c3.6 0 7 0 11.9-.2c5.1-.2 10.5-.2 16.2-.4c5.8-.2 11.9-.2 18.6-.4c6.6-.2 13-.2 19.4-.2c17.5 0 32 2.1 43.9 6.6c10.7 3.6 20.5 9.6 28.6 17.5c6.8 6.8 12.2 15.1 15.6 24.3c3.2 9 4.9 18.1 4.9 27.7c0 18.3-4.3 33.5-12.8 45.4s-20.5 20.9-34.3 26c-14.5 5.3-30.5 7.3-48 7.3c-5.1 0-8.5 0-10.7-.2s-5.1-.2-9.2-.2v68.5c.2 1.5-.9 2.8-2.3 3h-41.4c-1.7 0-2.6-.9-2.6-2.8zm46.5-180.7v71.7c3 .2 5.8.4 8.3.4h11.3c8.3 0 16.6-1.3 24.5-3.8c6.8-1.9 12.8-6 17.5-11.3c4.5-5.3 6.6-12.6 6.6-22c.2-6.6-1.5-13.2-4.9-19c-3.6-5.5-8.7-9.8-14.9-12.2c-7.9-3.2-16.4-4.5-25.2-4.3c-5.5 0-10.5 0-14.5.2c-4.2-.2-7.2.1-8.7.3m145.5 12.6h37.3c2.1 0 3.8 1.5 4.5 3.4c.6 1.7 1.1 3.4 1.3 5.3c.4 2.1.9 4.5 1.1 6.6c.2 2.3.4 4.9.4 7.7c6.4-7.5 14.1-13.7 22.8-18.3c9.8-5.5 21.1-8.3 32.4-8.3c1.5-.2 2.8.9 3 2.3v42.5c0 1.7-1.1 2.3-3.4 2.3c-7.7-.2-15.6.4-23 2.1c-6.2 1.3-12.2 3.2-17.9 5.8c-4.1 1.9-7.9 4.5-10.9 7.9v108.8c0 2.1-.9 3-2.8 3h-42c-1.7.2-3.2-.9-3.4-2.6v-119c0-5.1 0-10.5-.2-16s-.2-11.1-.4-16.6c0-4.9-.4-9.6-.9-14.5c-.2-1.1.4-2.1 1.5-2.3c0-.4.4-.4.6-.1" />
        </svg>
      );
    case 'canva':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h80v80H0z" fill="none" />
          <g fill="none">
            <g clipPath="url(#canvaClipPortfolio)">
              <path fill="#7d2ae7" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="url(#canvaGrad1)" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="url(#canvaGrad2)" d="M40 80c22.091 0 40-17.909 40-40S62.091 0 40 0S0 17.909 0 40s17.909 40 40 40" />
              <path fill="#fff" d="M57.27 48.205c-.331 0-.622.279-.924.888c-3.414 6.922-9.31 11.82-16.133 11.82c-7.89 0-12.776-7.122-12.776-16.96c0-16.668 9.286-26.304 17.443-26.304c3.811 0 6.139 2.395 6.139 6.207c0 4.524-2.57 6.919-2.57 8.514c0 .716.445 1.15 1.328 1.15c3.55 0 7.715-4.078 7.715-9.84c0-5.585-4.862-9.691-13.018-9.691c-13.48 0-25.46 12.497-25.46 29.788c0 13.384 7.643 22.23 19.436 22.23c12.517 0 19.754-12.454 19.754-16.497c0-.895-.457-1.305-.935-1.305" />
            </g>
            <defs>
              <radialGradient id="canvaGrad1" cx="0" cy="0" r="1" gradientTransform="rotate(-49.416 84.778 18.66) scale(61.8733)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6420ff" />
                <stop offset="1" stopColor="#6420ff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="canvaGrad2" cx="0" cy="0" r="1" gradientTransform="rotate(54.703 1.799 25.019) scale(69.7735)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00c4cc" />
                <stop offset="1" stopColor="#00c4cc" stopOpacity="0" />
              </radialGradient>
              <clipPath id="canvaClipPortfolio">
                <path fill="#fff" d="M0 0h80v80H0z" />
              </clipPath>
            </defs>
          </g>
        </svg>
      );
    case 'html5':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#e44d26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198l-45.019 12.48z" />
          <path fill="#f16529" d="m64 116.8l36.378-10.086l8.559-95.878H64z" />
          <path fill="#ebebeb" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692l3.382 37.927H64zm0 35.743l-.061.017l-15.327-4.14l-.979-10.975H33.816l1.928 21.609l28.193 7.826l.063-.017z" />
          <path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849l-15.35 4.143v14.319l28.215-7.82l.207-2.325l3.234-36.233l.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092l.628-6.978l.329-3.692z" />
        </svg>
      );
    case 'css3':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#1572b6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754l-45.243 12.543z" />
          <path fill="#33a9dc" d="m64.001 117.062l36.559-10.136l8.601-96.354h-45.16z" />
          <path fill="#fff" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711l-3.4 38.114h-30.95z" />
          <path fill="#ebebeb" d="m64.083 87.349l-.061.018l-15.403-4.159l-.985-11.031H33.752l1.937 21.717l28.331 7.863l.063-.018z" />
          <path fill="#fff" d="m81.127 64.675l-1.666 18.522l-15.426 4.164v14.39l28.354-7.858l.208-2.337l2.406-26.881z" />
          <path fill="#ebebeb" d="M64.048 23.435v13.831H30.64l-.277-3.108l-.63-7.012l-.331-3.711zm-.047 27.996v13.831H48.792l-.277-3.108l-.631-7.012l-.33-3.711z" />
        </svg>
      );
    case 'js':
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-8 h-8 shrink-0 rounded-[4px]" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#f0db4f" d="M1.408 1.408h125.184v125.185H1.408z" />
          <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981c-3.832-1.761-8.104-3.022-9.377-5.926c-.452-1.69-.512-2.642-.226-3.665c.821-3.32 4.784-4.355 7.925-3.403c2.023.678 3.938 2.237 5.093 4.724c5.402-3.498 5.391-3.475 9.163-5.879c-1.381-2.141-2.118-3.129-3.022-4.045c-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235c-5.926 6.724-4.236 18.492 2.975 23.335c7.104 5.332 17.54 6.545 18.873 11.531c1.297 6.104-4.486 8.08-10.234 7.378c-4.236-.881-6.592-3.034-9.139-6.949c-4.688 2.713-4.688 2.713-9.508 5.485c1.143 2.499 2.344 3.63 4.26 5.795c9.068 9.198 31.76 8.746 35.83-5.176c.165-.478 1.261-3.666.38-8.581M69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149c-1.713 3.558-6.152 3.117-8.175 2.427c-2.059-1.012-3.106-2.451-4.319-4.485c-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901c4.462 2.678 10.459 3.499 16.731 2.059c4.082-1.189 7.604-3.652 9.448-7.401c2.666-4.915 2.094-10.864 2.07-17.444c.06-10.735.001-21.468.001-32.237" />
        </svg>
      );
  }
});

// ============================================================================
// 3. PROJECT IMAGE SHOWCASE WITH CLEAN FALLBACK FRAME
// ============================================================================

const ProjectImage = memo(function ProjectImage({ image }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [image?.src]);

  if (!image) return null;

  if (hasError) {
    return (
      <div className="rounded-[12px] border border-white/20 bg-black/25 p-8 flex flex-col items-center justify-center text-center gap-2.5 min-h-[260px]">
        <ImageIcon className="w-7 h-7 text-white/70" aria-hidden="true" />
        <p className="font-mono text-xs text-white/90">{image.aspectLabel}</p>
        <p className="font-mono text-[11px] text-white/65">
          Add <code className="px-1.5 py-0.5 rounded bg-white/10">public{image.src}</code> to display screenshot
        </p>
      </div>
    );
  }

  if (image.variant === 'portrait') {
    return (
      <div className="rounded-[12px] border border-white/15 bg-black/20 p-4 sm:p-6 flex items-center justify-center">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="max-h-[380px] sm:max-h-[420px] w-auto object-contain rounded-[14px] shadow-2xl"
        />
      </div>
    );
  }

  return (
    <div
      style={image.bgHex ? { backgroundColor: image.bgHex } : undefined}
      className="aspect-[16/10] rounded-[12px] border border-white/15 overflow-hidden shadow-2xl"
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className="w-full h-full block object-cover"
      />
    </div>
  );
});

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
    scoreValue: '7.38',
    scoreCaption: 'CGPA · Jun 2024',
    campusNote: 'Campus leadership: President, Cultural Club (2023–24)',
  },
  {
    id: 'diploma-cs',
    degree: 'Diploma in Computer Engineering',
    institution: 'MIT Polytechnic',
    location: 'Chh. Sambhajinagar, India',
    scoreValue: '90.97%',
    scoreCaption: 'Distinction · Aug 2021',
    campusNote: null,
  },
];

const CREDENTIAL_PASSES = [
  {
    id: 'young-performer',
    year: '2026',
    title: 'Young Performer Award',
    issuer: 'Metapercept Technology Services',
    detail: 'Enterprise B2B SaaS product delivery & WCAG 2.1 AA accessibility leadership.',
    classification: 'Honor',
    isHonor: true,
  },
  {
    id: 'uiux-cert',
    year: '2024–25',
    title: 'UI/UX Design Certification',
    issuer: 'SevenMentor',
    detail: 'Design principles, user research, wireframing & usability testing.',
    classification: 'Certification',
    isHonor: false,
  },
  {
    id: 'ai-cert',
    year: '2021',
    title: 'Adobe Illustrator Advanced Course',
    issuer: 'Vector Graphics & Automation',
    detail: 'Precision vector systems, gradients & production asset workflows.',
    classification: 'Certification',
    isHonor: false,
  },
];

// ============================================================================
// 4. FULL-PAGE EDITORIAL CASE STUDY VIEW (REPLACES POPUP MODAL)
// ============================================================================

const CASE_STUDY_SECTIONS = [
  { id: 'cs-context', label: 'Context & Problem' },
  { id: 'cs-role', label: 'Role & Ownership' },
  { id: 'cs-decisions', label: 'Key Decisions & Trade-offs' },
  { id: 'cs-changes', label: 'What Changed' },
  { id: 'cs-outcome', label: 'Outcome & Reflection' },
];

function CaseStudyPage({
  study,
  nextStudy,
  theme,
  onToggleTheme,
  onBack,
  onSelectStudy,
}) {
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('cs-context');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [study.slug]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setReadProgress(progress);

      let current = CASE_STUDY_SECTIONS[0].id;
      for (const sec of CASE_STUDY_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [study.slug]);

  if (!study || !study.editorial) return null;
  const { editorial } = study;

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] hero-fade-in">
      {/* 1. Sticky Minimal Case Study Top Bar */}
      <header className="sticky top-0 z-40 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 -ml-2.5 rounded-[8px] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All works</span>
          </button>

          <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate max-w-[140px] sm:max-w-md">
            {study.title}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-2.5 sm:px-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
            {study.behanceUrl && (
              <a
                href={study.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-[8px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs sm:text-sm font-medium hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
              >
                <span className="hidden sm:inline">View on Behance</span>
                <span className="sm:hidden">Behance</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* 2px Reading Progress Bar */}
        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-75"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile Sticky Section Jump-Bar */}
      <nav
        aria-label="Case study sections"
        className="sticky top-[58px] z-30 lg:hidden bg-[var(--bg-canvas)]/95 backdrop-blur border-b border-[var(--border-hairline)]"
      >
        <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x">
          {CASE_STUDY_SECTIONS.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`snap-start shrink-0 inline-flex items-center min-h-[36px] px-3 rounded-full text-xs font-medium transition-colors border ${
                  isActive
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {sec.label}
              </a>
            );
          })}
        </div>
      </nav>

      <main id="main-content" className="pb-20">
        {/* 2. Editorial Hero Header */}
        <section className="pt-10 sm:pt-16 pb-10">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="space-y-4 max-w-3xl">
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {editorial.metaLine}
              </p>
              <h1 className="font-display text-[clamp(1.875rem,5.5vw,3.5rem)] [text-wrap:balance] font-semibold tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)]">
                {study.title}
              </h1>
              <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed">
                {editorial.thesis}
              </p>
            </div>

            {/* 4-Column Hairline-Ruled Metadata Ledger */}
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 py-6 border-t border-b border-[var(--border-hairline)]">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Role
                </dt>
                <dd className="text-sm font-medium text-[var(--text-primary)] mt-1.5">
                  {editorial.ledger.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Timeline
                </dt>
                <dd className="text-sm font-medium text-[var(--text-primary)] mt-1.5">
                  {editorial.ledger.timeline}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Platform &amp; Tools
                </dt>
                <dd className="text-sm font-medium text-[var(--text-primary)] mt-1.5">
                  {editorial.ledger.platformTools}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Primary Outcome
                </dt>
                <dd className="text-sm font-medium text-[var(--accent)] mt-1.5">
                  {editorial.ledger.primaryOutcome}
                </dd>
              </div>
            </dl>

            {/* Full-Width Studio-Framed Visual Showcase */}
            <figure className="space-y-3">
              <div
                style={{ backgroundColor: study.bgHex }}
                className="rounded-[16px] border border-[var(--border-hairline)] p-5 sm:p-10"
              >
                <ProjectImage image={study.image} />
              </div>
              {study.image?.caption && (
                <figcaption className="font-mono text-xs text-[var(--text-muted)]">
                  {study.image.caption}
                </figcaption>
              )}
            </figure>

            {/* 3. Measured Impact Ledger */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {study.metrics.map((m) => (
                <div key={m.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {m.value}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)] mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Asymmetric 12-Column Reading Layout */}
        <section className="pt-8 pb-16">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
              <nav aria-label="Case study sections" className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  On this page
                </p>
                {CASE_STUDY_SECTIONS.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={`block py-1.5 text-sm transition-colors border-l-2 pl-3 ${
                        isActive
                          ? 'border-[var(--accent)] text-[var(--text-primary)] font-medium'
                          : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {sec.label}
                    </a>
                  );
                })}
              </nav>

              {study.behanceUrl && (
                <div className="pt-5 border-t border-[var(--border-hairline)]">
                  <a
                    href={study.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--accent)] hover:underline underline-offset-4"
                  >
                    Open full deck on Behance
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </aside>

            {/* Right Editorial Body */}
            <article className="lg:col-span-8 lg:col-start-5 max-w-[65ch] space-y-14">
              {/* a) Context & Problem */}
              <div id="cs-context" className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Context &amp; Problem
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.contextProblem}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {editorial.frictionPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] shrink-0 mt-2.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <blockquote className="pl-5 py-1 border-l-[3px] border-[var(--accent)] text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {editorial.constraintCallout}
                </blockquote>
              </div>

              {/* b) Role & Ownership */}
              <div
                id="cs-role"
                className="space-y-4 pt-10 border-t border-[var(--border-hairline)]"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Role &amp; Ownership
                </h2>
                <ul className="space-y-3">
                  {editorial.ownershipBullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* c) Key Decisions & Trade-offs */}
              <div
                id="cs-decisions"
                className="space-y-5 pt-10 border-t border-[var(--border-hairline)]"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Key Decisions &amp; Trade-offs
                </h2>
                <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {editorial.tradeoffs.map((row) => (
                    <div
                      key={row.rejected}
                      className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Option Rejected / Initial Friction
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {row.rejected}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                          Decision Shipped &amp; Rationale
                        </p>
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                          {row.shipped}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* d) What Changed After Feedback */}
              <div
                id="cs-changes"
                className="space-y-4 pt-10 border-t border-[var(--border-hairline)]"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  What Changed
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.whatChanged}
                </p>
              </div>

              {/* e) Outcome & Reflection */}
              <div
                id="cs-outcome"
                className="space-y-5 pt-10 border-t border-[var(--border-hairline)]"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Outcome &amp; Reflection
                </h2>
                <ul className="space-y-3">
                  {editorial.outcomePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#10B981] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed pt-2">
                  <strong className="font-medium text-[var(--text-primary)]">
                    Reflection:{' '}
                  </strong>
                  {editorial.reflection}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* 5. Next Case Study Editorial Footer Band */}
        {nextStudy && (
          <section className="border-t border-[var(--border-hairline)] pt-14">
            <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Next case study
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectStudy(nextStudy)}
                    className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-[6px]"
                  >
                    <span className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors inline-flex items-center gap-3">
                      {nextStudy.title}
                      <ArrowRight
                        className="w-6 h-6 sm:w-8 sm:h-8 shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    {nextStudy.editorial?.thesis || nextStudy.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[8px] border border-[var(--border-hairline)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors shrink-0 self-start sm:self-end"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to all works
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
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
  const touchStartRef = useRef(null);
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

    const parentWidth = canvas.parentElement
      ? Math.min(canvas.parentElement.clientWidth, 540)
      : 540;
    const cellSize = Math.max(9, Math.floor(parentWidth / COLS));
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

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      setDirection(dx > 0 ? 1 : -1, 0);
    } else {
      setDirection(0, dy > 0 ? 1 : -1);
    }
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
        <span className="text-[#71717A] hidden sm:inline">Arrow keys or WASD</span>
        <span className="text-[#71717A] sm:hidden">Swipe or tap D-Pad</span>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full max-w-[540px] mx-auto overflow-hidden rounded-[8px] border border-[#1E293B] bg-[#09090B] touch-none"
      >
        <canvas ref={canvasRef} className="block mx-auto max-w-full h-auto" />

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
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[8px] bg-[#00E599] text-[#09090B] font-mono text-xs font-bold hover:bg-[#34D399] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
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
      <div className="mt-4 flex sm:hidden flex-col items-center gap-2 select-none">
        <button
          type="button"
          aria-label="Move Up"
          onClick={() => setDirection(0, -1)}
          className="w-12 h-12 rounded-[10px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A] active:scale-95 touch-manipulation"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Move Left"
            onClick={() => setDirection(-1, 0)}
            className="w-12 h-12 rounded-[10px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A] active:scale-95 touch-manipulation"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Move Down"
            onClick={() => setDirection(0, 1)}
            className="w-12 h-12 rounded-[10px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A] active:scale-95 touch-manipulation"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Move Right"
            onClick={() => setDirection(1, 0)}
            className="w-12 h-12 rounded-[10px] border border-[#27272A] bg-[#18181B] text-[#FFFFFF] flex items-center justify-center active:bg-[#27272A] active:scale-95 touch-manipulation"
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
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('aditya-portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [activeStudySlug, setActiveStudySlug] = useState(() => {
    if (typeof window === 'undefined') return null;
    const match = window.location.hash.match(/^#case-study\/([a-z0-9-]+)$/);
    return match ? match[1] : null;
  });
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // About section interactive state
  const [activeToolCat, setActiveToolCat] = useState('All');
  const [selectedToolId, setSelectedToolId] = useState('figma');
  const [expandedRoleId, setExpandedRoleId] = useState('metapercept');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#case-study\/([a-z0-9-]+)$/);
      setActiveStudySlug(match ? match[1] : null);
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Lock body scroll & support Escape close when mobile drawer is open
  useEffect(() => {
    if (!isMobileNavOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileNavOpen]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('aditya-portfolio-theme', next);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setLiveAnnouncement(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
      return next;
    });
  }, []);

  const handleOpenCaseStudy = useCallback((study) => {
    if (!study || study.isConfidential) return;
    setActiveStudySlug(study.slug);
    window.location.hash = `case-study/${study.slug}`;
  }, []);

  const handleCloseCaseStudy = useCallback(() => {
    setActiveStudySlug(null);
    window.location.hash = 'works';
    setTimeout(() => {
      document.getElementById('works')?.scrollIntoView({ behavior: 'auto' });
    }, 0);
  }, []);

  const activeCaseStudy = activeStudySlug
    ? PUBLIC_CASE_STUDIES.find((s) => s.slug === activeStudySlug) || null
    : null;

  const nextCaseStudy = activeCaseStudy
    ? PUBLIC_CASE_STUDIES[
        (PUBLIC_CASE_STUDIES.findIndex((s) => s.slug === activeCaseStudy.slug) + 1) %
          PUBLIC_CASE_STUDIES.length
      ]
    : null;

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
    setLiveAnnouncement('Email copied to clipboard');
    setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  return (
    <div
      data-theme={theme}
      className="min-h-[100dvh] overflow-x-clip pb-[env(safe-area-inset-bottom)] bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent)] selection:text-[#FFFFFF] transition-colors duration-200"
    >
      {/* Screen Reader Live Region for Theme & Clipboard Announcements */}
      <div role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Load General Sans, Plus Jakarta Sans & JetBrains Mono + Eye-Friendly WCAG 2.2 AA/AAA Tokens */}
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=general-sans@500,600,700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        :root, [data-theme="light"] {
          --bg-canvas: #FBFBF9;
          --bg-surface: #FFFFFF;
          --bg-subtle: #F2F2EE;
          --text-primary: #161614;
          --text-secondary: #52524E;
          --text-muted: #63655F;
          --border-hairline: #E4E4DF;
          --border-strong: #C9C9C0;
          --accent: #1849A9;
          --accent-hover: #12398A;
          --btn-primary-bg: #161614;
          --btn-primary-text: #FBFBF9;
          --focus-ring: #1849A9;
        }
        [data-theme="dark"] {
          --bg-canvas: #111214;
          --bg-surface: #181A1E;
          --bg-subtle: #202329;
          --text-primary: #ECEEE9;
          --text-secondary: #A1A5AE;
          --text-muted: #8F948C;
          --border-hairline: #272A30;
          --border-strong: #3E434D;
          --accent: #6EA8FE;
          --accent-hover: #93C0FF;
          --btn-primary-bg: #ECEEE9;
          --btn-primary-text: #111214;
          --focus-ring: #6EA8FE;
        }
        html { scroll-behavior: smooth; }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-fade-in { animation: heroFadeIn 0.4s ease-out both; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .hero-fade-in { animation: none; }
        }
        body {
          font-family: 'Plus Jakarta Sans', 'General Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: var(--bg-canvas);
          color: var(--text-primary);
        }
        .font-display { font-family: 'General Sans', 'Plus Jakarta Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; font-variant-numeric: tabular-nums; }
        section, footer, [tabindex], a, button, [id^="cs-"] { scroll-margin-top: 112px; }
        :focus-visible {
          outline: 2px solid var(--focus-ring);
          outline-offset: 2px;
        }
      `}</style>

      {/* Skip to content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-[var(--btn-primary-bg)] focus:text-[var(--btn-primary-text)] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {activeCaseStudy ? (
        <CaseStudyPage
          study={activeCaseStudy}
          nextStudy={nextCaseStudy}
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={handleCloseCaseStudy}
          onSelectStudy={handleOpenCaseStudy}
        />
      ) : (
        <>
      {/* Sticky Minimal Top Navigation */}
      <header className="sticky top-0 z-40 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-[var(--text-primary)] rounded-[4px]"
          >
            ADITYA
          </a>

          <nav className="hidden md:flex items-center gap-5" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-[4px]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <a
              href={CONTACT.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-[8px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-expanded={isMobileNavOpen}
              aria-label={isMobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              {isMobileNavOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer with Backdrop Dismiss */}
        {isMobileNavOpen && (
          <>
            <div
              className="fixed inset-0 top-16 z-30 bg-black/45 md:hidden"
              onClick={() => setIsMobileNavOpen(false)}
              aria-hidden="true"
            />
            <nav
              className="relative z-40 md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-xl"
              aria-label="Mobile Navigation"
            >
              <div className="px-5 py-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileNavOpen(false)}
                    className="min-h-[48px] flex items-center text-base font-medium text-[var(--text-primary)] border-b border-[var(--border-hairline)] last:border-b-0"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-3 min-h-[48px] w-full rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium inline-flex items-center justify-center gap-2"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                      Email copied to clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy {CONTACT.email}
                    </>
                  )}
                </button>
                <a
                  href={CONTACT.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="mt-1.5 inline-flex items-center justify-center gap-1.5 min-h-[48px] w-full rounded-[8px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
                >
                  View Resume (Google Drive)
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </>
        )}
      </header>

      <main id="main-content">
        {/* HERO SECTION */}
        <section id="top" className="pt-10 pb-10 sm:pt-16 sm:pb-14">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
            <div className="hero-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span>Aditya Mulawekar · B2B SaaS UI/UX Designer · {CONTACT.locationShort}</span>
              </div>

              <h1 className="font-display text-[clamp(2.125rem,6.5vw,4.25rem)] [text-wrap:balance] font-semibold tracking-[-0.04em] leading-[1.06] text-[var(--text-primary)] mt-5 max-w-4xl mx-auto">
                Turning problems into solutions
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mt-4 max-w-2xl mx-auto">
                I design WCAG 2.1 AA compliant B2B SaaS interfaces, scalable Figma systems, and
                AI-accelerated product workflows for enterprise engineering and technical teams.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <a
                  href="#works"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[8px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
                >
                  View Featured Works
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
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
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 rounded-[8px] text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Resume
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED CASE STUDIES (COLOR-BLOCKED STICKY STACK) */}
        <section id="works" className="py-10 sm:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                  Selected works
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 max-w-xl">
                  Four product case studies ordered by signal strength — with real UI
                  screens and transparent decision-making.
                </p>
              </div>
              <a
                href={CONTACT.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] underline underline-offset-4"
              >
                Full Behance profile
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-8">
              {FEATURED_CASE_STUDIES.map((study) =>
                study.isConfidential ? (
                  <article
                    key={study.id}
                    style={{ backgroundColor: study.bgHex }}
                    className={`lg:sticky ${study.stickyTop} rounded-[16px] border border-white/15 text-[#FFFFFF] p-6 sm:p-10 space-y-6`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-white/10 border border-white/15 font-mono text-[11px] text-white/90">
                        {study.signalTag}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-white/10 border border-white/25 font-mono text-xs text-white/95">
                        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        NDA · Private Walkthrough
                      </span>
                    </div>

                    <div className="max-w-3xl space-y-3">
                      <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-tight">
                        {study.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75">{study.role}</p>
                      <p className="text-sm sm:text-base text-white/90 leading-relaxed pt-1">
                        {study.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
                      {study.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-4 rounded-[10px] bg-white/10 border border-white/15"
                        >
                          <div className="font-mono text-xl sm:text-2xl font-semibold">
                            {m.value}
                          </div>
                          <div className="text-xs text-white/80 mt-1">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-white/80">
                      <span>NDA Company Project · Walkthrough on Request</span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-[#FFFFFF] underline underline-offset-4 hover:text-white/80 transition-colors"
                      >
                        Request private walkthrough
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ) : (
                  <article
                    key={study.id}
                    style={{ backgroundColor: study.bgHex }}
                    className={`lg:sticky ${study.stickyTop} rounded-[16px] border border-white/15 text-[#FFFFFF] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}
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

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => handleOpenCaseStudy(study)}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[8px] bg-[#FFFFFF] text-[#161614] text-sm font-semibold hover:bg-[#F2F2EE] transition-colors"
                        >
                          Read Case Study
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        {study.behanceUrl && (
                          <a
                            href={study.behanceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-[8px] border border-white/30 text-[#FFFFFF] text-sm font-medium hover:bg-white/10 transition-colors"
                          >
                            View on Behance
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Project Image Showcase */}
                    <div className="lg:col-span-6">
                      <ProjectImage image={study.image} />
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* FEW MORE WORKS / ARCHIVE */}
        <section id="archive" className="py-16 border-t border-[var(--border-hairline)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                Few more works
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
                Selected experiments and visual direction.
              </p>
            </div>

            <div className="space-y-8">
              {ARCHIVE_PROJECTS.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  {/* Studio Framed Visual */}
                  <div className="lg:col-span-6 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-[10px] p-6">
                    <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[8px] p-4 space-y-3">
                      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                        </div>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]">
                          {item.tag}
                        </span>
                      </div>
                      <div className="grid grid-cols-12 gap-3 pt-1">
                        <div className="col-span-7 space-y-2">
                          <div className="h-3 w-3/4 bg-[var(--text-primary)] rounded-[2px]" />
                          <div className="h-2 w-full bg-[var(--border-hairline)] rounded-[2px]" />
                          <div className="h-2 w-5/6 bg-[var(--border-hairline)] rounded-[2px]" />
                          <div className="h-7 w-28 bg-[var(--accent)] rounded-[4px] mt-3" />
                        </div>
                        <div className="col-span-5 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-[6px] p-2.5 flex flex-col justify-between">
                          <div className="font-mono text-[10px] text-[var(--text-muted)]">AI WIREFRAME</div>
                          <div className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                            5–6d saved
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Narrative */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.meta}
                      </span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                        {item.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {item.summary}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {item.note}
                    </p>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[8px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
                    >
                      {item.ctaLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT, VISUAL TOOLKIT, WORK EXPERIENCE, ACADEMICS & CREDENTIALS */}
        <section id="about" className="py-16 border-t border-[var(--border-hairline)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
            {/* Part A: Human Story & Studio Snapshot */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                  About me
                </h2>
                <p className="text-base text-[var(--text-primary)] leading-relaxed">
                  I am a Computer Engineering graduate turned B2B SaaS UI/UX Designer based in
                  Pune. Because I understand how HTML, CSS, and component trees behave in
                  production, my Figma files hand off cleanly without layout surprises.
                </p>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  My focus sits at the intersection of structured information architecture,
                  WCAG 2.1 AA accessibility, and AI-assisted design workflows that cut
                  wireframing cycles in half while raising craft.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-6 space-y-4">
                <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                  STUDIO SNAPSHOT
                </div>
                <dl className="divide-y divide-[var(--border-hairline)] text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">Base</dt>
                    <dd className="font-medium text-[var(--text-primary)]">{CONTACT.locationShort}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">Core Focus</dt>
                    <dd className="font-medium text-[var(--text-primary)]">B2B SaaS &amp; Design Systems</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">Velocity</dt>
                    <dd className="font-mono font-medium text-[var(--text-primary)]">-50% cycle time with AI</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">Recognition</dt>
                    <dd className="font-medium text-[var(--text-primary)]">Young Performer, 2026</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Part B: Visual App Icon Toolkit Dock */}
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                    Daily toolkit
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-1">
                    <span className="md:hidden">
                      Tap any tool to see how it fits into my product workflow.
                    </span>
                    <span className="hidden md:inline">
                      Hover or click any tool to see how it fits into my product workflow.
                    </span>
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter toolkit by category"
                  className="flex flex-nowrap overflow-x-auto no-scrollbar max-w-full gap-1.5 p-1 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                >
                  {TOOL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeToolCat === cat}
                      onClick={() => setActiveToolCat(cat)}
                      className={`shrink-0 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-[7px] text-xs font-medium transition-colors ${
                        activeToolCat === cat
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Readout placed above grid on mobile so taps give immediate feedback without scrolling */}
              <div className="p-4 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2.5 shrink-0">
                  <ToolAppIcon id={selectedTool.id} />
                  <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    How I use {selectedTool.name}:
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{selectedTool.usage}</p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2.5 sm:gap-3">
                {visibleTools.map((tool) => {
                  const isSelected = tool.id === selectedTool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onMouseEnter={() => setSelectedToolId(tool.id)}
                      onFocus={() => setSelectedToolId(tool.id)}
                      onClick={() => setSelectedToolId(tool.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[72px] p-3 rounded-[10px] border text-left flex flex-col items-center justify-center gap-2 transition-all active:scale-95 touch-manipulation ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--bg-subtle)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <ToolAppIcon id={tool.id} />
                      <span className="text-xs font-medium text-[var(--text-primary)] text-center leading-tight">
                        {tool.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Part D: Academic Foundation (Swiss Editorial Ledger) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-16 border-t border-[var(--border-hairline)]">
              <div className="lg:col-span-4 space-y-2.5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Academic foundation
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-sm">
                  Computer engineering roots that bridge design systems with real front-end constraints.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {EDUCATION_DOSSIERS.map((edu) => (
                    <div
                      key={edu.id}
                      className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 sm:gap-8"
                    >
                      <div className="space-y-1.5 max-w-xl">
                        <h4 className="font-display text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)]">
                          {edu.institution} · {edu.location}
                        </p>
                        {edu.campusNote && (
                          <p className="text-xs text-[var(--text-muted)] pt-1">
                            {edu.campusNote}
                          </p>
                        )}
                      </div>

                      <div className="sm:text-right shrink-0 flex sm:flex-col items-baseline sm:items-end gap-2.5 sm:gap-1">
                        <span className="font-mono text-3xl sm:text-[34px] leading-none font-semibold tracking-tight text-[var(--text-primary)]">
                          {edu.scoreValue}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {edu.scoreCaption}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Part E: Credentials & Honors (Hairline-Ruled Recognition Index) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-16 border-t border-[var(--border-hairline)]">
              <div className="lg:col-span-4 space-y-2.5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Credentials &amp; honors
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-sm">
                  Recognition and formal training across product design and visual craft.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {CREDENTIAL_PASSES.map((item) => (
                    <div
                      key={item.id}
                      className="py-5 sm:py-6 px-2 -mx-2 rounded-lg transition-colors hover:bg-[var(--bg-subtle)] grid grid-cols-1 sm:grid-cols-[84px_1fr_auto] items-baseline gap-2 sm:gap-6"
                    >
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.year}
                      </span>

                      <div className="space-y-1">
                        <h4 className="font-display text-base sm:text-[17px] font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          <span className="font-medium text-[var(--text-primary)]">
                            {item.issuer}
                          </span>{' '}
                          · {item.detail}
                        </p>
                      </div>

                      <div className="sm:text-right pt-1 sm:pt-0">
                        {item.isHonor ? (
                          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent)]">
                            <span
                              className="w-1.5 h-1.5 bg-[var(--accent)] shrink-0"
                              aria-hidden="true"
                            />
                            {item.classification}
                          </span>
                        ) : (
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {item.classification}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* PURE DARK FOOTER & PLAYABLE "ADITYA" PAC-MAN ARCADE */}
      <footer id="contact" className="bg-[#0D0E10] text-[#ECEEE9] border-t border-[#2B2E35] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto space-y-5">
            <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
              Let&apos;s Talk
            </h2>
            <p className="text-sm sm:text-base text-[#B3B7B0] leading-relaxed">
              Open to B2B SaaS Product Design and UI/UX Design roles. Reach out directly for
              full NDA project walkthroughs or collaboration.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[8px] bg-[#ECEEE9] text-[#111214] text-sm font-semibold hover:bg-[#00E599] transition-colors"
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
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[8px] border border-[#2B2E35] text-sm text-[#ECEEE9] hover:border-[#3E434D] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {CONTACT.phone}
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#2B2E35] flex flex-wrap items-center justify-between gap-4 text-xs text-[#B3B7B0]">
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
        </>
      )}
    </div>
  );
}