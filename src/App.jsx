import React, { useState, useEffect, useRef, useCallback, memo } from 'react';

// ============================================================================
// 0. INLINE UI ICONS (ZERO EXTERNAL DEPENDENCY — REACT 18 & 19 SAFE)
// ============================================================================

const IconBase = ({ className = 'w-4 h-4', children, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

const ArrowLeft = (p) => (
  <IconBase {...p}>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </IconBase>
);
const ArrowRight = (p) => (
  <IconBase {...p}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </IconBase>
);
const ArrowUpRight = (p) => (
  <IconBase {...p}>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </IconBase>
);
const Check = (p) => (
  <IconBase {...p}>
    <path d="M20 6 9 17l-5-5" />
  </IconBase>
);
const Copy = (p) => (
  <IconBase {...p}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </IconBase>
);
const FileText = (p) => (
  <IconBase {...p}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </IconBase>
);
const Mail = (p) => (
  <IconBase {...p}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </IconBase>
);
const Menu = (p) => (
  <IconBase {...p}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </IconBase>
);
const X = (p) => (
  <IconBase {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconBase>
);
const MapPin = (p) => (
  <IconBase {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </IconBase>
);
const Phone = (p) => (
  <IconBase {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </IconBase>
);
const CheckCircle2 = (p) => (
  <IconBase {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconBase>
);
const ChevronDown = (p) => (
  <IconBase {...p}>
    <path d="m6 9 6 6 6-6" />
  </IconBase>
);
const ChevronUp = (p) => (
  <IconBase {...p}>
    <path d="m18 15-6-6-6 6" />
  </IconBase>
);
const ChevronLeft = (p) => (
  <IconBase {...p}>
    <path d="m15 18-6-6 6-6" />
  </IconBase>
);
const ChevronRight = (p) => (
  <IconBase {...p}>
    <path d="m9 18 6-6-6-6" />
  </IconBase>
);
const Play = (p) => (
  <IconBase {...p}>
    <polygon points="6 3 20 12 6 21 6 3" />
  </IconBase>
);
const RotateCcw = (p) => (
  <IconBase {...p}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </IconBase>
);
const Lock = (p) => (
  <IconBase {...p}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </IconBase>
);
const Sun = (p) => (
  <IconBase {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </IconBase>
);
const Moon = (p) => (
  <IconBase {...p}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </IconBase>
);
const ImageIcon = (p) => (
  <IconBase {...p}>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </IconBase>
);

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
  github: 'https://github.com/adityamulawekar',
  portfolioRepoUrl: 'https://github.com/adityamulawekar/aditya-portfolio',
  resumeUrl:
    'https://drive.google.com/file/d/1V9QGMfd45FFTSl5A0NVOEypFsPsR_YXf/view?usp=sharing',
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
    liveDemoUrl: 'https://xmlshift-demo-two.vercel.app/',
    liveDemoNote:
      'Test the zero-touch pipeline, live activity log, and emergency stop control in a real browser using preloaded sample .docx files.',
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
      { value: '~75%', label: 'Faster workflow' },
      { value: '0', label: 'Manual clicks across 6 stages' },
      { value: '1-Click', label: 'GitHub push' },
    ],
    editorial: {
      metaLine: 'B2B Enterprise SaaS · 2025–2026 · Web Application',
      thesis:
        'Turning a manual 5-gate XML conversion wizard into a zero-touch automated pipeline with live stage telemetry.',
      ledger: {
        role: 'Sole UI/UX Designer & Frontend Simulation',
        timeline: 'Jul 2025 – Feb 2026',
        platformTools: 'Web SaaS · Figma, React, WCAG 2.1 AA',
        primaryOutcome: '~75% faster workflow',
      },
      overview: {
        summary:
          'XmlShift is an enterprise B2B SaaS platform that converts legacy Microsoft Word (DOCX) and HTML specifications into structured OASIS DITA 1.3 XML. I worked as the sole UI/UX designer embedded with a product manager and backend/front-end engineering team.',
        details: [
          'My role: I owned user research, information architecture, end-to-end pipeline UX, Figma Auto Layout design system, front-end QA, and built the standalone interactive React frontend simulation.',
          'Team context: Collaborated directly with 1 Product Manager, 2 Backend XML Engineers, and 2 Front-End Engineers.',
          'Tools & Timeline: Figma, WCAG 2.1 AA contrast tooling, and interactive prototypes over Jul 2025 – Feb 2026.',
        ],
      },
      problem: {
        who: 'Enterprise technical writers and documentation leads migrating large Word and HTML libraries into DITA XML.',
        whatWentWrong:
          'The legacy workflow forced writers through 5 disconnected manual gates—uploading files, waiting on opaque batch scripts, inspecting raw XML parser logs, and manually zipping outputs for GitHub. When a step failed, writers had no idea where or why it broke.',
        whyItMatters:
          'Slow, error-prone migrations stalled documentation releases, increased new-hire onboarding friction, and created recurring support tickets for backend engineers.',
      },
      goal: {
        objective:
          'I set out to replace the manual 5-gate wizard with a single-click, zero-touch migration pipeline that gave non-technical writers full visibility across all 6 backend stages without exposing raw terminal noise.',
        successCriteria: [
          'Eliminate manual clicks between the 6 asynchronous XML conversion stages.',
          'Cut active user workflow and wait time while making schema errors actionable in plain language.',
          'Enable direct 1-click repository handoff to GitHub alongside downloadable stage reports.',
        ],
      },
      research: {
        method:
          'I conducted task-analysis sessions and contextual walkthroughs with internal technical writers, shadowed live DOCX-to-DITA migrations, and audited engineering support tickets from failed batch runs.',
        learned:
          'Writers did not want granular XML parser flags—they wanted confidence that their document was progressing, a plain-language reason if a pre-flight check failed, and a direct path to push clean DITA topics to GitHub.',
      },
      insights: [
        'Writers abandoned or re-uploaded files whenever a batch conversion took more than 15 seconds without visible stage feedback.',
        'Exposing raw XML parser stack traces intimidated non-technical writers and immediately triggered engineering escalations.',
        'The 6 backend stages (Upload, Pre-Flight Check, Transformation, Post-Flight Check, Enrichment, Ready) could not be merged technically, so the UI had to make latency feel transparent.',
        'Post-conversion, writers prioritized pushing directly to GitHub over downloading local ZIP archives.',
      ],
      ideasOptions: {
        intro:
          'I explored three structural directions before locking the 6-stage horizontal telemetry model.',
        tradeoffs: [
          {
            rejected: 'Option A: Exposing live raw XML parser logs directly in the primary workspace.',
            shipped: 'Chosen: Abstracted the pipeline into 6 scannable status nodes with plain-language summaries and an expandable report drawer for power users.',
          },
          {
            rejected: 'Option B: Requiring manual confirmation clicks between each backend validation gate.',
            shipped: 'Chosen: Single-click asynchronous execution that auto-advances across all 6 stages and only pauses on blocking schema errors.',
          },
        ],
        visualPlaceholder: {
          label: '[Visual: Low-Fidelity Pipeline Sketches & Gate-Reduction Wireframes]',
          caption: 'Figure 01 · Before vs. After pipeline architecture: replacing 4 manual "Click Next" stage gates with an asynchronous zero-touch execution flow.',
        },
      },
      solution: {
        intro:
          'I designed a focused single-screen migration workspace built around three core decisions rather than multi-page forms:',
        decisions: [
          'Zero-Touch 6-Stage Telemetry: Once a DOCX file is dropped, all 6 backend stages run automatically with real-time status nodes and elapsed time.',
          'Separated Reporting & Next Actions: Conversion Stage Reports sit cleanly beside a dedicated Next Actions panel so writers can download validation logs or push directly to GitHub in 1 click.',
          'Plain-Language Recovery: Pre-flight and post-flight checks translate XML schema warnings into human-readable fix prompts before handoff.',
        ],
        visualPlaceholder: {
          label: '[Visual: End-to-End Conversion & 1-Click GitHub Handoff Flow]',
          caption: 'State map covering Upload -> Pre-Flight -> Transformation -> Post-Flight -> Enrichment -> GitHub Sync.',
        },
        figmaToCode: {
          label: 'From Figma to Code · Frontend Trade-offs',
          intro:
            'I built the standalone React + TypeScript simulation myself to validate how asynchronous states behave in a real browser. Three constraints shaped what changed between Figma and code:',
          points: [
            {
              title: 'Tokens & Color-Independent States:',
              detail:
                'I translated my Figma palette into WCAG 2.2 AA surface and status tokens, pairing every INFO, OK, WARN, and Stop Migration state with icons and text labels rather than color alone.',
            },
            {
              title: 'Live Async Telemetry:',
              detail:
                'Static screens hid how fast states shift during a real run, so I added aria-live="polite" status updates, 3 preloaded sample .docx scenarios (clean, warning, and slow abortable), and an immediate Stop Migration reset.',
            },
            {
              title: '390px Mobile Reflow & Keyboard Focus:',
              detail:
                'Testing the live build on narrow viewports exposed cramped horizontal stepper nodes from the desktop Figma frame, so I adapted the 6-stage pipeline for mobile with 44px touch targets and visible focus-visible rings.',
            },
          ],
        },
      },
      testing: {
        whoAndWhat:
          'I ran moderated usability walkthroughs with technical writers using interactive Figma prototypes covering both happy-path conversions and pre-flight schema error recovery.',
        whatChanged:
          'In v1, writers hesitated after conversion completed because "Download All" and "Push to GitHub" carried equal visual weight. In v2, I split Conversion Stage Reports from Next Actions, making repository synchronization the clear continuation while keeping stage reports one click away.',
      },
      result: {
        measured: [
          '~75% faster active user workflow and wait time compared to the legacy manual wizard.',
          '0 manual clicks required between 6 complex XML backend stages.',
          '1-click GitHub push with live audit telemetry and ~25% faster onboarding validated in task-analysis sessions.',
        ],
        productionMetrics: [
          'First-pass conversion success rate without engineering support tickets.',
          'Median time from file upload to merged GitHub pull request.',
          'Repeat usage rate of the 1-click GitHub sync vs. manual ZIP downloads.',
        ],
      },
      reflection: {
        differently:
          'If I were to revisit this project, I would design a bulk multi-file queue view earlier in the sprint so teams migrating 50+ legacy specs at once can monitor parallel jobs without switching tabs.',
        learned:
          'Enterprise tools rarely need more controls on screen. Giving technical writers predictable state visibility and one clear recovery path mattered far more than exposing every backend parameter.',
      },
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
      overview: {
        summary:
          'Women Ride-Hailing Safety UX is a mobile product concept focused on making active-trip emergency escalation faster, calmer, and more reliable for late-night commuters in India by integrating directly with the 112 national emergency system.',
        details: [
          'My role: I led user interviews, journey mapping, emergency flow architecture, high-contrast mobile UI design, and prototype testing alongside a project partner.',
          'Team context: 2-person UX sprint where I owned the active-trip Safety Dashboard, 112 SOS interaction model, and trusted-contact sharing flows.',
          'Tools & Timeline: Figma, qualitative commuter interviews, and mobile usability testing over 4 weeks.',
        ],
      },
      problem: {
        who: 'Female commuters taking late-night cab or auto rides in Indian cities.',
        whatWentWrong:
          'Mainstream ride-hailing apps bury safety tools 3 to 4 taps deep inside support menus, force riders to switch apps to share live trip details with family, and rely on single-tap SOS triggers that create fear of accidental emergency calls.',
        whyItMatters:
          'Under stress or in a moving vehicle, fine motor accuracy and reading comprehension drop sharply. Every extra tap or ambiguous label delays help when seconds matter.',
      },
      goal: {
        objective:
          'I wanted to design a calm, thumb-reachable active-trip Safety Dashboard that keeps live tracking active automatically and dispatches verified trip data to 112 and trusted contacts in one intentional gesture.',
        successCriteria: [
          'Zero taps required to activate live trip monitoring once a ride begins.',
          'Intentional 2-second press-and-hold SOS trigger that prevents pocket dials.',
          '1-tap access to live location sharing, trusted-contact calling, and verified driver details.',
        ],
      },
      research: {
        method:
          'I interviewed daily female commuters about their late-night ride routines and audited existing Indian ride-hailing safety flows (Uber, Ola, Rapido) alongside the 112 India emergency app.',
        learned:
          'Riders routinely took screenshots of driver plates and sent manual WhatsApp live locations before the car even moved—not because apps lacked safety features, but because riders did not trust buried menus in an emergency.',
      },
      insights: [
        'Riders avoid single-tap SOS buttons out of fear of triggering a false police alert while holding their phone in a bumpy cab.',
        'Seeing the driver photo, rating, and vehicle registration number on the same screen as SOS reassures riders that the right data will be sent.',
        'Manual live-tracking toggles are frequently forgotten; safety monitoring needs to be on by default during active trips.',
        'Loud red warning banners across the whole screen spike anxiety; a clean light surface with one unmistakable focal SOS target keeps riders calmer.',
      ],
      ideasOptions: {
        intro:
          'I tested multiple emergency trigger patterns to balance speed against accidental activation.',
        tradeoffs: [
          {
            rejected: 'Option A: A single-tap full-width red SOS bar pinned to the bottom edge.',
            shipped: 'Chosen: A centered 2-second press-and-hold SOS trigger that prevents pocket dials while remaining unmistakable under stress.',
          },
          {
            rejected: 'Option B: Requiring riders to manually toggle live tracking after boarding.',
            shipped: 'Chosen: Zero-tap live tracking enabled automatically at trip start, paired with a persistent status pill and 1-tap link sharing.',
          },
        ],
        visualPlaceholder: {
          label: '[Visual: Thumb-Zone Wireframes & SOS Trigger Explorations]',
          caption: 'Figure 01 · Competitive safety feature matrix auditing Uber, Ola, and Rapido against the SafeRide concept across 9 active-trip safety capabilities.',
        },
      },
      solution: {
        intro:
          'I structured the Safety Dashboard around three calm, scannable zones:',
        decisions: [
          'Verified Trip Context Header: Surfaces "Live tracking on" alongside the driver photo, rating, vehicle plate, and direct call/chat icons.',
          '2-Second Hold-to-SOS Centerpiece: A high-contrast circular SOS target with explicit subcopy confirming that alerts dispatch to 112 and trusted contacts.',
          '2x2 Quick-Action Grid & Trip Telemetry: Dedicated 1-tap tiles for Share Live Location, Call Trusted Contacts, Share via Link, and Driver & Trip Details above live Trip Time and Distance.',
        ],
        visualPlaceholder: {
          label: '[Visual: 112 Emergency Dispatch & Trusted-Contact Escalation Flow]',
          caption: 'End-to-end flow from 2-second hold activation to live GPS + vehicle plate dispatch and silent check-in.',
        },
      },
      testing: {
        whoAndWhat:
          'I tested the clickable mobile prototype with 6 commuters using a timed late-night scenario: verify driver details, share a live link with family, and trigger an emergency alert.',
        whatChanged:
          'Early prototypes showed only the SOS button and a map, which left testers unsure whether driver details were attached to the alert. In v2, I surfaced the verified driver card, vehicle plate, and explicit confirmation copy right below the SOS button.',
      },
      result: {
        measured: [
          'Concept sprint validated with 6/6 testers completing location sharing and 2-second SOS activation without mis-taps.',
          'Eliminated manual tracking setup via 0-tap active-trip monitoring and direct 112 dispatch architecture.',
        ],
        productionMetrics: [
          'Time-to-escalate from opening the app to confirmed 112 dispatch.',
          'False-positive / cancelled SOS rate (measuring whether 2s hold prevents accidental triggers).',
          'Percentage of late-night rides with active trusted-contact link sharing.',
        ],
      },
      reflection: {
        differently:
          'Next, I would design a low-connectivity SMS fallback state and a discreet lock-screen widget so riders can trigger 112 escalation even if mobile data drops or they cannot unlock the app openly.',
        learned:
          'Safety UX should feel reassuring rather than alarming. Calm hierarchy and explicit confirmation copy reduced rider hesitation far more effectively than loud warning banners.',
      },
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
      overview: {
        summary:
          "This was a targeted 2-week UX redesign of Presto's desktop AI Assistant page. I audited the existing workspace, identified the main onboarding and hierarchy bottlenecks, and redesigned the dark-mode interface end to end.",
        details: [
          'My role: Solo UI/UX Designer responsible for heuristic evaluation, information hierarchy, dark-mode surface tokens, and final Figma screens.',
          'Team context: Independent redesign sprint reviewed through peer design critiques.',
          'Tools & Timeline: Figma, WCAG contrast verification, and heuristic checklists over 2 weeks.',
        ],
      },
      problem: {
        who: 'First-time and returning team members using Presto AI to draft reports, checklists, and workspace tasks.',
        whatWentWrong:
          'The legacy assistant screen greeted users with competing toolbars, low-contrast labels, and a blank canvas that offered no starting point. Remaining AI credits were hidden inside account settings, causing unexpected mid-chat limits.',
        whyItMatters:
          'When an AI workspace feels blank and unpredictable, new users stall before typing their first prompt and lose trust when quota limits appear without warning.',
      },
      goal: {
        objective:
          'I aimed to make the Assistant page immediately actionable on first load while keeping all existing sidebar destinations intact and surfacing AI credit usage transparently.',
        successCriteria: [
          'Provide a clear 1-click "+ New Task" path and starter prompt chips directly in the empty state.',
          'Keep remaining AI credits visible at all times without interrupting the prompting canvas.',
          'Improve dark-mode legibility and visual grouping across navigation, history, and composer.',
        ],
      },
      research: {
        method:
          'I ran a structured Nielsen heuristic audit on the legacy Presto Assistant screen and benchmarked empty-state onboarding and usage-meter patterns across modern AI workspaces.',
        learned:
          'Users rarely read long onboarding paragraphs inside an AI tool—they scan for one obvious action button or two concrete example prompts they can click immediately.',
      },
      insights: [
        'A completely blank prompt canvas creates "blank-page paralysis" for new workspace members.',
        'Hiding AI credit counts inside Settings causes avoidable frustration when users hit Free Plan limits mid-conversation.',
        'Pure black (#000000) dark mode increases visual halation during long reading sessions; layered charcoal surfaces read more comfortably.',
        'Grouping utility controls (History, Theme, Workspace switcher) in the top-right frees the central canvas for focused prompting.',
      ],
      ideasOptions: {
        intro:
          'I weighed dense template galleries against a lighter, prompt-first workspace layout.',
        tradeoffs: [
          {
            rejected: 'Option A: Showing a dense grid of 12+ template cards on the empty assistant screen.',
            shipped: 'Chosen: A single focused "+ New Task" action paired with two lightweight starter chips ("Summarize last week\'s report", "Create onboarding checklist") right below the composer.',
          },
          {
            rejected: 'Option B: Hiding plan quota inside Settings to keep the left sidebar minimal.',
            shipped: 'Chosen: Placed a compact "25 of 25 AI credits left" meter in the sidebar footer and a dismissible tip about long chats near the composer.',
          },
        ],
        visualPlaceholder: {
          label: '[Visual: Heuristic Audit Markup & Sidebar/Canvas Wireframes]',
          caption: 'Figure 01 · Heuristic audit mapping 5 usability gaps in the legacy Presto Assistant UI to targeted dark/light hierarchy and onboarding interventions.',
        },
      },
      solution: {
        intro:
          'I rebuilt the desktop assistant around three structural improvements:',
        decisions: [
          'Guided Empty State: Centered the Presto identity with a clear "+ New Task" button and friendly illustration so first-time users know exactly where to start.',
          'Multimodal Composer + Starter Chips: Combined media/voice inputs, model selector ("Presto AI"), and 1-click "Try" prompt chips alongside a "Show Tasks" toggle.',
          'Persistent Credit Visibility: Anchored "Free Plan · 1 member · 25 of 25 AI credits left" in the lower-left sidebar and added a dismissible tip explaining how long chats affect limits.',
        ],
        visualPlaceholder: {
          label: '[Visual: Empty State -> Prompt Chip Click -> Active Task Thread Flow]',
          caption: 'Interaction sequence showing how starter chips pre-populate the composer and open the task view.',
        },
      },
      testing: {
        whoAndWhat:
          'I reviewed the redesigned screens in peer design critiques and ran quick 5-second first-impression checks to verify whether users could immediately spot how to start a task and check remaining credits.',
        whatChanged:
          'During critique, the first dark-mode pass used pure black (#000000) backgrounds that made text edges harsh. I shifted to layered warm-charcoal surfaces with subtle border separation and stronger contrast on the primary prompt bar and "Show Tasks" action.',
      },
      result: {
        measured: [
          'Delivered a focused dark-mode redesign with 1-click task launch, guided starter chips, and persistent AI credit visibility.',
          'Validated improved first-impression clarity in peer critiques (concept redesign; not deployed to live production).',
        ],
        productionMetrics: [
          'First-session prompt activation rate (percentage of new users who submit a prompt within 60 seconds).',
          'Click-through rate on the starter prompt chips vs. manual typing.',
          'Support tickets or drop-offs related to unexpected AI credit exhaustion.',
        ],
      },
      reflection: {
        differently:
          'If I extended this sprint, I would design the active multi-turn conversation state and a mid-chat "Start fresh thread to save credits" prompt to pair with the dismissible tip.',
        learned:
          'Empty states are the real onboarding of an AI product. Giving users one obvious next action and transparent credit limits removes hesitation before they type their first prompt.',
      },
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
    id: 'react',
    name: 'React',
    category: 'Front-End',
    usage:
      'Building interactive component architectures, state-driven UI flows, this portfolio, and the live XmlShift frontend simulation.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Front-End',
    usage:
      'Writing type-safe UI components, predictable state models, and cleaner design-to-engineering handoffs.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Front-End',
    usage:
      'Translating Figma spacing, typography, and Light/Dark WCAG design tokens into responsive production layouts.',
  },
  {
    id: 'github',
    name: 'Git & GitHub',
    category: 'Front-End',
    usage:
      'Version control, managing component iterations, and deploying live frontend prototypes directly to Vercel.',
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

const WORK_EXPERIENCE = [
  {
    id: 'metapercept',
    role: 'UI/UX Designer',
    company: 'Metapercept Technology Services',
    period: 'Jul 2025 – Feb 2026',
    location: 'Pune, India',
    summary:
      'Owned end-to-end UI/UX design and AI-assisted design-to-code prototyping across enterprise B2B SaaS products, pairing Figma Auto Layout systems with WCAG 2.1 AA accessibility and browser-ready front-end execution.',
    highlights: [
      'Redesigned XmlShift from a manual 5-gate wizard into a zero-touch 6-stage migration pipeline, cutting active user workflow and wait time by ~75%.',
      'Overhauled enterprise documentation IA for DocManager, resolving 7 WCAG 2.1 AA contrast and screen-reader barriers and speeding up document retrieval by ~30%.',
      'Built reusable Figma Auto Layout component libraries across 7–8 responsive screens and integrated AI-assisted wireframing to save 5–6 days per sprint.',
      'Translated Figma designs into interactive front-end prototypes and responsive UI code (React, Tailwind CSS, HTML/CSS) using AI-assisted workflows—validating real browser states, layout reflow, and accessibility to eliminate design-to-dev handoff friction.',
    ],
  },
];

const EDUCATION_DOSSIERS = [
  {
    id: 'be-comp',
    degree: 'B.E. in Computer Engineering',
    institution: "Pune District Education Association's College of Engineering (SPPU)",
    location: 'Pune, India',
    scoreValue: '7.38',
    scoreCaption: 'CGPA · Jun 2024',
    campusNote:
      'President, Cultural Club (2023–24) · Led event branding and design for the Annual Gathering.',
  },
  {
    id: 'diploma-comp',
    degree: 'Diploma in Computer Engineering',
    institution: 'MIT Polytechnic (MSBTE)',
    location: 'Chh. Sambhajinagar, India',
    scoreValue: '90.97%',
    scoreCaption: 'Score · Aug 2021',
    campusNote: null,
  },
];

const CREDENTIAL_PASSES = [
  {
    id: 'young-performer',
    year: '2026',
    title: 'Young Performer Award',
    issuer: 'Metapercept Technology Services',
    detail:
      'Recognized for B2B SaaS design velocity, WCAG 2.1 AA ownership, and cross-functional engineering handoff.',
    isHonor: true,
    classification: 'Honor',
  },
  {
    id: 'google-ux',
    year: '2024',
    title: 'Google UX Design Professional Certificate',
    issuer: 'Coursera · Google',
    detail:
      'End-to-end user research, wireframing, Figma prototyping, and moderated usability testing.',
    isHonor: false,
    classification: 'Certification',
  },
  {
    id: 'ui-systems',
    year: '2024',
    title: 'UI/UX Design & Accessibility Systems',
    issuer: 'Product Design Training',
    detail:
      'Responsive grid systems, Figma Auto Layout components, and WCAG 2.1 AA visual craft.',
    isHonor: false,
    classification: 'Certification',
  },
];

// ============================================================================
// 2. VISUAL APP ICON TOOLKIT (USER-UPLOADED BRAND SVGS)
// ============================================================================

const ToolAppIcon = memo(function ToolAppIcon({ id }) {
  switch (id) {
    case 'figma':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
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
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#470137" d="M22.667 1.6h82.666C117.867 1.6 128 11.733 128 24.267v79.466c0 12.534-10.133 22.667-22.667 22.667H22.667C10.133 126.4 0 116.267 0 103.733V24.267C0 11.733 10.133 1.6 22.667 1.6" />
          <path fill="#ff61f6" d="m67.307 34.4l-16 26.4l17.066 28c.107.213.16.427.107.64s-.267.053-.587.107H55.68c-.853 0-1.44-.054-1.813-.587c-1.12-2.24-2.294-4.427-3.414-6.667c-1.12-2.186-2.346-4.426-3.626-6.72s-2.56-4.586-3.84-6.933h-.107c-1.12 2.293-2.347 4.587-3.573 6.88a899 899 0 0 0-3.627 6.827c-1.227 2.24-2.453 4.533-3.68 6.72c-.213.533-.64.586-1.227.586H19.04c-.213 0-.373.107-.373-.16a.74.74 0 0 1 .106-.586l16.587-27.2l-16.16-27.36c-.16-.214-.213-.427-.107-.534c.107-.16.32-.213.534-.213h12.106c.267 0 .534.053.747.107c.213.106.373.266.533.48c1.014 2.293 2.187 4.586 3.414 6.88c1.28 2.293 2.506 4.533 3.84 6.773c1.28 2.24 2.453 4.48 3.573 6.773h.107c1.12-2.346 2.293-4.64 3.466-6.88s2.4-4.48 3.627-6.72s2.4-4.533 3.573-6.72c.054-.213.16-.426.32-.533c.214-.107.427-.16.694-.107H66.88a.49.49 0 0 1 .587.374c.053.053-.054.266-.16.373m24.64 56.267c-3.947.053-7.894-.747-11.467-2.4c-3.36-1.547-6.133-4.107-8.053-7.254c-1.974-3.253-2.934-7.306-2.934-12.16c-.053-3.946.96-7.84 2.934-11.253c2.026-3.467 4.96-6.347 8.48-8.267c3.733-2.08 8.213-3.093 13.493-3.093c.267 0 .64 0 1.12.053c.48.054 1.013.054 1.653.107V29.547c0-.374.16-.587.534-.587h10.826c.267-.053.48.16.534.373v50.88c0 .96.053 2.027.106 3.2c.107 1.12.16 2.187.214 3.094c0 .373-.16.693-.534.853a40.7 40.7 0 0 1-8.693 2.56c-2.72.48-5.44.747-8.213.747M97.173 80V56.533c-.48-.106-.96-.213-1.44-.266a19 19 0 0 0-1.76-.107c-2.08 0-4.16.427-6.026 1.387a11.96 11.96 0 0 0-4.534 3.946c-1.173 1.707-1.76 4-1.76 6.774a14.9 14.9 0 0 0 .907 5.493c.533 1.44 1.333 2.72 2.4 3.787a9.2 9.2 0 0 0 3.627 2.133c1.44.48 2.933.693 4.426.693c.8 0 1.547-.053 2.24-.106c.694.053 1.28-.054 1.92-.267" />
        </svg>
      );
    case 'wcag':
      return (
        <span className="h-8 px-1.5 rounded-[6px] bg-[#FFFFFF] border border-[var(--border-hairline)] inline-flex items-center justify-center shrink-0">
          <img
            src="https://www.w3.org/WAI/WCAG21/wcag2.1AA-v"
            alt="W3C WCAG 2.1 Level AA conformance"
            className="h-5 w-auto object-contain"
            loading="lazy"
          />
        </span>
      );
    case 'material':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M0 0h32v32H0z" fill="none" />
          <path fill="#1b50e0" d="M16 0C7.172 0 0 7.172 0 16s7.172 16 16 16s16-7.172 16-16S24.828 0 16 0m0 1c3.828 0 7.307 1.443 9.958 3.802H6.041A14.92 14.92 0 0 1 15.999 1zM6.417 5.802h19.167l-9.583 19.161zm-1.615.24v19.917A14.92 14.92 0 0 1 1 16.001c0-3.828 1.443-7.307 3.802-9.958zm22.396 0A14.92 14.92 0 0 1 31 16c0 3.828-1.443 7.307-3.802 9.958zm-21.396.76L15.5 26.198H5.802zm20.396 0v19.396H16.5l9.703-19.396zM6.042 27.198h19.917C23.219 29.651 19.673 31 16.001 31s-7.219-1.349-9.958-3.802z" />
        </svg>
      );
    case 'claude':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#d97757" d="m25.144 85.096l25.159-14.118l.421-1.23l-.421-.68h-1.23l-4.21-.26l-14.377-.388l-12.466-.518l-12.078-.648l-3.044-.648l-2.85-3.755l.292-1.879l2.558-1.716l3.659.324l8.095.55l12.143.842l8.807.519l13.05 1.36h2.072l.292-.842l-.713-.518l-.55-.519l-12.564-8.516l-13.6-9.002l-7.123-5.18l-3.853-2.623l-1.943-2.461l-.842-5.375l3.497-3.853l4.695.323l1.198.324l4.76 3.659l10.168 7.869l13.276 9.779l1.943 1.619l.777-.55l.097-.39l-.875-1.457l-7.22-13.049l-7.707-13.276l-3.432-5.504l-.907-3.304c-.323-1.36-.55-2.492-.55-3.885L33.53.712L35.73 0l5.311.713l2.235 1.942l3.302 7.545l5.343 11.884l8.29 16.158l2.428 4.792l1.295 4.436l.486 1.36h.842v-.777l.68-9.099l1.263-11.172l1.23-14.377l.421-4.047L70.864 4.5l3.983-2.623l3.109 1.49l2.558 3.658l-.356 2.364l-1.522 9.876l-2.979 15.478l-1.943 10.362h1.133l1.296-1.295l5.245-6.962l8.808-11.01l3.886-4.37l4.533-4.825l2.914-2.3h5.505l4.047 6.023l-1.813 6.218l-5.666 7.188l-4.696 6.087l-6.735 9.067l-4.21 7.253l.39.583l1.003-.097l15.219-3.238l8.224-1.49l9.811-1.683l4.437 2.072l.485 2.105l-1.748 4.306l-10.491 2.59l-12.305 2.461l-18.328 4.34l-.226.162l.259.323l8.257.778l3.53.194h8.645l16.093 1.198l4.21 2.784l2.525 3.4l-.421 2.59l-6.476 3.304l-8.743-2.073l-20.4-4.857l-6.993-1.749h-.972v.583l5.829 5.7l10.685 9.649l13.373 12.434l.68 3.076l-1.716 2.429l-1.813-.26l-11.754-8.84l-4.534-3.982l-10.264-8.646h-.68v.907l2.364 3.465l12.499 18.78l.647 5.764l-.906 1.878l-3.238 1.133l-3.562-.647l-7.318-10.265l-7.545-11.56l-6.087-10.361l-.745.421l-3.595 38.694l-1.683 1.975l-3.886 1.49l-3.238-2.46l-1.716-3.984l1.716-7.868l2.072-10.265l1.684-8.16l1.522-10.135l.906-3.368l-.064-.226l-.745.097l-7.642 10.492l-11.624 15.704l-9.197 9.843l-2.201.875l-3.82-1.976l.355-3.53l2.137-3.14l12.726-16.19l7.674-10.038l4.954-5.796l-.033-.842h-.29L22.066 98.987l-6.023.777l-2.59-2.429l.324-3.982l1.23-1.296l10.168-6.994Z" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0 text-[var(--text-primary)]" viewBox="0 0 512 512" aria-hidden="true">
          <path d="M0 0h512v512H0z" fill="none" />
          <path fill="currentColor" d="M132.4 291.9c-18.9-11-31.9-35-31.9-58c0-27.5 16.8-52.2 42.2-61.8v79.6c0 4.5 1.7 7.6 5.8 10l87.5 50.8l-30.9 17.8c-1.7 1-4.5 1-6.2 0zm31.6-42.2l30.6 18.2V166.6c0-4.5 1.7-7.6 5.8-10l69-40.2c-11.7-9.3-26.1-14.4-41.2-14.4c-38.8 0-67.3 28.1-67.3 65.6v76.5c0 2.5.7 4.2 3.1 5.6m48.8 29.1l41.5 23.3l41.2-23.3v-49.4l-41.2-23.3l-41.5 23.3zm0-105v35.7l87.5-51.1c4.1-2.4 7.9-2.1 11.3 0l69.3 40.5c.7-3.1.7-6.9.7-9.6c0-34.7-26.4-66.9-68.3-66.9c-11 0-22.3 2.4-31.2 7.6l-66.2 38.4c-2.5 1.3-3.1 3-3.1 5.4M512 256c0 141.4-114.6 256-256 256S0 397.4 0 256S114.6 0 256 0s256 114.6 256 256m-85.7 18.4c0-24-10.3-47-29.2-63.8c1.7-7.2 3.1-14.8 3.1-22c0-48.4-39.5-84.8-84.8-84.8c-9.3 0-18.5 1.7-27.5 4.8c-15.4-15.4-36.4-25.1-59.7-25.1c-41.2 0-75.5 29.5-83.1 68.7c-38.4 9.6-63.2 45.3-63.2 81.7c0 24 10.3 47 29.2 63.8c-1.7 7.2-3.1 14.8-3.1 22c0 48.4 39.5 84.8 84.8 84.8c9.3 0 18.5-1.7 27.5-4.8c15.4 15.4 36.4 25.1 59.7 25.1c41.2 0 75.5-29.5 83.1-68.7c38.4-9.6 63.2-45.3 63.2-81.7m-50.5-58L309.2 178c-1.7-1-4.5-1-6.2 0l-30.9 17.8l87.9 51.1c4.1 2.4 5.8 5.5 5.8 10v79.3c25.4-9.6 41.9-34.7 41.9-61.8c0-23-13-47.1-31.9-58m-80.3 118v-35.7L208 349.5c-4.1 2.4-7.6 2.4-11.7 0l-69-39.8c-.3 3.1-.7 6.5-.7 10c0 36.7 28.8 66.2 68.3 66.2c11 0 22.3-2.4 31.2-7.6l66.2-38.4c2.5-1.3 3.2-3.1 3.2-5.5m49.1-75.8l-30.9-18.2v101.3c0 4.5-1.7 7.6-5.8 10l-69 40.2c11.7 9.3 26.1 14.4 41.2 14.4c38.8 0 67.6-28.1 67.6-65.6v-76.5c0-2.5-.7-4.2-3.1-5.6" />
        </svg>
      );
    case 'gemini':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <defs>
            <linearGradient id="geminiGradPortfolio" x1="16" y1="112" x2="112" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00b95c" />
              <stop offset="35%" stopColor="#fbbc04" />
              <stop offset="68%" stopColor="#fc413d" />
              <stop offset="100%" stopColor="#3186ff" />
            </linearGradient>
          </defs>
          <path
            fill="url(#geminiGradPortfolio)"
            d="M64 2c1.3 0 2.5.9 2.8 2.2 1 4 2.4 7.9 4 11.6 4.2 9.8 10 18.6 17.4 26 7.4 7.4 16.2 13.2 26 17.4 3.7 1.6 7.6 3 11.6 4 1.3.3 2.2 1.5 2.2 2.8s-.9 2.5-2.2 2.8c-4 1-7.9 2.4-11.6 4-9.8 4.2-18.6 10-26 17.4-7.4 7.4-13.2 16.2-17.4 26-1.6 3.7-3 7.6-4 11.6-.3 1.3-1.5 2.2-2.8 2.2s-2.5-.9-2.8-2.2c-1-4-2.4-7.9-4-11.6-4.2-9.8-10-18.6-17.4-26-7.4-7.4-16.2-13.2-26-17.4-3.7-1.6-7.6-3-11.6-4C.9 68.5 0 67.3 0 66s.9-2.5 2.2-2.8c4-1 7.9-2.4 11.6-4 9.8-4.2 18.6-10 26-17.4 7.4-7.4 13.2-16.2 17.4-26 1.6-3.7 3-7.6 4-11.6C61.5 2.9 62.7 2 64 2Z"
          />
        </svg>
      );
    case 'illustrator':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#300" d="M22.7 1.6h82.7c12.5 0 22.7 10.1 22.7 22.7v79.5c0 12.5-10.1 22.7-22.7 22.7H22.7C10.1 126.4 0 116.3 0 103.7V24.3C0 11.7 10.1 1.6 22.7 1.6" />
          <path fill="#ff9a00" d="M61.9 76.3H42l-4 12.5c-.1.5-.5.8-1 .7H27c-.6 0-.7-.3-.6-1l17.2-49.4c.2-.5.3-1.1.5-1.8c.2-1.1.3-2.3.3-3.5c-.1-.3.2-.5.4-.6h13.8c.4 0 .6.2.7.4l19.5 54.9c.2.6 0 .9-.5.9H67.1c-.4.1-.7-.2-.9-.6zM45.1 65.4h13.5c-.3-1.1-.7-2.5-1.2-3.8c-.5-1.4-1-3-1.4-4.6c-.5-1.7-1-3.3-1.5-4.9c-.5-1.7-1-3.2-1.4-4.7q-.6-2.25-1.2-4.2h-.1q-.75 3.45-1.8 6.9c-.8 2.6-1.6 5.2-2.5 7.9c-.8 2.7-1.6 5.2-2.4 7.4m45.6-22.7c-1.8.1-3.5-.6-4.7-1.9s-1.9-3.1-1.8-4.9c-.1-1.8.6-3.5 1.9-4.7s3-1.9 4.7-1.9c2.1 0 3.7.6 4.9 1.9s1.8 3 1.8 4.7c.1 1.8-.6 3.6-1.9 4.9s-3.1 2-4.9 1.9m-6 46.3V47.9c0-.5.2-.7.7-.7H96c.5 0 .7.3.7.7V89c0 .6-.2.9-.7.9H85.5c-.5-.1-.8-.4-.8-.9" />
        </svg>
      );
    case 'photoshop':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#001e36" d="M22.667 1.6h82.666C117.867 1.6 128 11.733 128 24.267v79.466c0 12.534-10.133 22.667-22.667 22.667H22.667C10.133 126.4 0 116.267 0 103.733V24.267C0 11.733 10.133 1.6 22.667 1.6" />
          <path fill="#31a8ff" d="M45.867 33.333c-1.6 0-3.2 0-4.853.054c-1.654.053-3.201.053-4.641.107c-1.44.053-2.773.053-4.053.106c-1.227.053-2.08.053-2.987.053c-.373 0-.533.213-.533.587v54.88c0 .48.213.694.64.694h10.347c.373-.054.64-.374.586-.747v-17.12c1.013 0 1.76 0 2.294.053c.533.053 1.386.053 2.666.053c4.374 0 8.374-.48 12-1.813c3.467-1.28 6.454-3.52 8.587-6.507q3.2-4.48 3.2-11.36c0-2.4-.426-4.693-1.226-6.933A17 17 0 0 0 64 39.36a19.05 19.05 0 0 0-7.147-4.374c-2.987-1.12-6.613-1.653-10.986-1.653m1.19 10.505c1.9.036 3.75.368 5.476 1.068c1.547.587 2.827 1.654 3.734 3.04a8.8 8.8 0 0 1 1.227 4.748c0 2.346-.534 4.16-1.654 5.493c-1.174 1.333-2.667 2.347-4.373 2.827c-1.974.64-4.054.959-6.134.959h-2.827c-.64 0-1.332-.053-2.079-.106v-17.92c.373-.054 1.12-.107 2.187-.053c1.013-.054 2.239-.054 3.626-.054q.41-.01.817-.002m44.73 2.723c-3.787 0-6.934.586-9.44 1.866c-2.293 1.067-4.267 2.773-5.6 4.906c-1.173 1.974-1.814 4.16-1.814 6.454a11.45 11.45 0 0 0 1.227 5.44a13.8 13.8 0 0 0 4.054 4.533a32.6 32.6 0 0 0 7.573 3.84c2.613 1.013 4.373 1.813 5.227 2.506c.853.694 1.28 1.387 1.28 2.134c0 .96-.587 1.867-1.44 2.24c-.96.48-2.4.747-4.427.747c-2.133 0-4.267-.267-6.294-.8a22.8 22.8 0 0 1-6.613-2.613c-.16-.107-.32-.16-.48-.053c-.16.106-.213.319-.213.479v9.28c-.053.427.213.8.587 1.013a21.5 21.5 0 0 0 5.44 1.707c2.4.48 4.799.693 7.252.693c3.84 0 7.041-.586 9.654-1.706c2.4-.96 4.48-2.613 5.973-4.747a12.4 12.4 0 0 0 2.08-7.093a11.5 11.5 0 0 0-1.226-5.493c-1.014-1.814-2.454-3.307-4.214-4.427a38.6 38.6 0 0 0-8.213-3.894a49 49 0 0 1-3.787-1.76c-.693-.373-1.333-.853-1.813-1.44c-.32-.427-.533-.906-.533-1.386s.16-1.013.426-1.44c.374-.533.96-.907 1.653-1.067c1.014-.266 2.134-.427 3.2-.374c2.027 0 4 .267 5.974.694c1.814.373 3.52.96 5.12 1.814c.213.106.48.106.96 0a.66.66 0 0 0 .267-.534v-8.693c0-.214-.054-.427-.107-.64c-.107-.213-.32-.427-.533-.48A18.8 18.8 0 0 0 98.4 47.04a46 46 0 0 0-6.613-.48z" />
        </svg>
      );
    case 'premiere':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 512 512" aria-hidden="true">
          <path d="M0 0h512v512H0z" fill="none" />
          <path fill="#00005b" d="M90.7 6.4h330.7c50.1 0 90.7 40.5 90.7 90.7V415c0 50.1-40.5 90.7-90.7 90.7H90.7C40.5 505.6 0 465.1 0 414.9V97.1C0 46.9 40.5 6.4 90.7 6.4" />
          <path fill="#99f" d="M121.6 356.3V136.5c0-1.5.6-2.3 2.1-2.3c3.6 0 7 0 11.9-.2c5.1-.2 10.5-.2 16.2-.4c5.8-.2 11.9-.2 18.6-.4c6.6-.2 13-.2 19.4-.2c17.5 0 32 2.1 43.9 6.6c10.7 3.6 20.5 9.6 28.6 17.5c6.8 6.8 12.2 15.1 15.6 24.3c3.2 9 4.9 18.1 4.9 27.7c0 18.3-4.3 33.5-12.8 45.4s-20.5 20.9-34.3 26c-14.5 5.3-30.5 7.3-48 7.3c-5.1 0-8.5 0-10.7-.2s-5.1-.2-9.2-.2v68.5c.2 1.5-.9 2.8-2.3 3h-41.4c-1.7 0-2.6-.9-2.6-2.8zm46.5-180.7v71.7c3 .2 5.8.4 8.3.4h11.3c8.3 0 16.6-1.3 24.5-3.8c6.8-1.9 12.8-6 17.5-11.3c4.5-5.3 6.6-12.6 6.6-22c.2-6.6-1.5-13.2-4.9-19c-3.6-5.5-8.7-9.8-14.9-12.2c-7.9-3.2-16.4-4.5-25.2-4.3c-5.5 0-10.5 0-14.5.2c-4.2-.2-7.2.1-8.7.3m145.5 12.6h37.3c2.1 0 3.8 1.5 4.5 3.4c.6 1.7 1.1 3.4 1.3 5.3c.4 2.1.9 4.5 1.1 6.6c.2 2.3.4 4.9.4 7.7c6.4-7.5 14.1-13.7 22.8-18.3c9.8-5.5 21.1-8.3 32.4-8.3c1.5-.2 2.8.9 3 2.3v42.5c0 1.7-1.1 2.3-3.4 2.3c-7.7-.2-15.6.4-23 2.1c-6.2 1.3-12.2 3.2-17.9 5.8c-4.1 1.9-7.9 4.5-10.9 7.9v108.8c0 2.1-.9 3-2.8 3h-42c-1.7.2-3.2-.9-3.4-2.6v-119c0-5.1 0-10.5-.2-16s-.2-11.1-.4-16.6c0-4.9-.4-9.6-.9-14.5c-.2-1.1.4-2.1 1.5-2.3c0-.4.4-.4.6-.1" />
        </svg>
      );
    case 'canva':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 80 80" aria-hidden="true">
          <defs>
            <linearGradient id="canvaGradPortfolio" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00c4cc" />
              <stop offset="100%" stopColor="#7d2ae7" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="40" fill="url(#canvaGradPortfolio)" />
          <path fill="#fff" d="M57.27 48.205c-.331 0-.622.279-.924.888c-3.414 6.922-9.31 11.82-16.133 11.82c-7.89 0-12.776-7.122-12.776-16.96c0-16.668 9.286-26.304 17.443-26.304c3.811 0 6.139 2.395 6.139 6.207c0 4.524-2.57 6.919-2.57 8.514c0 .716.445 1.15 1.328 1.15c3.55 0 7.715-4.078 7.715-9.84c0-5.585-4.862-9.691-13.018-9.691c-13.48 0-25.46 12.497-25.46 29.788c0 13.384 7.643 22.23 19.436 22.23c12.517 0 19.754-12.454 19.754-16.497c0-.895-.457-1.305-.935-1.305" />
        </svg>
      );
    case 'react':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="-12 -11 24 22" aria-hidden="true">
          <circle cx="0" cy="0" r="2.05" fill="#087EA4" />
          <g stroke="#087EA4" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'typescript':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <rect x="4" y="4" width="120" height="120" rx="16" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M27 64h44v9.6H55v41.4H43V73.6H27V64zm50.4 39.2c3.5 2.4 8.3 4.2 13.4 4.2 5.2 0 8.2-2.1 8.2-5.4 0-3.2-2.4-4.9-8.8-7.1-9.4-3.2-15.2-7.8-15.2-15.9 0-9.1 7.6-15.7 19.2-15.7 5.7 0 10.6 1.3 14 3.1l-2.8 9.2c-2.6-1.4-6.7-2.8-11.3-2.8-4.7 0-7.5 2-7.5 4.8 0 3.1 2.8 4.6 9.5 7 9.9 3.6 14.7 8.4 14.7 16.5 0 9.4-7.2 16.2-20.5 16.2-6.1 0-12.1-1.6-15.7-3.8l2.8-10.3z"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 54 33" aria-hidden="true">
          <path
            fill="#06B6D4"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
          />
        </svg>
      );
    case 'github':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0 text-[var(--text-primary)]" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.09.73-.28.73-.55v-1.84c-3.03.64-3.67-1.46-3.67-1.46-.55-1.29-1.28-1.65-1.28-1.65-.92-.65.1-.65.1-.65 1.1 0 1.73 1.1 1.73 1.1.92 1.65 2.57 1.2 3.21.92a2 2 0 0 1 .64-1.47c-2.47-.27-5.04-1.19-5.04-5.5 0-1.1.46-2.1 1.2-2.84a3.76 3.76 0 0 1 0-2.93s.91-.28 3.11 1.1c1.8-.49 3.7-.49 5.5 0 2.1-1.38 3.02-1.1 3.02-1.1a3.76 3.76 0 0 1 0 2.93c.83.74 1.2 1.74 1.2 2.94 0 4.21-2.57 5.13-5.04 5.4.45.37.82.92.82 2.02v3.03c0 .27.1.64.73.55A11 11 0 0 0 12 1.27"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#e44d26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198l-45.019 12.48z" />
          <path fill="#f16529" d="m64 116.8l36.378-10.086l8.559-95.878H64z" />
          <path fill="#ebebeb" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692l3.382 37.927H64zm0 35.743l-.061.017l-15.327-4.14l-.979-10.975H33.816l1.928 21.609l28.193 7.826l.063-.017z" />
          <path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849l-15.35 4.143v14.319l28.215-7.82l.207-2.325l3.234-36.233l.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092l.628-6.978l.329-3.692z" />
        </svg>
      );
    case 'css3':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0" viewBox="0 0 128 128" aria-hidden="true">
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
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 shrink-0 rounded-[4px]" viewBox="0 0 128 128" aria-hidden="true">
          <path d="M0 0h128v128H0z" fill="none" />
          <path fill="#f0db4f" d="M1.408 1.408h125.184v125.185H1.408z" />
          <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981c-3.832-1.761-8.104-3.022-9.377-5.926c-.452-1.69-.512-2.642-.226-3.665c.821-3.32 4.784-4.355 7.925-3.403c2.023.678 3.938 2.237 5.093 4.724c5.402-3.498 5.391-3.475 9.163-5.879c-1.381-2.141-2.118-3.129-3.022-4.045c-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235c-5.926 6.724-4.236 18.492 2.975 23.335c7.104 5.332 17.54 6.545 18.873 11.531c1.297 6.104-4.486 8.08-10.234 7.378c-4.236-.881-6.592-3.034-9.139-6.949c-4.688 2.713-4.688 2.713-9.508 5.485c1.143 2.499 2.344 3.63 4.26 5.795c9.068 9.198 31.76 8.746 35.83-5.176c.165-.478 1.261-3.666.38-8.581M69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149c-1.713 3.558-6.152 3.117-8.175 2.427c-2.059-1.012-3.106-2.451-4.319-4.485c-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901c4.462 2.678 10.459 3.499 16.731 2.059c4.082-1.189 7.604-3.652 9.448-7.401c2.666-4.915 2.094-10.864 2.07-17.444c.06-10.735.001-21.468.001-32.237" />
        </svg>
      );
  }
});

