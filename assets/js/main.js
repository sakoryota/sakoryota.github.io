import { initScene3D } from './scene3d.js?v=6';

/**
 * Progressive-Disclosure Detail Sheets Data (100% verified against authoritative resume & papers)
 */
const DETAIL_SHEETS = {
  // ---- IMPACT BENTO CARDS ----
  'impact-l4': {
    kicker: 'Program Leadership & Launch',
    title: 'Japan’s First Level 4 Autonomous Bus Route',
    subtitle: 'SoftBank Corp. / BOLDLY Inc. · Tokyo, Japan',
    stats: [
      { val: '1st in Japan', lbl: 'Commercial L4 Bus Route' },
      { val: '6-Person', lbl: 'Cross-Functional Team Led' },
      { val: '4 / 4 Sites', lbl: 'End-to-End API Reuse' },
    ],
    paragraphs: [
      'Led a 6-person cross-functional team to translate Japan’s newly enacted Level 4 autonomous driving regulations into concrete vehicle-connection and routing APIs.',
      'Validated the entire remote-monitoring and dispatch workflow end-to-end in the field, establishing a repeatable blueprint reused across all four Level 4 deployment sites—including bringing autonomous bus service back to my own rural hometown.',
    ],
    tech: ['Golang', 'MQTT', 'Protocol Buffers', 'L4 Compliance', 'Cross-Functional Launch'],
  },
  'impact-scale': {
    kicker: 'Systems Architecture · Fault Isolation',
    title: '4 → 23 Sites Unblocked & 267% Revenue Growth',
    subtitle: 'Backend Re-Architecture · SoftBank / BOLDLY',
    stats: [
      { val: '4 → 23', lbl: 'Deployment Sites Scaled' },
      { val: '+267%', lbl: 'Revenue Growth (2 Yrs)' },
      { val: '$6M → $22M', lbl: 'Company Revenue Trajectory' },
    ],
    paragraphs: [
      'Diagnosed a critical architectural bottleneck where a single high-load autonomous vehicle could stall telemetry processing for all other vehicles across the platform.',
      'Directed a fault-isolated backend re-architecture isolating per-vehicle workloads, unblocking commercial expansion from 4 to 23 sites and supporting 267% revenue growth ($6M to $22M) over two years.',
    ],
    tech: ['System Architecture', 'Fault Isolation', 'AWS', 'Distributed Systems', 'High Availability'],
  },
  'impact-serverless': {
    kicker: 'Executive Pitch & Cloud Redesign',
    title: '90% Data Query Reduction for 10,000+ Vehicle Scale',
    subtitle: 'CEO-Approved 1-Year Platform Redesign · SoftBank / BOLDLY',
    stats: [
      { val: '-90%', lbl: 'Data Query Volume' },
      { val: '50 APIs', lbl: 'Rebuilt on Serverless AWS' },
      { val: '10,000+', lbl: 'Target Vehicle Scale' },
    ],
    paragraphs: [
      'Pitched and won CEO approval for a 1-year platform redesign by reframing database inefficiencies into fixed vs. variable scaling costs.',
      'Led the multi-quarter program through launch, rebuilding 50 core APIs on a serverless AWS stack (Lambda, AppSync, DynamoDB, API Gateway) and cutting data query volume by 90%.',
    ],
    tech: ['AWS Lambda', 'AWS AppSync', 'DynamoDB', 'API Gateway', 'GraphQL', 'Executive Alignment'],
  },
  'impact-oem': {
    kicker: 'Partnerships & Standardization',
    title: '75% Faster Multi-OEM Vehicle Integration',
    subtitle: '40+ Vehicle Models · 6 Vendors · 4 Countries',
    stats: [
      { val: '2 mo → 2 wk', lbl: 'Integration Lead Time (-75%)' },
      { val: '40+ Models', lbl: '6 Vendors · 4 Countries' },
      { val: '100%', lbl: 'Nissan 5-Vehicle Pilot Reliability' },
    ],
    paragraphs: [
      'Analyzed API gaps across autonomous vehicle vendors from Japan, China, Estonia, and France (including Expo 2025 buses) and designed one canonical standard data model to onboard 40+ vehicle models onto a single platform.',
      'Negotiated shared communication and data standards directly with Nissan’s engineering team, leading a 5-vehicle pilot that achieved 100% data transmission reliability.',
    ],
    tech: ['Standard Data Model', 'Protocol Buffers', 'WebSocket', 'Kafka', 'OEM Partnerships'],
  },
  'impact-ai': {
    kicker: 'Applied AI & Field Research (現場 Genba)',
    title: '$43K Annual Savings per L4 Vehicle & 1,000+ Operators',
    subtitle: 'User-Centered Product Engineering · SoftBank / BOLDLY',
    stats: [
      { val: '$43K / yr', lbl: 'Cost Saved per L4 Vehicle' },
      { val: '1,000+', lbl: 'Non-Technical Staff Enabled' },
      { val: 'Top 2%', lbl: 'SoftBank AI Competitions (6x)' },
    ],
    paragraphs: [
      'Conducted on-site field research at Level 4 bus operations to uncover manual bottlenecks, then conceptualized and deployed an AI-powered passenger counting system eliminating $43K/year in operating costs per vehicle.',
      'Built a real-time routing dashboard allowing 1,000+ non-technical monitoring staff to set vehicle destinations without complex OEM engineering toolkits.',
    ],
    tech: ['Applied AI', 'Python', 'Field Research (Genba)', 'Operator UX', 'Product Requirements'],
  },
  'impact-mba': {
    kicker: 'UCLA Anderson Full-Time MBA',
    title: 'Full-Ride MBA Scholar — Class of 2028',
    subtitle: 'UCLA Anderson School of Management · Los Angeles, CA',
    stats: [
      { val: '5 Awards', lbl: 'Full Tuition + Living Costs' },
      { val: 'June 2028', lbl: 'Expected Graduation' },
      { val: 'PM/EPM/TPM', lbl: 'Summer 2027 Target' },
    ],
    paragraphs: [
      'Awarded five competitive scholarships from UCLA Anderson, the Japanese government, and foundations covering full tuition and living costs.',
      'Serving as Director of Inclusive Excellence for the Korean Business Student Association (KBSA), and active member of AnderTech and the Japanese American Business Association (JABA).',
    ],
    tech: ['Product Strategy', 'Program Leadership', 'AnderTech', 'KBSA', 'JABA'],
  },

  // ---- ORIGIN STORY & 3 OPERATING VERBS ----
  'story-full': {
    kicker: 'Origin Story',
    title: 'Why I Bridge Deep-Tech Architecture and MBA Leadership',
    subtitle: 'Rural Japan → UTokyo Aerospace → L4 Autonomous Buses → UCLA Anderson',
    paragraphs: [
      'Growing up in a rural town in Japan, I watched elderly neighbors leave their homes as local bus service shrank due to driver shortages. That experience stayed with me through aerospace composite research at the University of Tokyo and software engineering at Hitachi, eventually drawing me to SoftBank’s autonomous-mobility startup, BOLDLY.',
      'Years later, I led the technical implementation that brought bus service back to that same hometown—this time with autonomous buses. Along the way, I learned that shipping frontier technology depends less on code alone than on aligning regulations, hardware partners, operators, and business strategy into one plan a cross-functional team can deliver.',
      'I came to UCLA Anderson to combine my hands-on distributed-systems architecture depth with strategic product and program leadership—building autonomous mobility, robotics, and AI products that serve people in the real world.',
    ],
  },
  'verb-translate': {
    kicker: 'Principle 01 // Translate',
    title: 'Translate Between Engineers, Executives & Users',
    subtitle: 'Turning complex system constraints into shared clarity',
    bullets: [
      '<strong>For Operators:</strong> Built a real-time routing dashboard so 1,000+ non-technical monitoring staff could dispatch vehicles without OEM engineering tools.',
      '<strong>For Executives:</strong> Reframed backend database bottlenecks into fixed vs. variable scaling costs to secure CEO approval for a 1-year, 10,000+ vehicle platform redesign.',
      '<strong>For Regulators:</strong> Translated new Level 4 regulatory mandates into concrete vehicle-connection and routing API specifications.',
    ],
  },
  'verb-gosee': {
    kicker: 'Principle 02 // Go See (現場 Genba)',
    title: 'Go See Where the Work Actually Happens',
    subtitle: 'Grounding AI & product bets in field observation',
    bullets: [
      '<strong>Field-Driven AI:</strong> Left the office to observe live Level 4 bus operations, uncovering operational friction that led to an AI passenger counting system saving $43K/vehicle/year.',
      '<strong>Operator Empathy:</strong> Watched monitoring staff struggle with fragmented OEM toolkits on-site before defining requirements for a unified routing UI.',
    ],
  },
  'verb-align': {
    kicker: 'Principle 03 // Align',
    title: 'Align Partners Without Formal Authority',
    subtitle: 'Converging global OEMs & enterprises on one standard',
    bullets: [
      '<strong>Multi-OEM Standard:</strong> Unified 40+ vehicle models from 6 vendors across Japan, China, Estonia, and France (incl. Expo 2025 buses), cutting onboarding time by 75% (2 months → 2 weeks).',
      '<strong>Enterprise Negotiation:</strong> Aligned Nissan’s engineering team on shared telemetry and safety standards, delivering a 5-vehicle pilot with 100% data transmission reliability.',
    ],
  },

  // ---- CAREER CHAPTERS ----
  'exp-ucla': {
    kicker: 'Education · Current',
    title: 'UCLA Anderson School of Management',
    subtitle: 'M.B.A., Full-Time Program · Los Angeles, CA · Expected June 2028',
    stats: [
      { val: '5 Awards', lbl: 'Full Tuition & Living Costs' },
      { val: 'KBSA', lbl: 'Director of Inclusive Excellence' },
    ],
    bullets: [
      '<strong>Honors:</strong> 5 scholarships from UCLA Anderson, the Japanese government, and foundations covering full tuition and living costs.',
      '<strong>Leadership:</strong> Director of Inclusive Excellence, Korean Business Student Association (KBSA).',
      '<strong>Clubs & Focus:</strong> AnderTech (Technology Business Association), Japanese American Business Association (JABA); focused on Technical PM, EPM, and TPM leadership in autonomous mobility & AI.',
    ],
  },
  'exp-boldly': {
    kicker: 'Work Experience · 3+ Years',
    title: 'SoftBank Corp. — seconded to BOLDLY Inc.',
    subtitle: 'Software Architect (Apr 2025 – Jun 2026) · Software Engineer (Apr 2023 – Apr 2025) · Tokyo, Japan',
    groups: [
      {
        label: 'Program Leadership & Launch',
        items: [
          'Drove the launch of <strong>Japan’s first Level 4 autonomous bus route</strong>, leading a 6-person cross-functional team to translate new regulations into vehicle-connection and routing APIs, validated end-to-end and reused across all four Level 4 sites.',
          'Pitched and won <strong>CEO approval</strong> for a 1-year platform redesign to scale to <strong>10,000+ vehicles</strong>; led the program through launch, rebuilding 50 core APIs on a serverless AWS architecture and cutting data query volume by 90%.',
          'Directed a <strong>backend re-architecture</strong> after finding one vehicle’s heavy load could stall all others, isolating each vehicle to unblock growth from 4 to 23 sites and contributing to <strong>267% revenue growth ($6M to $22M)</strong> in 2 years.',
        ],
      },
      {
        label: 'Applied AI & User-Centered Product',
        items: [
          'Conceptualized and deployed an <strong>AI-powered passenger counting system</strong> after on-site field research revealed operational inefficiencies, eliminating <strong>$43K/vehicle/year</strong> in L4 operating costs.',
          'Built a <strong>real-time routing dashboard</strong> enabling <strong>1,000+ non-technical monitoring staff</strong> to set vehicle destinations without complex OEM toolkits.',
        ],
      },
      {
        label: 'Partnerships, Integration & Team Growth',
        items: [
          'Integrated <strong>40+ vehicle models from 6 vendors across 4 countries</strong> (incl. Expo 2025 buses) onto one platform via a standard data model, cutting integration time by 75% (2 months to 2 weeks).',
          'Secured an integration partnership with <strong>Nissan</strong> by negotiating shared communication and data standards; led the 5-vehicle pilot achieving <strong>100% data transmission reliability</strong>.',
          'Accelerated engineering hiring by securing <strong>2 key backend developers in 3 months</strong> (vs. 1/year baseline) after redesigning technical screening criteria (~30 candidates).',
        ],
      },
    ],
    tech: ['AWS (Lambda, AppSync, DynamoDB, API Gateway, ECS, S3)', 'Golang', 'Python', 'MQTT', 'WebSocket', 'Kafka', 'Protocol Buffers', 'GraphQL'],
  },
  'exp-hitachi': {
    kicker: 'Work Experience · Enterprise Engineering',
    title: 'Hitachi, Ltd.',
    subtitle: 'Software Quality Assurance (QA) Engineer · Kanagawa, Japan · Apr 2022 – Feb 2023',
    stats: [
      { val: '-50%', lbl: 'Manual Testing Workload' },
      { val: '1st / 30+', lbl: 'Company Business Competition' },
    ],
    bullets: [
      'Audited legacy departmental workflows and directed a <strong>5-person agile team</strong> to build automated QA toolchains (Python & Java), cutting manual testing workload by <strong>50% (8 hours per engineer monthly)</strong>.',
      'Won <strong>1st place among 30+ teams</strong> in a company-wide business competition by guiding an 8-member team to quantify economic losses from red-light wait times and build the business case for smart traffic signals.',
    ],
    tech: ['Python', 'Java', 'QA Automation', 'CI/CD', 'Agile Leadership'],
  },
  'exp-utokyo': {
    kicker: 'Education · Aerospace R&D',
    title: 'The University of Tokyo',
    subtitle: 'M.Eng., Aeronautics and Astronautics · Tokyo, Japan · Apr 2020 – Mar 2022',
    stats: [
      { val: '3.94 / 4.00', lbl: 'Graduate GPA' },
      { val: '2 Q1 Papers', lbl: 'First & Corresponding Author' },
    ],
    bullets: [
      'Led a joint composite-mechanics research project with <strong>Honda R&D</strong> and Nihon University, developing theoretical FEM-based ENF models for CFRP curved beams.',
      'Published as <strong>first &amp; corresponding author of two Q1 papers</strong> in <em>Composite Structures</em> (Elsevier).',
      'Awarded <strong>Best Presentation Award</strong> at the 13th Japan Conference on Composite Materials (2022).',
    ],
    tech: ['FEM Analysis', 'Composite Mechanics', 'MATLAB', 'Fortran', 'C++'],
  },
  'exp-tuat': {
    kicker: 'Education & Visiting Research',
    title: 'Tokyo University of Agriculture and Technology & JAXA',
    subtitle: 'B.Eng., Mechanical Systems Engineering · Tokyo, Japan · Apr 2016 – Mar 2020',
    stats: [
      { val: 'Top 4%', lbl: 'Graduating Class Rank' },
      { val: '#1 / 130', lbl: 'Dean’s Award (2017)' },
      { val: '100+ Members', lbl: 'Scuba Club President' },
    ],
    bullets: [
      'Graduated in the <strong>top 4%</strong>; received the <strong>Dean’s Award</strong> (ranked 1st of 130 students, 2017) and a fully funded Thailand Study Abroad Program.',
      'Served as a <strong>Visiting Researcher at JAXA</strong> (Japan Aerospace Exploration Agency) under Dr. Yuichi Ishida, applying Gaussian Mixture Models (GMM) on polarized Raman spectroscopy data for MWCNT composites.',
      '<strong>President of 100+ member Scuba Diving Club</strong>, managing annual budget, recruitment, safety logistics, and trips.',
    ],
  },

  // ---- DEPTH DRAWER TILES ----
  'depth-research': {
    kicker: 'Scholarly Record · UTokyo × Honda R&D × JAXA',
    title: 'Publications, Conferences & US–Japan Workshops',
    subtitle: '2 Q1 Elsevier Journal Papers · 8 Conference Talks · 2 Global Workshops',
    tabbed: {
      papers: {
        label: 'Q1 Papers (2)',
        links: [
          {
            badge: 'Q1 Journal · First & Corresponding Author · 2022',
            title: 'Experiments on the mode II fracture toughness in ENF tests of CFRP curved beams',
            meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — Composite Structures, Vol. 292, 115692',
            url: 'https://doi.org/10.1016/j.compstruct.2022.115692',
            linkText: 'Elsevier DOI ↗',
          },
          {
            badge: 'Q1 Journal · First & Corresponding Author · 2022 (online 2021)',
            title: 'Analysis of mode II strain energy release rates in ENF tests of CFRP curved beams',
            meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — Composite Structures, Vol. 281, 115038',
            url: 'https://doi.org/10.1016/j.compstruct.2021.115038',
            linkText: 'Elsevier DOI ↗',
          },
        ],
      },
      conferences: {
        label: 'Conferences (8)',
        links: [
          { badge: 'Best Presentation Award · Oral · 2022', title: 'Method for measuring interlaminar fracture toughness of CFRP curved beam in ENF tests', meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — 13th Japan Conference on Composite Materials' },
          { badge: 'International · Oral · 2022', title: 'Analytical and experimental evaluation of mode II fracture toughness in curved beam', meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — 46th Int. Conf. & Exposition on Advanced Ceramics and Composites' },
          { badge: 'International · Oral · 2021', title: 'Analytical evaluation of mode I and II fracture toughness of CFRP curved beams', meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — 7th Int. Conf. on Mechanics of Composites' },
          { badge: 'Domestic · Oral · 2021', title: 'Evaluation method of mode II interlaminar fracture toughness of ENF tests for CFRP curved beam', meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — 63rd JSASS/JSME/JAXA Structures Conference' },
          { badge: 'Domestic · Oral · 2021', title: 'Analysis of energy release rates in ENF tests of CFRP curved beams', meta: 'Sako R, Aoki R, Higuchi R, Ueda M, Urushiyama Y, Yokozeki T. — 12th Japan Conference on Composite Materials' },
          { badge: 'Co-author · Oral · 2021', title: 'Evaluation method for mode II interlaminar fracture toughness of CFRP curved beams using ENF tests', meta: 'Yokozeki T, Sako R, Ueda M, Urushiyama Y. — Japan Society for Interface Annual Conference' },
          { badge: 'JAXA Joint · Oral · 2020', title: 'Investigation into the strain of multi-walled carbon nanotubes in aligned carbon nanotube/polymer composites using polarized Raman spectroscopy', meta: 'Sako R, Aoki S, Ogasawara T, Shimamura Y, Inoue T, Ishida Y, Yokozeki T. — 62nd JSASS/JSME/JAXA Structures Conference' },
          { badge: 'Poster · 2019', title: 'Micromechanical Evaluation of CNT Composites Using Raman Spectroscopy', meta: 'Sako R, Aoki S, Ogasawara T, Shimamura Y, Inoue T, Ishida Y, Yokozeki T. — 8th Japan Society for Interface Conference' },
        ],
      },
      workshops: {
        label: 'Workshops (2)',
        links: [
          { badge: 'US–Japan Tech Exchange · 2024', title: 'Fusion of Ideas: Japan–Arizona Tech Partnerships', meta: 'Arizona State University — Cross-border autonomous mobility & deep-tech commercialization exchange.' },
          { badge: 'Industry–Academia Visit · 2024', title: 'The University of Tokyo & BOLDLY Inc. Autonomous Mobility Visit', meta: 'Texas A&M University — Technical exchange on autonomous vehicle operations, safety, and fleet connectivity.' },
        ],
      },
    },
  },
  'depth-honors': {
    kicker: 'Recognition & Community',
    title: 'Honors, Certifications & Leadership',
    subtitle: 'Full-Ride Fellowships · Top 2% AI · 4 National Certifications · Mentorship',
    groups: [
      {
        label: 'Awards & Fellowships',
        items: [
          '<strong>5 Full-Funding MBA Scholarships (UCLA Anderson):</strong> Awards from UCLA Anderson, the Japanese government, and foundations covering full tuition and living costs.',
          '<strong>Top 2% in Six SoftBank Group AI Competitions:</strong> Ranked top 200 out of 10,000+ participants across six group-wide competitions.',
          '<strong>BOLDLY Award &amp; Highest Performance Rating:</strong> Top rating among ~20 engineers (2023) &amp; SoftBank MVP Award.',
          '<strong>Academic Honors:</strong> 13th JCCM Best Presentation Award (2022), Dean’s Award (#1 of 130, 2017), and competitive Japanese research &amp; study grants (Nakamura, Iwadare, JASSO, UTokyo).',
        ],
      },
      {
        label: 'National & Technical Certifications',
        items: [
          '<strong>Registered Information Security Specialist (IPA)</strong> — Japan’s national top-tier cybersecurity engineering qualification.',
          '<strong>Applied Information Technology Engineer (IPA)</strong> — Distributed systems, architecture, and software engineering.',
          '<strong>Japan Statistical Society Certificate Level 2</strong> — Statistical inference &amp; quantitative modeling.',
          '<strong>JDLA Deep Learning for General (G-Cert)</strong> — Applied ML and AI commercialization fundamentals.',
        ],
      },
      {
        label: 'Mentorship & Languages',
        items: [
          '<strong>UTokyo Graduate Admissions Mentor:</strong> Voluntarily mentored undergraduates preparing for University of Tokyo graduate exams, guiding two to acceptance.',
          '<strong>Languages:</strong> Japanese (Native), English (Fluent).',
        ],
      },
    ],
  },
  'depth-stack': {
    kicker: 'Engineering Stack & Selected Work',
    title: 'Technical Stack & Public Projects',
    subtitle: 'Production Cloud Architecture · Languages · Open-Source & Research',
    groups: [
      {
        label: 'Cloud & Distributed Systems',
        items: [
          '<strong>AWS:</strong> AppSync, DynamoDB, Lambda, API Gateway, ECS, EKS, S3 · Docker, Kubernetes, CI/CD, System Architecture.',
          '<strong>Protocols &amp; Pipelines:</strong> Data Pipelines, GraphQL, REST APIs, MQTT, WebSocket, Kafka, Protocol Buffers.',
          '<strong>Languages &amp; Modeling:</strong> Golang, Python, Java, C++, MATLAB, Fortran · Applied AI, Gaussian Mixture Models, FEM Analysis, Statistics.',
        ],
      },
    ],
    links: [
      {
        badge: 'Open-Source Web App · GitHub',
        title: 'Clarity — Privacy-First Client-Side Text Summarizer',
        meta: 'Zero-backend, single-file tool for fast private document summarization without sending data to third-party servers.',
        url: 'https://github.com/sakoryota/text-summarizer',
        linkText: 'GitHub Repo ↗',
      },
      {
        badge: 'Live Demo · GitHub Pages',
        title: 'Launch Clarity Live App',
        meta: 'Runs 100% locally in your browser.',
        url: 'https://sakoryota.github.io/text-summarizer/',
        linkText: 'Open Demo ↗',
      },
      {
        badge: 'Q1 Research · UTokyo × Honda R&D',
        title: 'CFRP Curved-Beam Fracture Mechanics (Composite Structures)',
        meta: 'Theoretical FEM-based ENF models and experimental fracture toughness validation.',
        url: 'https://doi.org/10.1016/j.compstruct.2022.115692',
        linkText: 'Elsevier DOI ↗',
      },
    ],
  },
};

const ARCH_DETAILS = {
  oem: {
    title: 'Multi-OEM Fleet (40+ Models · 6 Vendors · 4 Countries)',
    desc: 'Unified autonomous shuttles and pilot vehicles across Japanese, Chinese, Estonian, and French hardware ecosystems—including Expo 2025 buses and Nissan pilot vehicles.',
    tech: ['MQTT', 'WebSocket', 'Protocol Buffers', 'Kafka', 'OEM API Analysis'],
    impact: 'Cut vehicle onboarding time by 75% (2 months → 2 weeks) and achieved 100% data transmission reliability in the 5-vehicle Nissan pilot.',
  },
  standard: {
    title: 'Standard Data Model & L4 Regulatory Routing APIs',
    desc: 'Designed one canonical schema translating Japan’s Level 4 autonomous driving regulations into deterministic routing and safety telemetry contracts.',
    tech: ['Golang', 'Protocol Buffers', 'GraphQL', 'REST APIs', 'L4 Compliance'],
    impact: 'Powered Japan’s first Level 4 autonomous bus route (6-person cross-functional team) and reused across all four Level 4 sites.',
  },
  serverless: {
    title: 'Serverless Redesign & Fault-Isolated Cloud Core',
    desc: 'Led two foundational cloud initiatives: (1) CEO-approved 1-year redesign rebuilding 50 core APIs on serverless AWS for 10,000+ vehicle scale, and (2) per-vehicle fault isolation so one heavy vehicle cannot stall the fleet.',
    tech: ['AWS Lambda', 'AppSync', 'DynamoDB', 'API Gateway', 'ECS', 'S3'],
    impact: 'Cut data query volume by 90%, unblocked scale from 4 to 23 sites, and supported 267% revenue growth ($6M → $22M) in 2 years.',
  },
  operator: {
    title: 'Operator Control Dashboard & Applied AI',
    desc: 'Combined on-site field research ("Genba") with user-centered product engineering to serve non-technical monitoring staff and automate L4 operations.',
    tech: ['Applied AI', 'Python', 'Real-Time Dashboard', 'Field Research'],
    impact: 'Enabled 1,000+ non-technical monitoring staff without OEM toolkits and eliminated $43K/vehicle/year in L4 operating costs.',
  },
};

const COMMANDS = [
  { label: 'Go to Top & 3D Hero', hint: '#top', action: () => scrollToSection('#top') },
  { label: 'Go to Impact Highlights', hint: '#impact', action: () => scrollToSection('#impact') },
  { label: 'Go to Mission & Operating Principles', hint: '#story', action: () => scrollToSection('#story') },
  { label: 'Go to Career & Education', hint: '#experience', action: () => scrollToSection('#experience') },
  { label: 'Go to System Architecture', hint: '#architecture', action: () => scrollToSection('#architecture') },
  { label: 'Go to Research, Honors & Tech', hint: '#depth', action: () => scrollToSection('#depth') },
  { label: 'Open SoftBank / BOLDLY Full Track Record', hint: 'Detail', action: () => openDetailSheet('exp-boldly') },
  { label: 'Open Publications & Conferences (2 Q1 + 8 Talks)', hint: 'Detail', action: () => openDetailSheet('depth-research') },
  { label: 'Open Honors & Certifications', hint: 'Detail', action: () => openDetailSheet('depth-honors') },
  { label: 'Open Technical Stack & Projects', hint: 'Detail', action: () => openDetailSheet('depth-stack') },
  { label: '3D Mode: L4 LiDAR Fleet', hint: '3D', action: () => switchSceneMode('lidar') },
  { label: '3D Mode: Tokyo → Los Angeles Globe', hint: '3D', action: () => switchSceneMode('globe') },
  { label: '3D Mode: 10k-Scale Architecture', hint: '3D', action: () => switchSceneMode('architecture') },
  { label: 'Toggle Dark / Light Theme', hint: 'Theme', action: () => toggleTheme() },
  { label: 'Open LinkedIn Profile', hint: 'External', action: () => window.open('https://www.linkedin.com/in/ryota-sako', '_blank', 'noopener,noreferrer') },
  { label: 'Open GitHub Profile', hint: 'External', action: () => window.open('https://github.com/sakoryota', '_blank', 'noopener,noreferrer') },
];

let sceneController = null;
let selectedCmdIndex = 0;
let filteredCommands = [...COMMANDS];

function scrollToSection(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('ryota_portfolio_theme_v6', theme);
  } catch {}
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    const label = btn.querySelector('.theme-label');
    if (label) label.textContent = theme === 'dark' ? 'Paper' : 'Obsidian';
  }
  if (sceneController) sceneController.setTheme(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  setTheme(current === 'light' ? 'dark' : 'light');
}

function switchSceneMode(mode) {
  document.querySelectorAll('.scene-btn').forEach((btn) => {
    const active = btn.dataset.scene === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (sceneController) sceneController.setMode(mode);
}

function renderLinkCards(links) {
  return links
    .map(
      (item) => `
      <div class="sheet-link-card">
        <div class="sheet-link-top">
          <span class="sheet-link-badge">${item.badge}</span>
          ${
            item.url
              ? `<a class="sheet-link-ext" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.linkText || 'Open ↗'}</a>`
              : ''
          }
        </div>
        <h4 class="sheet-link-title">${item.title}</h4>
        <p class="sheet-link-meta">${item.meta}</p>
      </div>`
    )
    .join('');
}

function openDetailSheet(key) {
  const data = DETAIL_SHEETS[key];
  const modal = document.getElementById('detail-modal');
  const kickerEl = document.getElementById('sheet-kicker');
  const titleEl = document.getElementById('sheet-title');
  const subEl = document.getElementById('sheet-subtitle');
  const bodyEl = document.getElementById('sheet-body');
  if (!data || !modal || !bodyEl) return;

  if (kickerEl) kickerEl.textContent = data.kicker || '';
  if (titleEl) titleEl.textContent = data.title || '';
  if (subEl) subEl.textContent = data.subtitle || '';

  let html = '';

  if (data.stats?.length) {
    html += `<div class="sheet-stat-row">${data.stats
      .map(
        (s) =>
          `<div class="sheet-stat"><div class="sheet-stat-val">${s.val}</div><div class="sheet-stat-lbl">${s.lbl}</div></div>`
      )
      .join('')}</div>`;
  }

  if (data.paragraphs?.length) {
    html += data.paragraphs.map((p) => `<p class="sheet-p">${p}</p>`).join('');
  }

  if (data.bullets?.length) {
    html += `<ul class="sheet-list">${data.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
  }

  if (data.groups?.length) {
    html += data.groups
      .map(
        (g) =>
          `<div><div class="sheet-group-label">${g.label}</div><ul class="sheet-list">${g.items
            .map((b) => `<li>${b}</li>`)
            .join('')}</ul></div>`
      )
      .join('');
  }

  if (data.links?.length) {
    html += `<div style="display:flex;flex-direction:column;gap:10px;">${renderLinkCards(data.links)}</div>`;
  }

  if (data.tabbed) {
    const tabKeys = Object.keys(data.tabbed);
    html += `
      <div class="sheet-tabs" role="tablist">
        ${tabKeys
          .map(
            (tk, i) =>
              `<button class="sheet-tab-btn${i === 0 ? ' active' : ''}" type="button" role="tab" aria-selected="${i === 0}" data-sheet-tab="${tk}">${data.tabbed[tk].label}</button>`
          )
          .join('')}
      </div>
      <div id="sheet-tab-content" style="display:flex;flex-direction:column;gap:10px;">
        ${renderLinkCards(data.tabbed[tabKeys[0]].links)}
      </div>
    `;
  }

  if (data.tech?.length) {
    html += `<div><div class="sheet-group-label">Technologies &amp; Capabilities</div><div class="pill-strip">${data.tech
      .map((t) => `<span class="tech-pill">${t}</span>`)
      .join('')}</div></div>`;
  }

  bodyEl.innerHTML = html;

  if (data.tabbed) {
    const tabBtns = bodyEl.querySelectorAll('[data-sheet-tab]');
    const tabContent = bodyEl.querySelector('#sheet-tab-content');
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tk = btn.dataset.sheetTab;
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (tabContent && data.tabbed[tk]) {
          tabContent.innerHTML = renderLinkCards(data.tabbed[tk].links);
        }
      });
    });
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  bodyEl.scrollTop = 0;
}

function closeDetailSheet() {
  const modal = document.getElementById('detail-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openCmdPalette() {
  const modal = document.getElementById('cmd-modal');
  const input = document.getElementById('cmd-input');
  if (!modal || !input) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  input.value = '';
  filteredCommands = [...COMMANDS];
  selectedCmdIndex = 0;
  renderCmdList();
  requestAnimationFrame(() => input.focus());
}

function closeCmdPalette() {
  const modal = document.getElementById('cmd-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function renderCmdList() {
  const list = document.getElementById('cmd-list');
  if (!list) return;
  list.innerHTML = '';
  if (filteredCommands.length === 0) {
    const empty = document.createElement('div');
    empty.style.padding = '16px';
    empty.style.color = 'var(--ink-muted)';
    empty.style.fontSize = '0.86rem';
    empty.textContent = 'No matching commands.';
    list.appendChild(empty);
    return;
  }
  filteredCommands.forEach((cmd, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cmd-item${idx === selectedCmdIndex ? ' selected' : ''}`;
    btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-item-hint">${cmd.hint}</span>`;
    btn.addEventListener('click', () => {
      closeCmdPalette();
      cmd.action();
    });
    list.appendChild(btn);
  });
}

function initChapterFilter() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.chapter-row');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('active', active);
        p.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(',').map((t) => t.trim());
        card.classList.toggle('is-dimmed', filter !== 'all' && !tags.includes(filter));
      });
    });
  });
}