// ============================================================================
// 3. PROJECT IMAGE SHOWCASE (WITH CLEAN FALLBACK FRAME)
// ============================================================================

const ProjectImage = memo(function ProjectImage({ image }) {
  const [hasError, setHasError] = useState(false);

  if (!image) return null;

  if (hasError) {
    return (
      <div className="w-full aspect-[16/10] rounded-[12px] border border-white/20 bg-black/25 p-6 flex flex-col items-center justify-center text-center gap-2.5 text-white/85">
        <ImageIcon className="w-7 h-7 opacity-75" aria-hidden="true" />
        <p className="font-mono text-xs font-medium">{image.aspectLabel}</p>
        <p className="text-xs text-white/70 max-w-xs">
          Place <code className="font-mono text-white">public{image.src}</code> in your repo to display this screenshot.
        </p>
      </div>
    );
  }

  if (image.variant === 'portrait') {
    return (
      <div className="w-full rounded-[12px] bg-black/15 border border-white/15 p-4 sm:p-6 flex items-center justify-center">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="max-h-[380px] sm:max-h-[430px] w-auto h-auto object-contain rounded-[18px] shadow-2xl"
        />
      </div>
    );
  }

  return (
    <div
      style={image.bgHex ? { backgroundColor: image.bgHex } : undefined}
      className="w-full rounded-[12px] border border-white/15 p-2 sm:p-3 overflow-hidden flex items-center justify-center"
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className="w-full h-auto object-contain rounded-[8px] block"
      />
    </div>
  );
});

// ============================================================================
// 4. FULL-PAGE EDITORIAL CASE STUDY VIEW & PROCESS VISUALS
// ============================================================================

const CASE_STUDY_SECTIONS = [
  { id: 'cs-overview', num: '01', label: 'Overview' },
  { id: 'cs-problem', num: '02', label: 'Problem' },
  { id: 'cs-goal', num: '03', label: 'Goal' },
  { id: 'cs-research', num: '04', label: 'Research' },
  { id: 'cs-insights', num: '05', label: 'Insights' },
  { id: 'cs-ideas', num: '06', label: 'Ideas & Options' },
  { id: 'cs-solution', num: '07', label: 'Solution' },
  { id: 'cs-testing', num: '08', label: 'Testing' },
  { id: 'cs-result', num: '09', label: 'Result' },
  { id: 'cs-reflection', num: '10', label: 'Reflection' },
];

// --- Vector Brand Logos for SafeRide Competitive Matrix (Light/Dark Adaptive) ---

const UberLogoSVG = memo(function UberLogoSVG({ className = 'h-4 w-auto' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 926.906 321.777"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M53.328,229.809c3.917,10.395,9.34,19.283,16.27,26.664c6.93,7.382,15.14,13.031,24.63,16.948c9.491,3.917,19.81,5.875,30.958,5.875c10.847,0,21.015-2.034,30.506-6.102s17.776-9.792,24.856-17.173c7.08-7.382,12.579-16.194,16.496-26.438c3.917-10.244,5.875-21.692,5.875-34.347V0h47.453v316.354h-47.001v-29.376c-10.545,11.147-22.974,19.734-37.285,25.761c-14.312,6.025-29.752,9.038-46.323,9.038c-16.873,0-32.615-2.938-47.228-8.813c-14.612-5.875-27.267-14.235-37.962-25.082S15.441,264.006,9.265,248.79C3.088,233.575,0,216.628,0,197.947V0h47.453v195.236C47.453,207.891,49.411,219.414,53.328,229.809z"
        />
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M332.168,0v115.243c10.545-10.545,22.748-18.905,36.607-25.082s28.924-9.265,45.193-9.265c16.873,0,32.689,3.163,47.453,9.49c14.763,6.327,27.567,14.914,38.414,25.761s19.434,23.651,25.761,38.414c6.327,14.764,9.49,30.431,9.49,47.002c0,16.57-3.163,32.162-9.49,46.774c-6.327,14.613-14.914,27.343-25.761,38.188c-10.847,10.847-23.651,19.434-38.414,25.761c-14.764,6.327-30.581,9.49-47.453,9.49c-16.27,0-31.409-3.088-45.419-9.265c-14.01-6.176-26.288-14.537-36.833-25.082v28.924h-45.193V0H332.168z M337.365,232.746c4.067,9.642,9.717,18.078,16.948,25.309c7.231,7.231,15.667,12.956,25.308,17.174c9.642,4.218,20.036,6.327,31.184,6.327c10.847,0,21.09-2.109,30.731-6.327s18.001-9.942,25.083-17.174c7.08-7.23,12.729-15.667,16.947-25.309c4.218-9.641,6.327-20.035,6.327-31.183c0-11.148-2.109-21.618-6.327-31.41s-9.867-18.303-16.947-25.534c-7.081-7.23-15.441-12.88-25.083-16.947s-19.885-6.102-30.731-6.102c-10.846,0-21.09,2.034-30.731,6.102s-18.077,9.717-25.309,16.947c-7.23,7.231-12.955,15.742-17.173,25.534c-4.218,9.792-6.327,20.262-6.327,31.41C331.264,212.711,333.298,223.105,337.365,232.746z"
        />
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M560.842,155.014c6.025-14.462,14.312-27.191,24.856-38.188s23.049-19.659,37.511-25.986s30.129-9.49,47.001-9.49c16.571,0,31.937,3.013,46.098,9.038c14.16,6.026,26.362,14.387,36.606,25.083c10.244,10.695,18.229,23.35,23.952,37.962c5.725,14.613,8.587,30.506,8.587,47.68v14.914H597.901c1.507,9.34,4.52,18.002,9.039,25.985c4.52,7.984,10.168,14.914,16.947,20.789c6.779,5.876,14.462,10.471,23.049,13.784c8.587,3.314,17.7,4.972,27.342,4.972c27.418,0,49.563-11.299,66.435-33.896l32.991,24.404c-11.449,15.366-25.609,27.418-42.481,36.155c-16.873,8.737-35.854,13.106-56.944,13.106c-17.174,0-33.217-3.014-48.131-9.039s-27.869-14.462-38.866-25.309s-19.659-23.576-25.986-38.188s-9.491-30.506-9.491-47.679C551.803,184.842,554.817,169.476,560.842,155.014z M624.339,137.162c-12.805,10.696-21.316,24.932-25.534,42.708h140.552c-3.917-17.776-12.278-32.012-25.083-42.708c-12.805-10.695-27.794-16.043-44.967-16.043C652.133,121.119,637.144,126.467,624.339,137.162z"
        />
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M870.866,142.359c-9.641,10.545-14.462,24.856-14.462,42.934v131.062h-45.646V85.868h45.193v28.472c5.725-9.34,13.182-16.722,22.371-22.145c9.189-5.424,20.111-8.136,32.766-8.136h15.817v42.482h-18.981C892.86,126.542,880.507,131.814,870.866,142.359z"
        />
      </g>
    </svg>
  );
});