function initArchitectureExplorer() {
  const nodes = document.querySelectorAll('.arch-node');
  const titleEl = document.getElementById('arch-detail-title');
  const descEl = document.getElementById('arch-detail-desc');
  const techEl = document.getElementById('arch-detail-tech');
  const impactEl = document.getElementById('arch-detail-impact');

  function selectNode(key) {
    const data = ARCH_DETAILS[key];
    if (!data) return;
    nodes.forEach((n) => {
      const active = n.dataset.arch === key;
      n.classList.toggle('active', active);
      n.setAttribute('aria-pressed', String(active));
    });
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (impactEl) impactEl.textContent = data.impact;
    if (techEl) {
      techEl.innerHTML = data.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('');
    }
  }

  nodes.forEach((node) => node.addEventListener('click', () => selectNode(node.dataset.arch)));
  selectNode('serverless');
}

function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );
  reveals.forEach((el) => obs.observe(el));
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  if (!sections.length || !navLinks.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
        }
      });
    },
    { rootMargin: '-32% 0px -56% 0px' }
  );
  sections.forEach((sec) => obs.observe(sec));
}

function initMobileDrawer() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((item) => {
    item.addEventListener('click', () => {
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem('ryota_portfolio_theme_v6');
    if (stored === 'light' || stored === 'dark') savedTheme = stored;
  } catch {}
  setTheme(savedTheme);

  // Graceful portrait image handler: shows editorial placeholder until assets/img/portrait.jpg is added
  const portraitImg = document.getElementById('portrait-img');
  const portraitFrame = document.getElementById('portrait-frame');
  if (portraitImg && portraitFrame) {
    const markMissing = () => portraitFrame.classList.add('is-placeholder');
    const markLoaded = () => portraitFrame.classList.remove('is-placeholder');
    portraitImg.addEventListener('error', markMissing);
    portraitImg.addEventListener('load', markLoaded);
    if (portraitImg.complete && portraitImg.naturalWidth === 0) {
      markMissing();
    }
  }

  const canvas = document.getElementById('scene3d-canvas');
  sceneController = initScene3D(canvas);

  document.querySelectorAll('.scene-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchSceneMode(btn.dataset.scene));
  });

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  document.querySelectorAll('[data-detail]').forEach((trigger) => {
    trigger.addEventListener('click', () => openDetailSheet(trigger.dataset.detail));
  });

  document.getElementById('sheet-close-btn')?.addEventListener('click', closeDetailSheet);
  document.getElementById('detail-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal') closeDetailSheet();
  });

  document.getElementById('cmd-open-btn')?.addEventListener('click', openCmdPalette);
  document.getElementById('cmd-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'cmd-modal') closeCmdPalette();
  });

  const cmdInput = document.getElementById('cmd-input');
  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCommands = COMMANDS.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    selectedCmdIndex = 0;
    renderCmdList();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const modal = document.getElementById('cmd-modal');
      if (modal?.classList.contains('open')) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    const cmdOpen = document.getElementById('cmd-modal')?.classList.contains('open');
    if (cmdOpen) {
      if (e.key === 'Escape') {
        closeCmdPalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedCmdIndex = (selectedCmdIndex + 1) % Math.max(filteredCommands.length, 1);
        renderCmdList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedCmdIndex = (selectedCmdIndex - 1 + Math.max(filteredCommands.length, 1)) % Math.max(filteredCommands.length, 1);
        renderCmdList();
      } else if (e.key === 'Enter' && filteredCommands[selectedCmdIndex]) {
        e.preventDefault();
        const cmd = filteredCommands[selectedCmdIndex];
        closeCmdPalette();
        cmd.action();
      }
      return;
    }

    if (e.key === 'Escape') {
      closeDetailSheet();
    }
  });

  initChapterFilter();
  initArchitectureExplorer();
  initReveal();
  initScrollSpy();
  initMobileDrawer();
});