const OlaLogoSVG = memo(function OlaLogoSVG({ className = 'h-5 w-auto' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24.821384 8.6751005"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" fillRule="evenodd" transform="matrix(.26458333 0 0 .26458333 .10983 .124)">
        <path
          fill="currentColor"
          d="m81.97 14.91-5.919 10.197-5.05.02 10.969-19.193 10.928 19.193h-5.13l-5.798-10.218zm-15.938 5.778h5.656l-2.626 4.439h-7.372l.02-5.405v-13.67h4.343l-.02 14.636zm-15.512-14.635c5.393.02 9.756 4.28 9.736 9.546-.02 5.247-4.383 9.508-9.777 9.508-5.373-.02-9.736-4.28-9.736-9.547.02-5.247 4.383-9.507 9.777-9.507zm-.02 14.616c2.888 0 5.21-2.269 5.21-5.07.021-2.8-2.322-5.089-5.19-5.089-2.869-.02-5.212 2.269-5.212 5.07-.02 2.8 2.323 5.089 5.191 5.089zm-17.796-6.585c-.06-.79-.263-1.835-.566-2.84a14.404 14.404 0 0 0 -3.171-5.583c-.768-.828-1.636-1.598-2.93-2.505a49.385 49.385 0 0 1 -2.908-1.558c-.626-.355-1.374-.79-2.363-1.105a17.068 17.068 0 0 0 -3.576-.453c-1.17-.04-2.343.06-3.474.276-1.192.197-2.182.512-3.495.828-2.97 1.282-5.272 3.215-7.252 5.78-6.908 9.645-.666 23.157 10.868 24.754 1.899.257 3.798.158 5.595-.256l1.273-.335c.04-.02.101-.04.141-.04l1.455-.552c.08-.04.141-.06.222-.099l.606-.276a16.59 16.59 0 0 0 3.252-2.11 18.578 18.578 0 0 1 -2.949 2.189l.06.04c.203-.06.384-.119.586-.158 0 0 0 .315-.04.256-.323.237.182.02.828-.316.647-.335 1.273-.75 1.838-1.223.829-.69 1.556-1.44 2.586-2.662 1.05-1.835 2.364-3.433 2.97-5.583.202-.572.383-1.242.505-1.933.12-.69.202-1.4.202-2.13-.02-.73-.101-1.48-.263-2.406zm-14.948 16.214c3.535-.553 6.504-2.505 8.928-5.168.667-.967 1.192-1.855 1.838-2.821.808-1.973.748-3.728 1.01-4.97.324-2.25-.444-4.064-1.09-5.997-.99-2.249-2.303-3.925-4.606-5.227-5.818-3.59-13.736-2.585-17.513 2.781-.02 0-.122.138-.324.414.263-1.104.93-1.755 1.596-2.387 1.98-1.617 4.283-2.9 6.909-3.53 2.97-.316 5.918 0 8.564 1.282 3.96 2.248 6.586 5.78 7.252 9.96v3.867c-.828 6.332-6.282 11.145-12.564 11.796zm14.524-14.4c-.142-9.27-9.373-15.523-18.362-14.26-2.626.65-5.495 1.952-7.535 3.767-.99.65-1.454 1.854-2.444 2.82-3.96 5.78-3.272 13.177 1.656 17.675a19.107 19.107 0 0 0 2.02 1.736c-4.12-2.467-5.979-6.196-6.625-10.731 0-1.618.323-3.216.666-4.833 2.304-7.082 9.555-12.23 17.454-10.928 1.313.316 2.626.651 3.96.967 1.656.65 3.292 1.617 4.605 2.9 1.313 1.281 2.303 2.899 3.293 4.496.666 1.283.99 2.9 1.313 4.182.06.73.06 1.48 0 2.21z"
        />
        <path
          fill="#fff"
          d="m24.078 16.036c0 3.985-3.353 7.22-7.494 7.22-4.14 0-7.494-3.235-7.494-7.22 0-3.984 3.353-7.219 7.494-7.219s7.494 3.235 7.494 7.22z"
        />
        <path
          fill="#d7df23"
          d="m24.119 14.813c-.101-.552-.263-.986-.424-1.597-.647-1.342-1.596-2.387-2.849-3.275-4.686-3.096-11.13-.118-11.816 5.169-.262 2.091.485 4.103 1.818 5.642-.404-.415-.848-.848-1.151-1.342l-.04.04c.04.118.202.197.242.315 0 0-.162 0-.121-.02-.121-.137-.02.08.161.375.162.296.364.573.606.829.344.375.707.71 1.313 1.164.89.453 1.677 1.045 2.707 1.321.283.08.606.158.93.217.343.06.666.08 1.03.08.343 0 .707-.04 1.151-.12a8.3 8.3 0 0 0 1.353-.275 7.012 7.012 0 0 0 2.667-1.5c.384-.354.93-.808 1.353-1.4.344-.67.384-1.006.546-1.302.161-.296.363-.631.505-1.085a9.289 9.289 0 0 0 .202-1.637c-.02-.552-.06-1.085-.182-1.598zm-4.808-3.668c.687.394.788.453.424.197.526.118.849.414 1.172.71.788.888 1.434 1.933 1.757 3.136.182 1.361.04 2.722-.545 3.926-1.05 1.834-2.727 3.057-4.727 3.392-.222 0-.464 0-.687.02.566-.099.93-.454 1.96-.829 1.11-.394 2.363-2.228 2.97-3.294 1.777-2.9-.324-5.582-2.324-7.258zm-3.797 11.4c-3.07-.315-5.434-2.82-5.757-5.72.282 1.618 1.252 2.86 2.565 3.965.465.296 1.151.71 1.616 1.006.788.296 1.252.612 2.02.75h-.444zm8.261-5.266c-.14.612-.282 1.203-.424 1.815-.303.75-.747 1.519-1.353 2.13-.606.612-1.374 1.085-2.141 1.539-.606.315-1.374.473-2 .63-.364.04-.788-.118-1.152-.137 4.485-.119 7.555-4.28 6.889-8.403-.324-1.203-.97-2.249-1.758-3.294-.323-.454-.95-.73-1.414-1.184-2.808-1.755-6.524-1.4-8.645.908a9.594 9.594 0 0 0 -.829.966c1.132-1.657 2.95-2.82 5.131-3.156.768-.02 1.556.119 2.323.257 3.394 1.025 5.919 4.3 5.373 7.93z"
        />
      </g>
    </svg>
  );
});

const RapidoLogoSVG = memo(function RapidoLogoSVG({ className = 'h-5 w-auto' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 76 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="75.3488" height="32" rx="16" fill="#F8CB19" />
      <path d="M35.7513 11.2719C35.1369 11.0431 34.5276 10.9285 33.9252 10.9285C32.7683 10.9285 31.6952 11.236 30.7072 11.8503C29.7185 12.4647 29.2245 13.6166 29.2245 15.3035L29.2119 24.4291H30.4829C31.1394 24.4265 31.6706 23.8934 31.6706 23.2368V23.1997L31.6832 19.4976C31.9725 20.0036 32.3575 20.3779 32.8401 20.6186C33.2976 20.8354 33.8282 20.9438 34.4312 20.9438C35.5642 20.9438 36.4923 20.4863 37.2151 19.5701C37.9384 18.6299 38.2995 17.4006 38.2995 15.8819C38.2995 14.3633 37.9378 13.2064 37.2151 12.2662C36.8534 11.8321 36.3657 11.5012 35.7507 11.2719H35.7513ZM35.263 18.0515C34.9013 18.5575 34.4073 18.8108 33.7803 18.8108C33.1054 18.8108 32.5868 18.5575 32.2258 18.0515C31.8641 17.594 31.6832 16.9072 31.6832 15.9903C31.6832 15.0023 31.8515 14.2789 32.1892 13.8208C32.5509 13.3148 33.0569 13.0615 33.7078 13.0615C34.3587 13.0615 34.9013 13.3148 35.2623 13.8208C35.624 14.3268 35.8049 15.0502 35.8049 15.9903C35.8049 16.858 35.624 17.5449 35.2623 18.0515H35.263Z" fill="#010101" />
      <path d="M51.891 8.63349C51.891 7.975 51.3573 7.44191 50.6994 7.44191H49.4329V12.4111C49.1437 11.9537 48.758 11.5794 48.276 11.2901C47.8179 11.0494 47.2873 10.9284 46.6849 10.9284C45.5513 10.9284 44.6238 11.3985 43.9011 12.3387C43.2016 13.2549 42.8525 14.4717 42.8525 15.9903C42.8525 17.5089 43.2016 18.7509 43.9011 19.6419C44.2627 20.1 44.7442 20.4315 45.3472 20.6363C45.9496 20.8411 46.5639 20.9438 47.1909 20.9438C48.3478 20.9438 49.4203 20.6426 50.4089 20.0402C51.397 19.4377 51.8916 18.2808 51.8916 16.5694V8.67067V8.63286L51.891 8.63349ZM48.9263 18.0874C48.5646 18.5934 48.0586 18.8467 47.4077 18.8467C46.7568 18.8467 46.2142 18.5934 45.8532 18.0874C45.4915 17.5814 45.3106 16.846 45.3106 15.8819C45.3106 15.0142 45.4915 14.3393 45.8532 13.8573C46.2149 13.3513 46.7082 13.098 47.3358 13.098C47.9634 13.098 48.5047 13.3393 48.8903 13.8214C49.252 14.3274 49.4329 15.0148 49.4329 15.8825C49.4329 16.8466 49.264 17.582 48.9269 18.088L48.9263 18.0874Z" fill="#010101" />
      <path d="M61.1913 13.098C60.7572 12.2063 60.0823 11.5793 59.1668 11.2176C58.3715 10.9284 57.4793 10.8503 56.4913 10.9826C55.5026 11.1156 54.6954 11.5428 54.0691 12.2662C53.6834 12.7003 53.3999 13.2423 53.2197 13.8932C53.0388 14.5441 52.9487 15.195 52.9487 15.8453C52.9487 16.6406 53.0571 17.4062 53.2739 18.1415C53.4906 18.8769 53.8523 19.461 54.3589 19.8952C54.841 20.3294 55.4856 20.6362 56.2934 20.8171C57.1006 20.9979 57.9021 20.9797 58.6979 20.7629C59.5896 20.5701 60.3249 20.0761 60.9034 19.2802C61.168 18.8952 61.3854 18.4251 61.5543 17.87C61.7225 17.3161 61.8076 16.6532 61.8076 15.8813C61.8076 14.8207 61.6028 13.8926 61.1932 13.0973L61.1913 13.098ZM58.8775 18.0149C58.5883 18.4484 58.2569 18.72 57.8832 18.8284C57.5089 18.9368 57.1422 18.9248 56.7805 18.7925C56.4188 18.6601 56.1655 18.4976 56.0212 18.3041C55.6595 17.87 55.4547 17.105 55.4062 16.0079C55.3577 14.9115 55.587 14.086 56.093 13.5309C56.2613 13.3626 56.5265 13.2234 56.8882 13.115C57.2499 13.0066 57.6116 13.0129 57.9727 13.1333C58.3344 13.2542 58.6532 13.5309 58.9305 13.965C59.2071 14.3986 59.3463 15.0495 59.3463 15.9172C59.3224 16.8813 59.1655 17.5807 58.8763 18.0143L58.8775 18.0149Z" fill="#010101" />
      <path d="M18.6427 10.9228C17.9918 10.9228 17.3591 11.0072 16.7447 11.1761C16.1304 11.345 15.5935 11.6103 15.136 11.9713C14.6534 12.357 14.274 12.8693 13.9974 13.5082C13.7202 14.1472 13.5815 14.9361 13.5815 15.8763L13.5841 20.9425H14.8531C15.5116 20.9425 16.0447 20.4088 16.0447 19.751L16.0422 15.1875C16.0422 14.1907 16.8506 13.3822 17.8475 13.3822H17.7763H17.8317C18.4826 13.3709 19.005 12.8403 19.005 12.1894V10.9228H18.6433H18.6427Z" fill="#010101" />
      <path d="M40.5816 10.9221C39.9023 10.9221 39.3516 11.4792 39.3516 12.1666V20.952H40.6206C41.2791 20.952 41.8122 20.4182 41.8122 19.7604V12.1666C41.8122 11.4792 41.2615 10.9221 40.5822 10.9221H40.5816Z" fill="#010101" />
      <path d="M27.129 11.6153C26.4541 11.1578 25.4415 10.9285 24.0918 10.9285C22.8864 10.9285 21.9588 11.2057 21.3079 11.7602C20.7295 12.2429 20.3917 12.8573 20.2953 13.604H21.6853C22.0187 13.5643 22.393 13.6009 23.0313 13.2039C23.1094 13.1453 23.1983 13.0974 23.2966 13.0621C23.5618 12.9663 23.8624 12.9178 24.2008 12.9178C24.514 12.9178 24.8574 12.972 25.231 13.0804C25.6047 13.1887 25.7912 13.4238 25.7912 13.7855C25.7912 14.2682 25.2606 14.5807 24.2002 14.7256C23.9834 14.7502 23.7931 14.7994 23.6217 14.8157C23.4535 14.8321 23.318 14.8491 23.1876 14.8699C22.2714 15.0142 21.5184 15.3041 20.9279 15.7376C20.3369 16.1718 20.042 16.8946 20.042 17.9072C20.042 18.9916 20.3671 19.7692 21.018 20.2393C21.669 20.7094 22.4283 20.9444 23.2959 20.9444C23.7301 20.9444 24.2298 20.9142 24.7962 20.8543C25.3621 20.7938 25.899 20.6319 26.4049 20.366C26.887 20.1252 27.3029 19.7333 27.6526 19.1908C28.0017 18.6482 28.1768 17.8952 28.1768 16.9311V13.6406C28.1768 12.7729 27.8271 12.098 27.1283 11.6159L27.129 11.6153ZM25.8271 16.8221C25.8271 17.497 25.6337 18.0275 25.2487 18.4132C24.8637 18.7988 24.3325 18.9916 23.6576 18.9916C23.2474 18.9916 22.9342 18.8959 22.7175 18.7024C22.5007 18.4856 22.3917 18.1964 22.3917 17.8347C22.3917 17.5694 22.4761 17.3048 22.645 17.0395C22.8378 16.8467 23.151 16.6904 23.5852 16.5694L24.4169 16.3886C25.0193 16.2436 25.4894 16.0874 25.8271 15.9185V16.8221Z" fill="#010101" />
      <path d="M40.62 7.46497H40.5431C39.8846 7.46497 39.3516 7.99869 39.3516 8.65655V9.92563H40.6206C41.2791 9.92563 41.8122 9.39191 41.8122 8.73405V8.65718C41.8122 7.99869 41.2785 7.4656 40.6206 7.4656L40.62 7.46497Z" fill="#010101" />
    </svg>
  );
});

const SafeRideShieldSVG = memo(function SafeRideShieldSVG({ className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 34"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.36 0.6335C13.56 0.5454 13.78 0.5 14 0.5C14.22 0.5 14.44 0.5454 14.64 0.6335L25.03 5.1558C25.62 5.4103 26.11 5.8334 26.46 6.3728C26.81 6.9121 27 7.5439 27 8.1899V19.508C27 21.544 26.47 23.543 25.46 25.304C24.46 27.065 23.01 28.524 21.27 29.534L14.81 33.283C14.56 33.425 14.28 33.5 14 33.5C13.72 33.5 13.44 33.425 13.19 33.283L6.73 29.534C4.99 28.524 3.54 27.064 2.54 25.303C1.53 23.541 1 21.541 1 19.505V8.1899C1 7.5442 1.19 6.9127 1.54 6.3737C1.89 5.8347 2.39 5.4118 2.97 5.1574L13.36 0.6335ZM20.02 14.8669C20.32 14.5557 20.48 14.139 20.48 13.7064C20.48 13.2738 20.31 12.86 20 12.5541C19.7 12.2482 19.3 12.0747 18.87 12.0709C18.44 12.0671 18.03 12.2334 17.73 12.534L12.38 17.967L10.27 15.834C9.97 15.533 9.56 15.367 9.13 15.371C8.7 15.374 8.3 15.548 8 15.854C7.69 16.16 7.52 16.574 7.52 17.006C7.52 17.439 7.68 17.855 7.98 18.167L11.23 21.466C11.53 21.776 11.94 21.949 12.38 21.949C12.81 21.949 13.22 21.776 13.52 21.466L20.02 14.8669Z"
      />
    </svg>
  );
});

// --- A) XmlShift Before/After Pipeline Visual (Modern Editorial Workflow) ---

const XMLSHIFT_BEFORE_STEPS = [
  {
    id: 'upload',
    label: '1. Upload',
    sub: 'Select Word (.docx) file',
    stopLabel: 'Click Next',
    isPause: true,
  },
  {
    id: 'preflight',
    label: '2. Pre-Flight',
    sub: 'Wait to check file structure',
    stopLabel: 'Click Next',
    isPause: true,
  },
  {
    id: 'transform',
    label: '3. Transform',
    sub: 'Wait to convert into XML',
    stopLabel: 'Click Next',
    isPause: true,
  },
  {
    id: 'postflight',
    label: '4. Post-Flight',
    sub: 'Verify & export manually',
    stopLabel: 'Manual Export',
    isPause: false,
  },
];

const XMLSHIFT_CHAIN_STAGES = [
  { id: 'preflight', label: 'Pre-Flight', sub: 'Check file' },
  { id: 'transform', label: 'Transform', sub: 'Build XML' },
  { id: 'postflight', label: 'Post-Flight', sub: 'Verify tags' },
  { id: 'enrich', label: 'Enrich', sub: 'Add metadata' },
];

const XmlShiftStepIcon = memo(function XmlShiftStepIcon({ id, className = 'w-4 h-4' }) {
  switch (id) {
    case 'upload':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
      );
    case 'preflight':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <circle cx="11.5" cy="14.5" r="2.5" />
          <path d="M13.3 16.3 15 18" />
        </svg>
      );
    case 'transform':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'postflight':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
});

const XmlShiftPipelineVisual = memo(function XmlShiftPipelineVisual({ caption }) {
  return (
    <figure
      role="region"
      aria-labelledby="xmlshift-flow-title"
      aria-describedby="xmlshift-flow-desc"
      className="space-y-3 pt-2"
    >
      <div className="diag-frame rounded-2xl border border-[var(--diag-border-strong)] bg-[var(--bg-surface)] p-4 sm:p-6 md:p-7 overflow-hidden">
        {/* 1. Modern Editorial Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-[var(--border-hairline)]">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <span
              className="diag-pill w-10 h-10 rounded-xl bg-[var(--diag-blue-bg)] text-[var(--diag-blue-text)] border border-[var(--diag-blue-border)] inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true" focusable="false">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </span>
            <div className="space-y-0.5 min-w-0">
              <h3
                id="xmlshift-flow-title"
                className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug"
              >
                How the Workflow Changed
              </h3>
              <p
                id="xmlshift-flow-desc"
                className="text-sm text-[var(--text-secondary)]"
              >
                Replaced 4 manual stop-and-wait prompts with one automatic run.
              </p>
            </div>
          </div>

          <span className="diag-pill shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--diag-green-bg)] text-[var(--diag-green-text)] border border-[var(--diag-green-border)] font-mono text-xs font-semibold">
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
            <span>4 manual stops removed</span>
          </span>
        </div>

        {/* 2. PART 1 — BEFORE (2x2 Symmetrical Horizontal Auto-Layout Ordered List) */}
        <div className="pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-[var(--diag-red-border)] shrink-0"
                aria-hidden="true"
              />
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--diag-red-text)]">
                Before: Manual Stage-Gate Wizard
              </h4>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Writers had to wait &amp; click Next at every stage
            </p>
          </div>

          <ol
            aria-label="Before: 4 manual stage-gate steps"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0"
          >
            {XMLSHIFT_BEFORE_STEPS.map((step) => (
              <li
                key={step.id}
                className="diag-card rounded-xl border border-[var(--diag-border-strong)] bg-[var(--diag-node-bg)] p-3.5 flex flex-wrap items-center justify-between gap-3 min-w-0"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span
                    className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--diag-border-strong)] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <XmlShiftStepIcon id={step.id} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--diag-node-text)] leading-snug">
                      {step.label}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] leading-snug">
                      {step.sub}
                    </p>
                  </div>
                </div>

                <span className="diag-pill shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-mono font-semibold bg-[var(--diag-red-bg)] text-[var(--diag-red-text)] border border-[var(--diag-red-border)]">
                  {step.isPause ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 shrink-0" aria-hidden="true" focusable="false">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <span aria-hidden="true">↓</span>
                  )}
                  <span>{step.stopLabel}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* 3. TRANSITION DIVIDER */}
        <div className="relative my-6 flex items-center justify-center" aria-hidden="true">
          <div className="diag-connector w-full border-t border-[var(--diag-connector)]" />
          <span className="diag-pill absolute rounded-full border border-[var(--diag-border-strong)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
            ↓ Redesigned into a single automated flow
          </span>
        </div>

        {/* 4. PART 2 — AFTER (3 Full-Width Horizontal Auto-Layout Ordered List) */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[var(--diag-green-solid)] shrink-0"
                aria-hidden="true"
              />
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--diag-green-text)]">
                After: Zero-Touch Pipeline (My Redesign)
              </h4>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Upload once — the system handles every step
            </p>
          </div>

          <ol
            aria-label="After: 3-phase automated zero-touch pipeline"
            className="space-y-0 list-none p-0 m-0"
          >
            {/* Phase 1 — Guardrailed Upload (Full-Width Horizontal Row, Cobalt Tint) */}
            <li className="space-y-0">
              <div className="diag-card rounded-xl border border-[var(--diag-blue-border)] bg-[var(--diag-blue-bg)] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <span
                    className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--diag-blue-border)] text-[var(--diag-blue-text)] inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <XmlShiftStepIcon id="upload" className="w-4 h-4" />
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-display text-sm sm:text-base font-semibold text-[var(--diag-blue-text)]">
                      1. Guardrailed Upload
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--diag-blue-text)] leading-relaxed">
                      Checks the Word file upfront before starting. One click launches the entire run.
                    </p>
                  </div>
                </div>

                <span className="diag-pill shrink-0 self-start sm:self-center inline-flex items-center px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--diag-blue-border)] font-mono text-xs font-semibold text-[var(--diag-blue-text)]">
                  1 Click to Start
                </span>
              </div>

              {/* Connector 1 -> 2 */}
              <div className="h-6 flex items-center justify-center text-[var(--diag-connector)]" aria-hidden="true">
                <ChevronDown className="w-4 h-4" aria-hidden="true" focusable="false" />
              </div>
            </li>

            {/* Phase 2 — Auto-Chained Execution (Full-Width Featured Card, Emerald Accent Border) */}
            <li className="space-y-0">
              <div className="diag-card rounded-xl border-2 border-[var(--diag-green-border)] bg-[var(--diag-surface)] p-4 sm:p-5">
                {/* Top Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[var(--border-hairline)]">
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                      2. Auto-Chained Execution
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                      All 4 XML conversion stages run automatically back-to-back with live progress.
                    </p>
                  </div>

                  <span className="diag-pill shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--diag-green-bg)] text-[var(--diag-green-text)] border border-[var(--diag-green-border)] font-mono text-xs font-semibold">
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
                    <span>0 Manual Clicks</span>
                  </span>
                </div>

                {/* Full-Width 4-Stage Visual Stepper */}
                <div className="py-4">
                  <ol
                    aria-label="4 automated XML conversion stages"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative list-none p-0 m-0"
                  >
                    <div
                      className="diag-connector hidden sm:block absolute top-[15px] left-[12.5%] right-[12.5%] h-[2px] bg-[var(--diag-green-border)]"
                      aria-hidden="true"
                    />
                    {XMLSHIFT_CHAIN_STAGES.map((stage) => (
                      <li
                        key={stage.id}
                        className="flex flex-col items-center text-center relative z-10 gap-1.5 min-w-0"
                      >
                        <span
                          className="diag-pill w-[30px] h-[30px] rounded-full bg-[var(--diag-green-solid)] text-[var(--diag-green-solid-fg)] border border-[var(--diag-green-border)] inline-flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-4 h-4" aria-hidden="true" focusable="false" />
                        </span>
                        <div className="space-y-0.5 min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                            {stage.label}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {stage.sub}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Bottom Telemetry & Control Strip */}
                <div className="pt-3.5 mt-1 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)] min-w-0">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Live Activity Log
                    </span>
                    <span className="inline-flex flex-wrap items-center gap-1.5 font-mono text-xs">
                      <span className="diag-pill px-2 py-0.5 rounded bg-[var(--diag-blue-bg)] text-[var(--diag-blue-text)] border border-[var(--diag-blue-border)] font-semibold">
                        <span aria-hidden="true">i </span>INFO
                      </span>
                      <span className="diag-pill px-2 py-0.5 rounded bg-[var(--diag-green-bg)] text-[var(--diag-green-text)] border border-[var(--diag-green-border)] font-semibold">
                        <span aria-hidden="true">✓ </span>OK
                      </span>
                      <span className="diag-pill px-2 py-0.5 rounded bg-[var(--diag-amber-bg)] text-[var(--diag-amber-text)] border border-[var(--diag-amber-border)] font-semibold">
                        <span aria-hidden="true">! </span>WARN
                      </span>
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      Progressive stage downloads
                    </span>
                  </div>

                  <span className="diag-pill shrink-0 self-start sm:self-center rounded-lg border border-[var(--diag-red-border)] bg-[var(--diag-red-bg)] text-[var(--diag-red-text)] px-3 py-1.5 text-xs font-mono font-semibold inline-flex items-center gap-1.5">
                    <span aria-hidden="true">■</span>
                    <span>Emergency Stop Migration control</span>
                  </span>
                </div>
              </div>

              {/* Connector 2 -> 3 */}
              <div className="h-6 flex items-center justify-center text-[var(--diag-connector)]" aria-hidden="true">
                <ChevronDown className="w-4 h-4" aria-hidden="true" focusable="false" />
              </div>
            </li>

            {/* Phase 3 — GitHub & Telemetry Handoff (Full-Width Horizontal Row, Emerald Tint) */}
            <li>
              <div className="diag-card rounded-xl border border-[var(--diag-green-border)] bg-[var(--diag-green-bg)] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <span
                    className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--diag-green-border)] text-[var(--diag-green-text)] inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true" focusable="false">
                      <line x1="6" x2="6" y1="3" y2="15" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="6" cy="18" r="3" />
                      <path d="M18 9a9 9 0 0 1-9 9" />
                    </svg>
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-display text-sm sm:text-base font-semibold text-[var(--diag-green-text)]">
                      3. GitHub &amp; Telemetry Handoff
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--diag-green-text)] leading-relaxed">
                      Download validated OASIS DITA files or commit straight to your repository in one click.
                    </p>
                  </div>
                </div>

                <span className="diag-pill shrink-0 self-start sm:self-center inline-flex items-center px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--diag-green-border)] font-mono text-xs font-semibold text-[var(--diag-green-text)]">
                  1-Click GitHub Push
                </span>
              </div>
            </li>
          </ol>
        </div>
      </div>

      {caption && (
        <figcaption className="font-mono text-xs text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
});

// --- B) SafeRide Competitive Safety Matrix (Indigo & Crimson Theme + Vector Brand Logos) ---

const SAFERIDE_FEATURES = [
  { id: 'sos', label: 'SOS Button', uber: 'yes', ola: 'yes', rapido: 'yes', saferide: 'yes' },
  { id: 'tracking', label: 'Live Trip Sharing', uber: 'yes', ola: 'yes', rapido: 'yes', saferide: 'yes' },
  { id: 'pin', label: 'Driver PIN Verification', uber: 'yes', ola: 'yes', rapido: 'no', saferide: 'yes' },
  { id: 'deviation', label: 'Route Deviation Detection', uber: 'yes', ola: 'partial', rapido: 'no', saferide: 'yes' },
  { id: 'contacts', label: 'Trusted Contacts', uber: 'yes', ola: 'yes', rapido: 'no', saferide: 'yes' },
  { id: 'voice', label: 'Voice SOS', uber: 'no', ola: 'no', rapido: 'no', saferide: 'yes' },
  { id: 'checkin', label: 'Smart Check-in', uber: 'no', ola: 'no', rapido: 'no', saferide: 'yes' },
  { id: '112', label: '112 Emergency Integration', uber: 'partial', ola: 'no', rapido: 'no', saferide: 'yes' },
  { id: 'timeline', label: 'Emergency Timeline (for contacts)', uber: 'no', ola: 'no', rapido: 'no', saferide: 'yes' },
];

const SafeRideStatusBadge = memo(function SafeRideStatusBadge({ status, brand }) {
  if (status === 'yes') {
    return (
      <span className="diag-pill inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--diag-full-bg)] text-[var(--diag-full-fg)] border border-[var(--diag-full-bg)]">
        <Check className="w-3.5 h-3.5" aria-hidden="true" focusable="false" />
        <span className="sr-only">{brand}: Supported</span>
      </span>
    );
  }
  if (status === 'partial') {
    return (
      <span className="diag-pill inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--diag-partial-bg)] text-[var(--diag-partial-fg)] border border-[var(--diag-partial-border)] font-mono text-xs font-bold">
        <span aria-hidden="true">~</span>
        <span className="sr-only">{brand}: Partial support</span>
      </span>
    );
  }
  return (
    <span className="diag-pill inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--diag-miss-bg)] text-[var(--diag-miss-fg)] border border-[var(--diag-miss-bg)]">
      <X className="w-3.5 h-3.5" aria-hidden="true" focusable="false" />
      <span className="sr-only">{brand}: Not supported</span>
    </span>
  );
});

const SafeRideComparisonVisual = memo(function SafeRideComparisonVisual({ caption }) {
  return (
    <figure
      role="region"
      aria-labelledby="saferide-matrix-title"
      aria-describedby="saferide-matrix-desc"
      className="space-y-3 pt-2"
    >
      <div className="diag-frame rounded-[14px] border border-[var(--diag-border-strong)] bg-[var(--diag-surface)] p-4 sm:p-6 space-y-5">
        {/* Header + Status Legend */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="diag-pill w-8 h-8 rounded-full bg-[var(--diag-blue-bg)] text-[var(--diag-blue-text)] border border-[var(--diag-blue-border)] inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <SafeRideShieldSVG className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h3
                id="saferide-matrix-title"
                className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)]"
              >
                Safety Feature Comparison
              </h3>
              <p
                id="saferide-matrix-desc"
                className="font-mono text-xs text-[var(--text-secondary)]"
              >
                Competitive audit · 9 active-trip safety capabilities
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-primary)] font-mono">
            <span className="inline-flex items-center gap-1.5">
              <span className="diag-pill w-3 h-3 rounded-full bg-[var(--diag-full-bg)] inline-flex items-center justify-center text-[9px] text-[var(--diag-full-fg)]" aria-hidden="true">✓</span>
              <span>Supported</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="diag-pill w-3 h-3 rounded-full bg-[var(--diag-partial-bg)] border border-[var(--diag-partial-border)] inline-flex items-center justify-center text-[9px] text-[var(--diag-partial-fg)] font-bold" aria-hidden="true">~</span>
              <span>Partial</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="diag-pill w-3 h-3 rounded-full bg-[var(--diag-miss-bg)] inline-flex items-center justify-center text-[9px] text-[var(--diag-miss-fg)]" aria-hidden="true">×</span>
              <span>Not supported</span>
            </span>
          </div>
        </div>

        {/* Desktop 5-Column Comparison Table */}
        <div className="hidden md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-hairline)]">
                <th scope="col" className="py-3 pr-4 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Safety Feature
                </th>
                <th scope="col" className="py-3 px-2 text-center">
                  <div className="inline-flex flex-col items-center gap-1 text-[var(--text-primary)]">
                    <UberLogoSVG className="h-4 sm:h-5 w-auto" />
                    <span className="sr-only">Uber</span>
                  </div>
                </th>
                <th scope="col" className="py-3 px-2 text-center">
                  <div className="inline-flex flex-col items-center gap-1 text-[var(--text-primary)]">
                    <OlaLogoSVG className="h-5 w-auto" />
                    <span className="sr-only">Ola</span>
                  </div>
                </th>
                <th scope="col" className="py-3 px-2 text-center">
                  <div className="inline-flex flex-col items-center gap-1">
                    <span className="inline-flex rounded-full ring-1 ring-[var(--diag-border-strong)]">
                      <RapidoLogoSVG className="h-5 w-auto" />
                    </span>
                    <span className="sr-only">Rapido</span>
                  </div>
                </th>
                <th
                  scope="col"
                  className="py-3 px-3 text-center rounded-t-[10px] bg-[var(--diag-blue-bg)] border-t border-x border-[var(--diag-blue-border)]"
                >
                  <div className="inline-flex items-center justify-center gap-1.5 text-[var(--diag-blue-text)]">
                    <SafeRideShieldSVG className="w-4 h-4 shrink-0" />
                    <span className="font-display text-xs font-bold">SafeRide</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {SAFERIDE_FEATURES.map((row, idx) => {
                const isLast = idx === SAFERIDE_FEATURES.length - 1;
                return (
                  <tr key={row.id} className="hover:bg-[var(--bg-subtle)]/60 transition-colors">
                    <th scope="row" className="py-3 pr-4 text-sm font-medium text-[var(--text-primary)]">
                      {row.label}
                    </th>
                    <td className="py-3 px-2 text-center">
                      <SafeRideStatusBadge status={row.uber} brand="Uber" />
                    </td>
                    <td className="py-3 px-2 text-center">
                      <SafeRideStatusBadge status={row.ola} brand="Ola" />
                    </td>
                    <td className="py-3 px-2 text-center">
                      <SafeRideStatusBadge status={row.rapido} brand="Rapido" />
                    </td>
                    <td
                      className={`py-3 px-3 text-center bg-[var(--diag-blue-bg)] border-x border-[var(--diag-blue-border)] ${
                        isLast ? 'rounded-b-[10px] border-b' : ''
                      }`}
                    >
                      <SafeRideStatusBadge status={row.saferide} brand="SafeRide" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Accessible List (Zero Horizontal Scroll at 320px+) */}
        <ul
          aria-label="Safety feature comparison by platform"
          className="md:hidden space-y-2.5 list-none p-0 m-0"
        >
          {SAFERIDE_FEATURES.map((row) => (
            <li
              key={row.id}
              className="diag-card rounded-[10px] border border-[var(--diag-border-strong)] bg-[var(--diag-node-bg)] p-3.5 space-y-3"
            >
              <p className="text-sm font-semibold text-[var(--diag-node-text)]">
                {row.label}
              </p>
              <div className="grid grid-cols-4 gap-2 items-center">
                <div className="flex flex-col items-center gap-1.5 text-[var(--text-primary)]">
                  <UberLogoSVG className="h-3.5 w-auto" />
                  <SafeRideStatusBadge status={row.uber} brand="Uber" />
                </div>
                <div className="flex flex-col items-center gap-1.5 text-[var(--text-primary)]">
                  <OlaLogoSVG className="h-4 w-auto" />
                  <SafeRideStatusBadge status={row.ola} brand="Ola" />
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex rounded-full ring-1 ring-[var(--diag-border-strong)]">
                    <RapidoLogoSVG className="h-4 w-auto" />
                  </span>
                  <SafeRideStatusBadge status={row.rapido} brand="Rapido" />
                </div>
                <div className="flex flex-col items-center gap-1.5 py-1.5 rounded-[8px] bg-[var(--diag-blue-bg)] border border-[var(--diag-blue-border)] text-[var(--diag-blue-text)]">
                  <SafeRideShieldSVG className="w-4 h-4" />
                  <SafeRideStatusBadge status={row.saferide} brand="SafeRide" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {caption && (
        <figcaption className="font-mono text-xs text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
});

// --- C) Presto Annotated Heuristic Audit Screenshot (public/images/presto-audit.png) ---

const PrestoAuditImageVisual = memo(function PrestoAuditImageVisual({ caption }) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      role="figure"
      aria-label="Annotated heuristic audit of the original Presto Assistant screen"
      className="space-y-3 pt-2"
    >
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--diag-surface)] p-2 sm:p-3 overflow-hidden">
        {hasError ? (
          <div className="w-full aspect-[16/10] bg-[var(--bg-subtle)] p-6 flex flex-col items-center justify-center text-center gap-2.5 text-[var(--text-secondary)]">
            <ImageIcon className="w-7 h-7 opacity-70" aria-hidden="true" />
            <p className="font-mono text-xs font-medium text-[var(--text-primary)]">
              Presto Heuristic Audit Screenshot
            </p>
            <p className="text-xs max-w-xs">
              Place <code className="font-mono text-[var(--text-primary)]">public/images/presto-audit.png</code> in your repo to display this annotated audit.
            </p>
          </div>
        ) : (
          <img
            src="/images/presto-audit.png"
            alt="Annotated heuristic audit of the original Presto Assistant screen highlighting the missing dark mode switch and lack of prompt starter help"
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full h-auto block object-contain rounded-[8px]"
          />
        )}
      </div>

      {caption && (
        <figcaption className="font-mono text-xs text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
});

const CaseStudyProcessVisual = memo(function CaseStudyProcessVisual({ slug, caption }) {
  if (slug === 'xmlshift') return <XmlShiftPipelineVisual caption={caption} />;
  if (slug === 'women-safety-ux') return <SafeRideComparisonVisual caption={caption} />;
  if (slug === 'presto-assistant') return <PrestoAuditImageVisual caption={caption} />;
  return null;
});

function CaseStudyPage({
  study,
  nextStudy,
  theme,
  onToggleTheme,
  onBack,
  onSelectStudy,
}) {
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('cs-overview');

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
            {study.liveDemoUrl ? (
              <>
                <a
                  href={study.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${study.title} live frontend demo (opens in a new tab)`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-[8px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs sm:text-sm font-medium hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
                >
                  <span className="hidden sm:inline">Open Live Demo</span>
                  <span className="sm:hidden">Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                {study.behanceUrl && (
                  <a
                    href={study.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors"
                  >
                    Behance
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </>
            ) : (
              study.behanceUrl && (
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
              )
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
                className={`snap-start shrink-0 inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full text-xs font-medium transition-colors border ${
                  isActive
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">{sec.num}</span>
                <span>{sec.label}</span>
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

            {/* 3. Measured Impact Ledger */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] pb-2">
              {study.metrics.map((m) => (
                <div key={m.label} className="py-4 sm:px-6 first:sm:pl-0 last:sm:pr-0">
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

        {/* 4. Asymmetric 12-Column Reading Layout (10 Numbered Sections) */}
        <section className="pt-6 pb-16">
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
                      className={`flex items-baseline gap-2 py-1.5 text-sm transition-colors border-l-2 pl-3 ${
                        isActive
                          ? 'border-[var(--accent)] text-[var(--text-primary)] font-medium'
                          : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-70">{sec.num}</span>
                      <span>{sec.label}</span>
                    </a>
                  );
                })}
              </nav>

              {(study.liveDemoUrl || study.behanceUrl) && (
                <div className="pt-5 border-t border-[var(--border-hairline)] space-y-2.5">
                  {study.liveDemoUrl && (
                    <a
                      href={study.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${study.title} live frontend demo (opens in a new tab)`}
                      className="flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      Open live frontend demo
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                  {study.behanceUrl && (
                    <a
                      href={study.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      Open full deck on Behance
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </aside>

            {/* Right Editorial Body — 10 Case Study Writer Sections */}
            <article className="lg:col-span-8 lg:col-start-5 max-w-[65ch] space-y-14">
              {/* 01. Overview */}
              <div id="cs-overview" className="space-y-4">
                <p className="font-mono text-xs text-[var(--accent)]">01 · OVERVIEW</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Overview
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.overview.summary}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {editorial.overview.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 mt-2.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 02. Problem */}
              <div id="cs-problem" className="space-y-4 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">02 · PROBLEM</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Problem
                </h2>
                <div className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <p>
                    <strong className="font-medium text-[var(--text-primary)]">Who has it: </strong>
                    {editorial.problem.who}
                  </p>
                  <p>
                    <strong className="font-medium text-[var(--text-primary)]">What was going wrong: </strong>
                    {editorial.problem.whatWentWrong}
                  </p>
                  <blockquote className="pl-5 py-1 border-l-[3px] border-[var(--accent)] text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                    {editorial.problem.whyItMatters}
                  </blockquote>
                </div>
              </div>

              {/* 03. Goal */}
              <div id="cs-goal" className="space-y-4 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">03 · GOAL</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Goal
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.goal.objective}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {editorial.goal.successCriteria.map((criterion) => (
                    <li
                      key={criterion}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{criterion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 04. Research */}
              <div id="cs-research" className="space-y-4 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">04 · RESEARCH</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Research
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.research.method}
                </p>
                <p className="text-base text-[var(--text-primary)] leading-relaxed">
                  {editorial.research.learned}
                </p>
              </div>

              {/* 05. Insights */}
              <div id="cs-insights" className="space-y-5 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">05 · INSIGHTS</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Insights
                </h2>
                <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {editorial.insights.map((finding, idx) => (
                    <li
                      key={finding}
                      className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <span className="font-mono text-xs font-semibold text-[var(--accent)] shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 06. Ideas & Options */}
              <div id="cs-ideas" className="space-y-5 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">06 · IDEAS &amp; OPTIONS</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Ideas &amp; Options
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.ideasOptions.intro}
                </p>
                <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {editorial.ideasOptions.tradeoffs.map((row) => (
                    <div
                      key={row.rejected}
                      className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Option Considered &amp; Rejected
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {row.rejected}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                          Direction Chosen &amp; Why
                        </p>
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                          {row.shipped}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <CaseStudyProcessVisual
                  slug={study.slug}
                  caption={editorial.ideasOptions.visualPlaceholder.caption}
                />
              </div>

              {/* 07. Solution */}
              <div id="cs-solution" className="space-y-5 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">07 · SOLUTION</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Solution
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.solution.intro}
                </p>
                <ul className="space-y-3">
                  {editorial.solution.decisions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Real Project Image Showcase */}
                <figure className="space-y-3 pt-2">
                  <div
                    style={{ backgroundColor: study.bgHex }}
                    className="rounded-[14px] border border-[var(--border-hairline)] p-4 sm:p-8"
                  >
                    <ProjectImage image={study.image} />
                  </div>
                  {study.image?.caption && (
                    <figcaption className="font-mono text-xs text-[var(--text-muted)]">
                      {study.image.caption}
                    </figcaption>
                  )}
                </figure>

                {editorial.solution.figmaToCode && (
                  <div className="p-5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      {editorial.solution.figmaToCode.label}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {editorial.solution.figmaToCode.intro}
                    </p>
                    <ul className="space-y-2.5 pt-0.5">
                      {editorial.solution.figmaToCode.points.map((point) => (
                        <li
                          key={point.title}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-primary)] leading-relaxed"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 mt-2"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold">{point.title} </strong>
                            <span className="text-[var(--text-secondary)]">{point.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {study.liveDemoUrl && (
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
                    <div className="space-y-1 max-w-xl">
                      <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        Interactive Frontend Simulation
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {study.liveDemoNote}
                      </p>
                    </div>

                    <a
                      href={study.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${study.title} live frontend demo (opens in a new tab)`}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-primary-text)] hover:bg-[var(--accent)] hover:text-[#FFFFFF] transition-colors"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* 08. Testing */}
              <div id="cs-testing" className="space-y-4 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">08 · TESTING</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Testing
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {editorial.testing.whoAndWhat}
                </p>
                <blockquote className="pl-5 py-1 border-l-[3px] border-[var(--accent)] text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  <strong className="font-medium">What changed afterward: </strong>
                  {editorial.testing.whatChanged}
                </blockquote>
              </div>

              {/* 09. Result */}
              <div id="cs-result" className="space-y-5 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">09 · RESULT</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Result
                </h2>
                <ul className="space-y-3">
                  {editorial.result.measured.map((point) => (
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

                <div className="p-5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Metrics I would track in production
                  </p>
                  <ul className="space-y-2">
                    {editorial.result.productionMetrics.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] shrink-0 mt-2"
                          aria-hidden="true"
                        />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 10. Reflection */}
              <div id="cs-reflection" className="space-y-4 pt-10 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--accent)]">10 · REFLECTION</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Reflection
                </h2>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  <strong className="font-medium text-[var(--text-primary)]">
                    What I would do differently:{' '}
                  </strong>
                  {editorial.reflection.differently}
                </p>
                <p className="text-base text-[var(--text-primary)] leading-relaxed">
                  <strong className="font-medium">What I learned: </strong>
                  {editorial.reflection.learned}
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
// 5. PLAYABLE CLASSIC 2D BOUNCE GAME (NOKIA-INSPIRED, THEME-ADAPTIVE)
// ============================================================================

const BOUNCE_CANVAS_W = 800;
const BOUNCE_CANVAS_H = 300;
const BALL_RADIUS = 12;

const BOUNCE_LEVELS = [
  {
    name: 'First Hoops',
    worldWidth: 1680,
    spawn: { x: 64, y: 224 },
    platforms: [
      { x: 0, y: 260, w: 460, h: 40 },
      { x: 520, y: 230, w: 220, h: 70 },
      { x: 800, y: 260, w: 320, h: 40 },
      { x: 920, y: 175, w: 120, h: 20 },
      { x: 1180, y: 215, w: 190, h: 85 },
      { x: 1420, y: 260, w: 260, h: 40 },
      // Left & right boundary walls
      { x: -24, y: 0, w: 24, h: 300 },
      { x: 1680, y: 0, w: 24, h: 300 },
    ],
    pads: [
      { x: 840, y: 248, w: 56, h: 12 },
    ],
    rings: [
      { x: 240, y: 210 },
      { x: 490, y: 165 },
      { x: 630, y: 175 },
      { x: 980, y: 120 },
      { x: 1275, y: 155 },
    ],
    checkpoints: [
      { x: 820, y: 230 },
    ],
    spikes: [
      { x: 350, y: 244, w: 36, h: 16 },
      { x: 1050, y: 244, w: 36, h: 16 },
    ],
    movers: [],
    portal: { x: 1590, y: 208, w: 34, h: 52 },
  },
  {
    name: 'Spring Pads',
    worldWidth: 1820,
    spawn: { x: 64, y: 224 },
    platforms: [
      { x: 0, y: 260, w: 300, h: 40 },
      { x: 360, y: 220, w: 170, h: 80 },
      { x: 590, y: 155, w: 170, h: 22 },
      { x: 820, y: 260, w: 270, h: 40 },
      { x: 1150, y: 195, w: 150, h: 105 },
      { x: 1360, y: 130, w: 160, h: 22 },
      { x: 1570, y: 200, w: 250, h: 100 },
      { x: -24, y: 0, w: 24, h: 300 },
      { x: 1820, y: 0, w: 24, h: 300 },
    ],
    pads: [
      { x: 220, y: 248, w: 56, h: 12 },
      { x: 455, y: 208, w: 56, h: 12 },
      { x: 1015, y: 248, w: 56, h: 12 },
      { x: 1225, y: 183, w: 56, h: 12 },
    ],
    rings: [
      { x: 250, y: 155 },
      { x: 675, y: 105 },
      { x: 920, y: 210 },
      { x: 1225, y: 125 },
      { x: 1440, y: 80 },
      { x: 1630, y: 145 },
    ],
    checkpoints: [
      { x: 865, y: 230 },
      { x: 1185, y: 165 },
    ],
    spikes: [
      { x: 390, y: 204, w: 36, h: 16 },
      { x: 940, y: 244, w: 42, h: 16 },
      { x: 1600, y: 184, w: 36, h: 16 },
    ],
    movers: [],
    portal: { x: 1735, y: 148, w: 34, h: 52 },
  },
  {
    name: 'Moving Hazards',
    worldWidth: 1920,
    spawn: { x: 64, y: 224 },
    platforms: [
      { x: 0, y: 260, w: 330, h: 40 },
      { x: 390, y: 215, w: 220, h: 85 },
      { x: 670, y: 260, w: 320, h: 40 },
      { x: 760, y: 155, w: 140, h: 20 },
      { x: 1050, y: 210, w: 240, h: 90 },
      { x: 1350, y: 260, w: 230, h: 40 },
      { x: 1630, y: 185, w: 290, h: 115 },
      { x: -24, y: 0, w: 24, h: 300 },
      { x: 1920, y: 0, w: 24, h: 300 },
    ],
    pads: [
      { x: 255, y: 248, w: 56, h: 12 },
      { x: 690, y: 248, w: 56, h: 12 },
      { x: 1505, y: 248, w: 56, h: 12 },
    ],
    rings: [
      { x: 280, y: 160 },
      { x: 500, y: 160 },
      { x: 830, y: 105 },
      { x: 940, y: 210 },
      { x: 1170, y: 155 },
      { x: 1455, y: 195 },
      { x: 1720, y: 130 },
    ],
    checkpoints: [
      { x: 700, y: 230 },
      { x: 1385, y: 230 },
    ],
    spikes: [
      { x: 430, y: 199, w: 36, h: 16 },
      { x: 850, y: 244, w: 36, h: 16 },
      { x: 1680, y: 169, w: 36, h: 16 },
    ],
    movers: [
      { x: 545, y: 110, w: 22, h: 22, axis: 'y', min: 85, max: 185, speed: 95 },
      { x: 1110, y: 178, w: 24, h: 24, axis: 'x', min: 1070, max: 1255, speed: 120 },
      { x: 1435, y: 120, w: 22, h: 22, axis: 'y', min: 90, max: 225, speed: 110 },
    ],
    portal: { x: 1835, y: 133, w: 34, h: 52 },
  },
];

const BounceGame = memo(function BounceGame({ theme = 'dark' }) {
  const canvasRef = useRef(null);
  const keysRef = useRef({ left: false, right: false, jump: false });
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);

  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'paused' | 'gameover' | 'won'
  const [hud, setHud] = useState({
    levelIdx: 0,
    levelName: BOUNCE_LEVELS[0].name,
    ringsCollected: 0,
    totalRings: BOUNCE_LEVELS[0].rings.length,
    lives: 3,
    score: 0,
  });

  const stateRef = useRef(null);

  const buildLevelState = useCallback((levelIdx, lives = 3, score = 0) => {
    const def = BOUNCE_LEVELS[levelIdx];
    const nextState = {
      levelIdx,
      ball: {
        x: def.spawn.x,
        y: def.spawn.y,
        vx: 0,
        vy: 0,
        onGround: false,
        coyote: 0,
        squash: 0,
      },
      spawn: { x: def.spawn.x, y: def.spawn.y },
      cameraX: 0,
      rings: def.rings.map((r) => ({ ...r, collected: false })),
      checkpoints: def.checkpoints.map((c) => ({ ...c, active: false })),
      movers: def.movers.map((m) => ({ ...m, dir: 1 })),
      lives,
      score,
      hurtFlash: 0,
      time: 0,
    };
    stateRef.current = nextState;
    setHud({
      levelIdx,
      levelName: def.name,
      ringsCollected: 0,
      totalRings: def.rings.length,
      lives,
      score,
    });
  }, []);

  const getPalette = useCallback(
    (isDark) =>
      isDark
        ? {
            skyTop: '#0E1015',
            skyBottom: '#151922',
            gridLine: 'rgba(148, 163, 184, 0.06)',
            brickFill: '#2B313E',
            brickMortar: '#161A22',
            brickTop: '#475569',
            padFill: '#2563EB',
            padTop: '#60A5FA',
            ringOuter: '#FACC15',
            ringInner: '#FEF08A',
            checkpointIdle: '#64748B',
            checkpointActive: '#34D399',
            spikeFill: '#F87171',
            spikeStroke: '#991B1B',
            moverFill: '#EF4444',
            moverStroke: '#FCA5A5',
            portalLocked: '#334155',
            portalOpen: '#10B981',
            portalGlow: 'rgba(16, 185, 129, 0.25)',
            ballMain: '#DC2626',
            ballEdge: '#7F1D1D',
            ballHighlight: '#FCA5A5',
          }
        : {
            skyTop: '#F7F7F3',
            skyBottom: '#ECECE5',
            gridLine: 'rgba(22, 22, 20, 0.05)',
            brickFill: '#9A4B3C',
            brickMortar: '#E7E5E0',
            brickTop: '#7C382B',
            padFill: '#1849A9',
            padTop: '#60A5FA',
            ringOuter: '#D97706',
            ringInner: '#FDE68A',
            checkpointIdle: '#94A3B8',
            checkpointActive: '#059669',
            spikeFill: '#B91C1C',
            spikeStroke: '#7F1D1D',
            moverFill: '#B91C1C',
            moverStroke: '#1E293B',
            portalLocked: '#CBD5E1',
            portalOpen: '#059669',
            portalGlow: 'rgba(5, 150, 105, 0.22)',
            ballMain: '#DC2626',
            ballEdge: '#7F1D1D',
            ballHighlight: '#FECACA',
          },
    []
  );

  const drawGame = useCallback(() => {
    const canvas = canvasRef.current;
    const st = stateRef.current;
    if (!canvas || !st) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = BOUNCE_CANVAS_W * dpr;
    const targetH = BOUNCE_CANVAS_H * dpr;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const def = BOUNCE_LEVELS[st.levelIdx];
    const pal = getPalette(theme === 'dark');

    // Background sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, BOUNCE_CANVAS_H);
    sky.addColorStop(0, pal.skyTop);
    sky.addColorStop(1, pal.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, BOUNCE_CANVAS_W, BOUNCE_CANVAS_H);

    // Subtle parallax architectural grid
    ctx.strokeStyle = pal.gridLine;
    ctx.lineWidth = 1;
    const gridOffset = -(st.cameraX * 0.35) % 40;
    for (let gx = gridOffset; gx < BOUNCE_CANVAS_W; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, BOUNCE_CANVAS_H);
      ctx.stroke();
    }
    for (let gy = 40; gy < BOUNCE_CANVAS_H; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(BOUNCE_CANVAS_W, gy);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(-Math.round(st.cameraX), 0);

    // Draw brick platforms
    def.platforms.forEach((p) => {
      if (p.x + p.w < st.cameraX - 40 || p.x > st.cameraX + BOUNCE_CANVAS_W + 40) return;
      ctx.fillStyle = pal.brickFill;
      ctx.fillRect(p.x, p.y, p.w, p.h);

      // Brick mortar lines
      ctx.strokeStyle = pal.brickMortar;
      ctx.lineWidth = 1;
      const brickH = 14;
      const brickW = 28;
      for (let row = 0; row * brickH < p.h; row++) {
        const ry = p.y + row * brickH;
        ctx.beginPath();
        ctx.moveTo(p.x, ry);
        ctx.lineTo(p.x + p.w, ry);
        ctx.stroke();
        const offset = row % 2 === 0 ? 0 : brickW / 2;
        for (let bx = p.x + offset; bx < p.x + p.w; bx += brickW) {
          ctx.beginPath();
          ctx.moveTo(bx, ry);
          ctx.lineTo(bx, Math.min(ry + brickH, p.y + p.h));
          ctx.stroke();
        }
      }

      // Crisp top lip
      ctx.fillStyle = pal.brickTop;
      ctx.fillRect(p.x, p.y, p.w, 3);
    });

    // Draw blue trampoline bounce pads
    def.pads.forEach((pad) => {
      ctx.fillStyle = pal.padFill;
      ctx.fillRect(pad.x, pad.y, pad.w, pad.h);
      ctx.fillStyle = pal.padTop;
      ctx.fillRect(pad.x + 2, pad.y, pad.w - 4, 4);
    });

    // Draw checkpoints (diamonds)
    st.checkpoints.forEach((cp) => {
      ctx.save();
      ctx.translate(cp.x, cp.y);
      ctx.fillStyle = cp.active ? pal.checkpointActive : pal.checkpointIdle;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(9, 0);
      ctx.lineTo(0, 12);
      ctx.lineTo(-9, 0);
      ctx.closePath();
      ctx.fill();
      if (cp.active) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    });

    // Draw golden rings / hoops
    st.rings.forEach((ring) => {
      if (ring.collected) return;
      const bob = Math.sin(st.time * 4 + ring.x * 0.02) * 3;
      ctx.save();
      ctx.translate(ring.x, ring.y + bob);
      ctx.strokeStyle = pal.ringOuter;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = pal.ringInner;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 13, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Draw stationary spikes
    def.spikes.forEach((sp) => {
      const teeth = Math.max(2, Math.floor(sp.w / 12));
      const tw = sp.w / teeth;
      ctx.fillStyle = pal.spikeFill;
      ctx.strokeStyle = pal.spikeStroke;
      ctx.lineWidth = 1;
      for (let i = 0; i < teeth; i++) {
        const sx = sp.x + i * tw;
        ctx.beginPath();
        ctx.moveTo(sx, sp.y + sp.h);
        ctx.lineTo(sx + tw / 2, sp.y);
        ctx.lineTo(sx + tw, sp.y + sp.h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    });

    // Draw patrolling hazards
    st.movers.forEach((m) => {
      ctx.save();
      ctx.translate(m.x + m.w / 2, m.y + m.h / 2);
      ctx.fillStyle = pal.moverFill;
      ctx.strokeStyle = pal.moverStroke;
      ctx.lineWidth = 1.5;
      ctx.fillRect(-m.w / 2, -m.h / 2, m.w, m.h);
      ctx.strokeRect(-m.w / 2, -m.h / 2, m.w, m.h);
      // Inner X hazard mark
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.lineTo(5, 5);
      ctx.moveTo(5, -5);
      ctx.lineTo(-5, 5);
      ctx.stroke();
      ctx.restore();
    });

    // Draw Exit Portal
    const allCollected = st.rings.every((r) => r.collected);
    const pt = def.portal;
    if (allCollected) {
      ctx.fillStyle = pal.portalGlow;
      ctx.fillRect(pt.x - 6, pt.y - 6, pt.w + 12, pt.h + 6);
    }
    ctx.fillStyle = allCollected ? pal.portalOpen : pal.portalLocked;
    ctx.fillRect(pt.x, pt.y, pt.w, pt.h);
    ctx.strokeStyle = allCollected ? '#FFFFFF' : pal.brickTop;
    ctx.lineWidth = 2;
    ctx.strokeRect(pt.x + 1, pt.y + 1, pt.w - 2, pt.h - 2);
    // Portal arch detail
    ctx.fillStyle = allCollected ? '#ECFDF5' : pal.skyBottom;
    ctx.fillRect(pt.x + 8, pt.y + 10, pt.w - 16, pt.h - 14);

    // Draw iconic crimson Bounce ball
    const b = st.ball;
    const scaleX = 1 + b.squash * 0.18;
    const scaleY = 1 - b.squash * 0.18;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(scaleX, scaleY);
    ctx.beginPath();
    ctx.arc(0, 0, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = pal.ballMain;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = pal.ballEdge;
    ctx.stroke();
    // Specular highlight
    ctx.beginPath();
    ctx.arc(-4, -4, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = pal.ballHighlight;
    ctx.fill();
    ctx.restore();

    ctx.restore();

    // Subtle hurt flash overlay
    if (st.hurtFlash > 0) {
      ctx.fillStyle = `rgba(220, 38, 38, ${Math.min(0.32, st.hurtFlash * 0.6)})`;
      ctx.fillRect(0, 0, BOUNCE_CANVAS_W, BOUNCE_CANVAS_H);
    }

    ctx.restore();
  }, [theme, getPalette]);

  // Initialize level 1 on mount
  useEffect(() => {
    buildLevelState(0, 3, 0);
  }, [buildLevelState]);

  // Redraw when theme or status changes
  useEffect(() => {
    drawGame();
  }, [drawGame, theme, status, hud]);

  const handleStartOrResume = useCallback(() => {
    if (status === 'idle' || status === 'paused') {
      setStatus('playing');
    } else {
      buildLevelState(0, 3, 0);
      setStatus('playing');
    }
  }, [status, buildLevelState]);

  const handleRestartLevel = useCallback(() => {
    const current = stateRef.current;
    const idx = current ? current.levelIdx : 0;
    const lives = status === 'gameover' ? 3 : current ? current.lives : 3;
    const score = status === 'gameover' ? 0 : current ? current.score : 0;
    buildLevelState(idx, lives, score);
    setStatus('playing');
  }, [status, buildLevelState]);

  const handleRestartFullGame = useCallback(() => {
    buildLevelState(0, 3, 0);
    setStatus('playing');
  }, [buildLevelState]);

  const handleTogglePause = useCallback(() => {
    setStatus((prev) => (prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev));
  }, []);

  // Keyboard controls (only hijack arrows/space when actively playing)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (status !== 'playing' && status !== 'paused') return;

      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        handleTogglePause();
        return;
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleRestartLevel();
        return;
      }
      if (status !== 'playing') return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keysRef.current.right = true;
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        e.preventDefault();
        keysRef.current.jump = true;
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        keysRef.current.jump = false;
      }
    };

    const onBlur = () => {
      keysRef.current = { left: false, right: false, jump: false };
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [status, handleTogglePause, handleRestartLevel]);

  // Main requestAnimationFrame physics loop
  useEffect(() => {
    if (status !== 'playing') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    lastTimeRef.current = performance.now();

    const step = (now) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const st = stateRef.current;
      if (!st) return;
      const def = BOUNCE_LEVELS[st.levelIdx];
      const b = st.ball;
      const keys = keysRef.current;

      st.time += dt;
      if (st.hurtFlash > 0) st.hurtFlash = Math.max(0, st.hurtFlash - dt);
      if (b.squash > 0) b.squash = Math.max(0, b.squash - dt * 5);

      // Horizontal acceleration & friction
      const accel = 1550;
      const maxVx = 255;
      if (keys.left && !keys.right) {
        b.vx = Math.max(-maxVx, b.vx - accel * dt);
      } else if (keys.right && !keys.left) {
        b.vx = Math.min(maxVx, b.vx + accel * dt);
      } else {
        const drag = b.onGround ? 1200 : 380;
        if (Math.abs(b.vx) <= drag * dt) b.vx = 0;
        else b.vx -= Math.sign(b.vx) * drag * dt;
      }

      // Gravity
      b.vy += 1260 * dt;
      if (b.vy > 720) b.vy = 720;

      // Coyote time for responsive jumps
      if (b.onGround) b.coyote = 0.1;
      else b.coyote = Math.max(0, b.coyote - dt);

      if (keys.jump && b.coyote > 0) {
        b.vy = -465;
        b.onGround = false;
        b.coyote = 0;
        b.squash = 0.6;
      }

      // Integrate position
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.onGround = false;

      // Resolve circle vs platform AABB collisions
      for (const p of def.platforms) {
        const closestX = Math.max(p.x, Math.min(b.x, p.x + p.w));
        const closestY = Math.max(p.y, Math.min(b.y, p.y + p.h));
        const dx = b.x - closestX;
        const dy = b.y - closestY;
        const distSq = dx * dx + dy * dy;
        if (distSq < BALL_RADIUS * BALL_RADIUS) {
          const dist = Math.sqrt(distSq) || 0.0001;
          const overlap = BALL_RADIUS - dist;
          const nx = dx / dist;
          const ny = dy / dist;
          b.x += nx * overlap;
          b.y += ny * overlap;

          if (ny < -0.5) {
            if (b.vy > 140 && !keys.jump) {
              b.vy = -b.vy * 0.22;
              b.squash = 0.5;
            } else {
              b.vy = 0;
            }
            b.onGround = true;
          } else if (ny > 0.5 && b.vy < 0) {
            b.vy = 0;
          } else if (Math.abs(nx) > 0.5) {
            b.vx = 0;
          }
        }
      }

      // Blue trampoline bounce pads
      for (const pad of def.pads) {
        if (
          b.x + BALL_RADIUS > pad.x &&
          b.x - BALL_RADIUS < pad.x + pad.w &&
          b.y + BALL_RADIUS >= pad.y &&
          b.y - BALL_RADIUS <= pad.y + pad.h &&
          b.vy >= 0
        ) {
          b.y = pad.y - BALL_RADIUS;
          b.vy = -660;
          b.onGround = false;
          b.squash = 0.9;
        }
      }

      // Update patrolling hazards
      for (const m of st.movers) {
        if (m.axis === 'x') {
          m.x += m.speed * m.dir * dt;
          if (m.x <= m.min) {
            m.x = m.min;
            m.dir = 1;
          } else if (m.x >= m.max) {
            m.x = m.max;
            m.dir = -1;
          }
        } else {
          m.y += m.speed * m.dir * dt;
          if (m.y <= m.min) {
            m.y = m.min;
            m.dir = 1;
          } else if (m.y >= m.max) {
            m.y = m.max;
            m.dir = -1;
          }
        }
      }

      // Collect golden rings
      let hudDirty = false;
      for (const ring of st.rings) {
        if (ring.collected) continue;
        const dx = b.x - ring.x;
        const dy = b.y - ring.y;
        if (dx * dx + dy * dy < (BALL_RADIUS + 14) * (BALL_RADIUS + 14)) {
          ring.collected = true;
          st.score += 100;
          hudDirty = true;
        }
      }

      // Activate checkpoints
      for (const cp of st.checkpoints) {
        if (cp.active) continue;
        const dx = b.x - cp.x;
        const dy = b.y - cp.y;
        if (dx * dx + dy * dy < (BALL_RADIUS + 14) * (BALL_RADIUS + 14)) {
          cp.active = true;
          st.spawn = { x: cp.x, y: cp.y - 6 };
        }
      }

      // Check hazard collisions (spikes, movers, pitfall)
      let hitHazard = b.y - BALL_RADIUS > BOUNCE_CANVAS_H + 30;
      if (!hitHazard) {
        for (const sp of def.spikes) {
          if (
            b.x + BALL_RADIUS - 3 > sp.x &&
            b.x - BALL_RADIUS + 3 < sp.x + sp.w &&
            b.y + BALL_RADIUS - 2 > sp.y + 3 &&
            b.y - BALL_RADIUS < sp.y + sp.h
          ) {
            hitHazard = true;
            break;
          }
        }
      }
      if (!hitHazard) {
        for (const m of st.movers) {
          if (
            b.x + BALL_RADIUS - 2 > m.x &&
            b.x - BALL_RADIUS + 2 < m.x + m.w &&
            b.y + BALL_RADIUS - 2 > m.y &&
            b.y - BALL_RADIUS + 2 < m.y + m.h
          ) {
            hitHazard = true;
            break;
          }
        }
      }

      if (hitHazard) {
        st.lives -= 1;
        st.hurtFlash = 0.5;
        hudDirty = true;
        if (st.lives <= 0) {
          setHud({
            levelIdx: st.levelIdx,
            levelName: def.name,
            ringsCollected: st.rings.filter((r) => r.collected).length,
            totalRings: st.rings.length,
            lives: 0,
            score: st.score,
          });
          drawGame();
          setStatus('gameover');
          return;
        }
        b.x = st.spawn.x;
        b.y = st.spawn.y;
        b.vx = 0;
        b.vy = 0;
      }

      // Check Exit Portal (unlocked only when all rings collected)
      const ringsCollected = st.rings.filter((r) => r.collected).length;
      if (ringsCollected === st.rings.length) {
        const pt = def.portal;
        if (
          b.x + BALL_RADIUS > pt.x &&
          b.x - BALL_RADIUS < pt.x + pt.w &&
          b.y + BALL_RADIUS > pt.y &&
          b.y - BALL_RADIUS < pt.y + pt.h
        ) {
          const nextScore = st.score + 250;
          if (st.levelIdx + 1 < BOUNCE_LEVELS.length) {
            buildLevelState(st.levelIdx + 1, st.lives, nextScore);
            drawGame();
            rafRef.current = requestAnimationFrame(step);
            return;
          } else {
            st.score = nextScore;
            setHud({
              levelIdx: st.levelIdx,
              levelName: def.name,
              ringsCollected,
              totalRings: st.rings.length,
              lives: st.lives,
              score: nextScore,
            });
            drawGame();
            setStatus('won');
            return;
          }
        }
      }

      // Smooth horizontal camera tracking
      const targetCam = Math.max(
        0,
        Math.min(def.worldWidth - BOUNCE_CANVAS_W, b.x - BOUNCE_CANVAS_W * 0.38)
      );
      st.cameraX += (targetCam - st.cameraX) * Math.min(1, dt * 8);

      if (hudDirty) {
        setHud({
          levelIdx: st.levelIdx,
          levelName: def.name,
          ringsCollected,
          totalRings: st.rings.length,
          lives: st.lives,
          score: st.score,
        });
      }

      drawGame();
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [status, drawGame, buildLevelState]);

  const bindTouchKey = (key) => ({
    onPointerDown: (e) => {
      e.preventDefault();
      keysRef.current[key] = true;
    },
    onPointerUp: (e) => {
      e.preventDefault();
      keysRef.current[key] = false;
    },
    onPointerLeave: () => {
      keysRef.current[key] = false;
    },
    onPointerCancel: () => {
      keysRef.current[key] = false;
    },
  });

  return (
    <div className="mt-12 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-4 sm:p-5">
      {/* Minimalist Editorial HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
          <span className="font-semibold text-[var(--accent)]">
            BOUNCE · 0{hud.levelIdx + 1}/0{BOUNCE_LEVELS.length}
          </span>
          <span className="text-[var(--text-secondary)] hidden sm:inline">
            {hud.levelName}
          </span>
          <span className="text-[var(--text-secondary)]">
            RINGS:{' '}
            <strong className="text-[var(--text-primary)]">
              {hud.ringsCollected}/{hud.totalRings}
            </strong>
          </span>
          <span className="text-[var(--text-secondary)]">
            LIVES: <strong className="text-[var(--text-primary)]">{hud.lives}</strong>
          </span>
          <span className="text-[var(--text-secondary)]">
            SCORE: <strong className="text-[var(--text-primary)]">{hud.score}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePause}
            disabled={status !== 'playing' && status !== 'paused'}
            aria-label={status === 'paused' ? 'Resume Bounce game' : 'Pause Bounce game'}
            className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] font-mono text-xs font-medium hover:border-[var(--border-strong)] disabled:opacity-40 transition-colors"
          >
            {status === 'paused' ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span className="hidden sm:inline">Resume</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleRestartLevel}
            aria-label="Restart current Bounce level"
            className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] font-mono text-xs font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Restart</span>
          </button>
        </div>
      </div>

      {/* Responsive Canvas Stage */}
      <div className="relative w-full overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <canvas
          ref={canvasRef}
          width={BOUNCE_CANVAS_W}
          height={BOUNCE_CANVAS_H}
          aria-label="Classic 2D Bounce platformer game canvas"
          className="block w-full h-auto aspect-[800/300] select-none touch-none"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 p-4 text-center text-[#FFFFFF]">
            <p className="font-display text-lg sm:text-xl font-semibold tracking-tight">
              {status === 'won'
                ? 'All Levels Cleared!'
                : status === 'gameover'
                ? 'Game Over'
                : status === 'paused'
                ? 'Game Paused'
                : 'Classic Bounce'}
            </p>
            <p className="font-mono text-xs text-white/80 max-w-sm">
              {status === 'won'
                ? `Final Score: ${hud.score} · All golden rings collected.`
                : status === 'gameover'
                ? `Score: ${hud.score} · Collect all golden rings to unlock the exit portal.`
                : 'Collect every golden ring to unlock the exit portal. Use Arrow keys / WASD + Space.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleStartOrResume}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[8px] bg-[#DC2626] text-[#FFFFFF] font-mono text-xs font-semibold hover:bg-[#B91C1C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                {status === 'paused'
                  ? 'Resume'
                  : status === 'won'
                  ? 'Play Again'
                  : status === 'gameover'
                  ? 'Restart Game'
                  : 'Play Bounce'}
              </button>
              {status === 'gameover' && (
                <button
                  type="button"
                  onClick={handleRestartLevel}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[8px] border border-white/30 bg-white/10 text-[#FFFFFF] font-mono text-xs font-semibold hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Retry Level
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tactile Controls Bar (Mobile & Touch Multi-Touch Ready + Desktop Hint) */}
      <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center justify-between w-full sm:w-auto gap-3 select-none touch-none">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Roll Left"
              {...bindTouchKey('left')}
              className="w-[52px] h-[52px] rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] flex items-center justify-center active:scale-95 active:bg-[var(--accent)] active:text-[#FFFFFF] transition-colors select-none touch-none"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Roll Right"
              {...bindTouchKey('right')}
              className="w-[52px] h-[52px] rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] flex items-center justify-center active:scale-95 active:bg-[var(--accent)] active:text-[#FFFFFF] transition-colors select-none touch-none"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            aria-label="Jump and Bounce"
            {...bindTouchKey('jump')}
            className="min-w-[116px] h-[52px] px-4 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-mono text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 active:bg-[var(--accent)] active:text-[#FFFFFF] transition-colors select-none touch-none"
          >
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
            BOUNCE
          </button>
        </div>

        <p className="font-mono text-[11px] text-[var(--text-muted)] text-center sm:text-right">
          Keys: A/D or ←/→ to roll · W/↑/Space to bounce · R to restart
        </p>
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
          --diag-surface: #FFFFFF;
          --diag-node-bg: #F3F4F6;
          --diag-node-border: #64748B;
          --diag-node-text: #0F172A;
          --diag-red-bg: #FEF2F2;
          --diag-red-text: #991B1B;
          --diag-red-border: #B91C1C;
          --diag-green-bg: #ECFDF5;
          --diag-green-text: #065F46;
          --diag-green-border: #047857;
          --diag-green-solid: #047857;
          --diag-green-solid-fg: #FFFFFF;
          --diag-blue-bg: #EFF6FF;
          --diag-blue-text: #1E40AF;
          --diag-blue-border: #1D4ED8;
          --diag-amber-bg: #FEF3C7;
          --diag-amber-text: #78350F;
          --diag-amber-border: #B45309;
          --diag-connector: #52524E;
          --diag-border-strong: #767670;
          --diag-partial-bg: #FACC15;
          --diag-partial-fg: #1C1917;
          --diag-partial-border: #92400E;
          --diag-full-bg: #1E3A8A;
          --diag-full-fg: #FFFFFF;
          --diag-miss-bg: #B91C1C;
          --diag-miss-fg: #FFFFFF;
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
          --diag-surface: #16181D;
          --diag-node-bg: #1E222B;
          --diag-node-border: #475569;
          --diag-node-text: #F1F5F9;
          --diag-red-bg: #3B1219;
          --diag-red-text: #FECACA;
          --diag-red-border: #F87171;
          --diag-green-bg: #072B21;
          --diag-green-text: #A7F3D0;
          --diag-green-border: #34D399;
          --diag-green-solid: #34D399;
          --diag-green-solid-fg: #042117;
          --diag-blue-bg: #0F2447;
          --diag-blue-text: #BFDBFE;
          --diag-blue-border: #60A5FA;
          --diag-amber-bg: #362006;
          --diag-amber-text: #FDE68A;
          --diag-amber-border: #FBBF24;
          --diag-connector: #A8ACA4;
          --diag-border-strong: #6E726B;
          --diag-partial-bg: #FACC15;
          --diag-partial-fg: #1C1917;
          --diag-partial-border: #FDE68A;
          --diag-full-bg: #60A5FA;
          --diag-full-fg: #0B1220;
          --diag-miss-bg: #F87171;
          --diag-miss-fg: #1C0A0C;
        }
        @media (forced-colors: active) {
          .diag-frame,
          .diag-card,
          .diag-pill {
            border-color: CanvasText !important;
            forced-color-adjust: auto;
          }
          .diag-connector {
            border-color: CanvasText !important;
            background-color: CanvasText !important;
          }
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
          --diag-surface: #16181D;
          --diag-node-bg: #1E222B;
          --diag-node-border: #475569;
          --diag-node-text: #F1F5F9;
          --diag-danger-bg: #2D1215;
          --diag-danger-border: #F87171;
          --diag-danger-text: #FCA5A5;
          --diag-danger-pill-bg: #DC2626;
          --diag-danger-pill-text: #FFFFFF;
          --diag-info-bg: #132038;
          --diag-info-border: #60A5FA;
          --diag-info-text: #BFDBFE;
          --diag-info-subtext: #93C5FD;
          --diag-exec-bg: #162032;
          --diag-exec-border: #38BDF8;
          --diag-exec-title: #BAE6FD;
          --diag-exec-sub: #E2E8F0;
          --diag-exec-note: #86EFAC;
          --diag-success-bg: #0B2920;
          --diag-success-border: #34D399;
          --diag-success-text: #A7F3D0;
          --diag-success-subtext: #6EE7B7;
          --diag-green-solid: #10B981;
          --diag-green-solid-fg: #0B1120;
          --diag-check-bg: #60A5FA;
          --diag-check-fg: #0B1120;
          --diag-cross-bg: #F87171;
          --diag-cross-fg: #111214;
          --diag-warn-bg: #FACC15;
          --diag-warn-fg: #1C1917;
          --diag-icon-pill-bg: #1E2A4A;
          --diag-icon-pill-fg: #BFDBFE;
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
              <div className="inline-flex items-center justify-center max-w-full px-3.5 py-1.5 sm:px-3 sm:py-1 rounded-2xl sm:rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-secondary)] text-center leading-snug">
                <span>
                  <MapPin className="inline-block w-3.5 h-3.5 text-[var(--accent)] mr-1.5 -mt-0.5 shrink-0" aria-hidden="true" />
                  Aditya Mulawekar · UI/UX Designer &amp; AI-Native Design Engineer · {CONTACT.locationShort}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.125rem,6.5vw,4.25rem)] [text-wrap:balance] font-semibold tracking-[-0.04em] leading-[1.06] text-[var(--text-primary)] mt-5 max-w-4xl mx-auto">
                I design B2B SaaS products—and build them in code.
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mt-4 max-w-2xl mx-auto">
                UI/UX Designer and AI-assisted front-end developer turning complex enterprise
                workflows into accessible Figma systems and live React + Tailwind interfaces.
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
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={CONTACT.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] underline underline-offset-4"
                >
                  Full Behance profile
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] underline underline-offset-4"
                >
                  GitHub profile
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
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
                        className="inline-flex items-center gap-1.5 min-h-[44px] rounded-[6px] text-[#FFFFFF] underline underline-offset-4 hover:text-white/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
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
                        <p className="text-xs sm:text-sm text-white/75 mt-2">
                          {study.role}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                        {study.summary}
                      </p>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-white/15">
                        {study.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-mono text-lg sm:text-2xl font-semibold">
                              {m.value}
                            </div>
                            <div className="text-xs text-white/90 mt-1">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => handleOpenCaseStudy(study)}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[8px] bg-[#FFFFFF] text-[#161614] text-sm font-semibold hover:bg-[#F2F2EE] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                        >
                          Read Case Study
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        {study.liveDemoUrl ? (
                          <>
                            <a
                              href={study.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Open XmlShift live frontend demo (opens in a new tab)"
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-[8px] border border-white/40 bg-white/15 text-[#FFFFFF] text-sm font-medium hover:bg-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                            >
                              <span>Open Live Demo</span>
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                            {study.behanceUrl && (
                              <a
                                href={study.behanceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1 min-h-[44px] px-2 rounded-[6px] text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                              >
                                View on Behance
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </>
                        ) : (
                          study.behanceUrl && (
                            <a
                              href={study.behanceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-[8px] border border-white/30 text-[#FFFFFF] text-sm font-medium hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                            >
                              View on Behance
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )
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
                  I am a Computer Engineering graduate and UI/UX Designer in Pune who takes
                  products from Figma straight to working front-end code. By pairing structured
                  design systems with AI-assisted development workflows, I build my own designs
                  into responsive, production-ready React and Tailwind interfaces.
                </p>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  My work focuses on complex B2B SaaS workflows, clear information architecture,
                  and WCAG 2.2 AA accessibility—eliminating design-to-code friction while keeping
                  visual precision, contrast, and interactive states intact in the browser.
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
                    <dt className="text-[var(--text-muted)]">Role Focus</dt>
                    <dd className="font-medium text-[var(--text-primary)]">UI/UX Design &amp; Front-End</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">Workflow</dt>
                    <dd className="font-mono font-medium text-[var(--text-primary)]">Figma + AI-to-React</dd>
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

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 sm:gap-3">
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

            {/* Part C: Work Experience */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-16 border-t border-[var(--border-hairline)]">
              <div className="lg:col-span-4 space-y-2.5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Work experience
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-sm">
                  Hands-on B2B SaaS product design, WCAG 2.1 AA audits, and AI-assisted design-to-code execution.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {WORK_EXPERIENCE.map((item) => {
                    const isExpanded = expandedRoleId === item.id;
                    return (
                      <div key={item.id} className="py-6 sm:py-7">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedRoleId(isExpanded ? null : item.id)
                          }
                          aria-expanded={isExpanded}
                          className="w-full text-left flex items-start justify-between gap-4 group"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <h4 className="font-display text-xl sm:text-[22px] font-semibold text-[var(--text-primary)]">
                                {item.role}
                              </h4>
                              <span className="text-sm font-medium text-[var(--accent)]">
                                {item.company}
                              </span>
                            </div>
                            <p className="font-mono text-xs text-[var(--text-muted)]">
                              {item.period} · {item.location}
                            </p>
                          </div>
                          <span className="min-w-[36px] min-h-[36px] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-secondary)] shrink-0 group-hover:bg-[var(--bg-subtle)] transition-colors">
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-4 h-4" aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="mt-4 space-y-3">
                            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                              {item.summary}
                            </p>
                            <ul className="space-y-2.5 pt-1">
                              {item.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-3 text-sm text-[var(--text-primary)] leading-relaxed"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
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
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] rounded-[4px] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] rounded-[4px] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                Behance
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                className="inline-flex items-center min-h-[44px] rounded-[4px] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                GitHub
              </a>
              <a
                href={CONTACT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] rounded-[4px] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                Resume
              </a>
            </div>
            <div className="font-mono">© {new Date().getFullYear()} {CONTACT.shortName}</div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#2B2E35]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#B3B7B0]">
            <p className="font-mono leading-relaxed">
              Designed &amp; coded by Aditya in React &amp; Tailwind · Custom Light/Dark WCAG tokens &amp; HTML5 Canvas Bounce game
            </p>
            <a
              href={CONTACT.portfolioRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View portfolio source code on GitHub (opens in a new tab)"
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 shrink-0 rounded-[4px] font-mono text-[#ECEEE9] hover:text-[#FFFFFF] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <span>View Source</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Playable Classic 2D Bounce Game */}
          <BounceGame theme={theme} />
        </div>
      </footer>
        </>
      )}
    </div>
  );
}