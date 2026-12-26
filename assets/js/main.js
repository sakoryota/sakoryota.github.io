import { initScene3D } from './scene3d.js?v=11';

/**
 * Ryota Sako Portfolio Controller (v10)
 * Part 1: Clean Background Detail Sheets (no club-in-tech bugs, honest scope & attribution)
 * Part 2: Interactive Engineering Proof Lab:
 *   - Module 1: Live Fault-Isolation & Scale Simulator (Legacy 4 Sites vs Isolated 23 Sites / 10k Target)
 *   - Module 2: Multi-OEM Protocol Normalizer (France / Estonia / Japan -> Canonical Protobuf Schema)
 *   - Module 3: Architect x PM Decision Memos (CEO Cost Pitch / Field AI / Nissan Without Authority)
 */

const DETAIL_SHEETS = {
  'exp-ucla': {
    kicker: 'Education · Current',
    title: 'UCLA Anderson School of Management',
    subtitle: 'M.B.A., Full-Time Program · Los Angeles, CA · Expected June 2028',
    stats: [
      { val: '5 Awards', lbl: 'Combined Full Tuition & Living Costs' },
      { val: 'KBSA', lbl: 'Director of Inclusive Excellence' },
    ],
    groups: [
      {
        label: 'Fellowships & Leadership',
        items: [
          '<strong>Scholarships:</strong> Combined five merit awards from UCLA Anderson, the Japanese government, and private foundations covering full tuition and living expenses.',
          '<strong>Leadership:</strong> Director of Inclusive Excellence, Korean Business Student Association (KBSA) — fostering cross-cultural community programming across cohorts.',
          '<strong>Campus Communities:</strong> Active member of AnderTech (Technology Business Association) and the Japanese American Business Association (JABA).',
        ],
      },
    ],
  },
  'exp-boldly': {
    kicker: 'Work Experience · 3+ Years',
    title: 'SoftBank Corp. — seconded to BOLDLY Inc.',
    subtitle: 'Software Architect (Apr 2025 – Jun 2026) · Software Engineer (Apr 2023 – Apr 2025) · Tokyo, Japan',
    groups: [
      {
        label: 'Remote Monitoring Platform & Launch',
        items: [
          'Drove the cloud connectivity & dispatch launch for <strong>Japan’s first Level 4 autonomous bus route</strong>, leading a 6-person cross-functional team translating new regulatory requirements into vehicle-connection and routing APIs reused across all four Level 4 sites.',
          'Pitched (in fixed vs. variable scaling costs) and won <strong>CEO approval</strong> for a 1-year serverless AWS redesign targeting <strong>10,000+ vehicle capacity</strong>; led delivery of 50 rebuilt core APIs cutting data query volume by 90%.',
          'Directed a <strong>per-vehicle fault-isolation re-architecture</strong> after finding one high-load vehicle could stall shared fleet ingestion—unblocking deployment scale from 4 to 23 live sites while company revenue grew from $6M to $22M over 2 years.',
        ],
      },
      {
        label: 'Field Research, Applied AI & Operator Product',
        items: [
          'Conceptualized and deployed an <strong>AI-powered passenger counting system</strong> after on-site Level 4 field observation uncovered manual reporting overhead, eliminating <strong>$43K/vehicle/year</strong> in route operating costs.',
          'Built a <strong>real-time routing dashboard</strong> enabling <strong>1,000+ non-technical monitoring and municipal operations staff</strong> to set vehicle destinations without vendor-specific engineering toolkits.',
        ],
      },
      {
        label: 'OEM Partnerships & Team Hiring',
        items: [
          'Unified <strong>40+ vehicle models from 6 vendors across 4 countries</strong> (Japan, China, Estonia, France; incl. Expo 2025 buses) onto one standard data model, cutting new vehicle integration time by 75% (2 months to 2 weeks).',
          'Aligned <strong>Nissan’s engineering team</strong> on shared telemetry and data standards; led the 5-vehicle pilot achieving <strong>100% data transmission reliability</strong>.',
          'Accelerated backend hiring by securing <strong>2 key backend engineers in 3 months</strong> (vs. historical 1/year pace) after running a skill-gap analysis and redesigning technical evaluation criteria (~30 candidates screened).',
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
      { val: '−50%', lbl: 'Manual Testing Workload' },
      { val: '1st / 30+', lbl: 'Company Business Competition' },
    ],
    bullets: [
      'Audited legacy departmental workflows and directed a <strong>5-person agile team</strong> to build automated QA toolchains in Python and Java, cutting manual testing workload by <strong>50% (8 hours per engineer monthly)</strong>.',
      'Won <strong>1st place among 30+ teams</strong> in a company-wide business competition by guiding an 8-member team to quantify economic losses from red-light wait times and pitch a smart traffic-signal business case.',
    ],
    tech: ['Python', 'Java', 'QA Automation', 'CI/CD', 'Agile Delivery'],
  },
  'exp-utokyo': {
    kicker: 'Education · Aerospace Engineering',
    title: 'The University of Tokyo',
    subtitle: 'M.Eng., Aeronautics and Astronautics · Tokyo, Japan · Apr 2020 – Mar 2022',
    stats: [
      { val: '3.94 / 4.00', lbl: 'Graduate GPA' },
      { val: '2 Q1 Papers', lbl: 'First & Corresponding Author' },
    ],
    bullets: [
      'Led a joint carbon-fiber composite mechanics project with <strong>Honda R&D</strong> and Nihon University, building finite-element (FEM) end-notched flexure (ENF) fracture models for curved aerospace beams.',
      'Published as <strong>first &amp; corresponding author of two Q1 papers</strong> in <em>Composite Structures</em> (Elsevier).',
      'Received the <strong>Best Presentation Award</strong> at the 13th Japan Conference on Composite Materials (2022).',
    ],
    tech: ['FEM Modeling', 'Composite Mechanics', 'MATLAB', 'Fortran', 'C++'],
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
      'Graduated in the <strong>top 4%</strong>; awarded the <strong>Dean’s Award</strong> (ranked 1st of 130 students, 2017) and a fully funded study-abroad program in Thailand.',
      'Served as a <strong>Visiting Researcher at JAXA</strong> (Japan Aerospace Exploration Agency) under Dr. Yuichi Ishida, applying Gaussian Mixture Models (GMM) to polarized Raman spectroscopy data on carbon-nanotube composites.',
      'Served as <strong>President of the 100+ member Scuba Diving Club</strong>, managing annual budgets, recruitment, safety logistics, and expeditions.',
    ],
  },
  'depth-research': {
    kicker: 'Academic Record · UTokyo × Honda R&D × JAXA',
    title: 'Publications, Conferences & Workshops',
    subtitle: '2 Q1 Elsevier Journal Papers · 8 Conference Talks · 2 US–Japan Workshops',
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
    kicker: 'Recognition & Credentials',
    title: 'Honors, Certifications & Mentorship',
    subtitle: 'Full-Ride Fellowships · Top 2% AI · 4 National Engineering Certifications',
    groups: [
      {
        label: 'Awards & Fellowships',
        items: [
          '<strong>5 Full-Funding MBA Scholarships:</strong> Combined awards from UCLA Anderson, the Japanese government, and private foundations covering full tuition and living costs.',
          '<strong>Top 2% in Six SoftBank Group AI Competitions:</strong> Ranked top 200 out of 10,000+ participants across six group-wide AI competitions.',
          '<strong>BOLDLY Award &amp; Highest Performance Rating:</strong> Top rating among ~20 engineers (2023) and SoftBank MVP Award.',
          '<strong>Academic Honors:</strong> 13th JCCM Best Presentation Award (2022), Dean’s Award (#1 of 130, 2017), and competitive Japanese research &amp; study grants (Nakamura, Iwadare, JASSO, UTokyo).',
        ],
      },
      {
        label: 'National Technical Certifications (Japan)',
        items: [
          '<strong>Registered Information Security Specialist (IPA)</strong> — National top-tier cybersecurity engineering qualification.',
          '<strong>Applied Information Technology Engineer (IPA)</strong> — Systems architecture, networking, and software engineering.',
          '<strong>Japan Statistical Society Certificate Level 2</strong> — Statistical inference and experimental design.',
          '<strong>JDLA Deep Learning for General (G-Cert)</strong> — Applied machine learning and AI commercialization fundamentals.',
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
};

/* ==========================================================================
   PART 2 — ENGINEERING PROOF DATA
   ========================================================================== */

const SIM_LAYERS = {
  edge: {
    title: '1. Multi-OEM Vehicle Edge (40+ Models · 6 Vendors)',
    text: 'Vehicles operate over variable rural 4G/5G links. Lightweight binary Protobuf over MQTT/WebSocket keeps heartbeats resilient where verbose JSON stalls—supporting store-and-forward recovery and continuous safety-critical telemetry.',
  },
  ingest: {
    title: '2. Per-Vehicle Partition & Isolation Boundary',
    text: 'In the legacy shared pipeline, one malfunctioning vehicle flooding telemetry could trigger database lock contention and stall queue consumers for every site. Per-vehicle rate limiting, dead-letter queues (DLQ), and vehicle_id partitioning confine blast radius to a single vehicle.',
  },
  aws: {
    title: '3. Serverless AWS Core (50 Rebuilt APIs · −90% Queries)',
    text: 'Rebuilt 50 core APIs across API Gateway, AWS AppSync, Lambda, DynamoDB, and ECS/Kafka. Access-pattern-driven DynamoDB key design cut query volume by 90%, serving 23 live deployment sites while designed for 10,000+ target vehicle capacity.',
  },
  operator: {
    title: '4. Non-Technical Operator UI & Applied AI (1,000+ Staff)',
    text: 'Abstracted OEM-specific toolkits behind a unified real-time routing dashboard used by 1,000+ monitoring and municipal operations staff, paired with field-driven AI passenger counting ($43K/vehicle/yr saved on a Level 4 route).',
  },
};

const OEM_PAYLOADS = {
  france: {
    sourceLabel: 'Vendor A · France (REST / Nested JSON)',
    raw: `{
  "shuttle_uid": "FR-NV-014",
  "ts_epoch_ms": 1734710400120,
  "nav": { "lat": 35.6762, "lng": 139.6503 },
  "speed_mps": 4.8,
  "doors": { "front_left": "CLOSED", "ramp": 0 },
  "soc_percent": 78,
  "mode_flag": "AUTO_L4_NOMINAL"
}`,
    canonical: `// Decoded ProtoJSON (VehicleTelemetry v3)
{
  "vehicle_id": "jp-site04-bus14",
  "timestamp_ms": 1734710400120,
  "position": { "lat": 35.6762, "lon": 139.6503 },
  "speed_mps": 4.8,
  "door_state": "DOOR_CLOSED",
  "ramp_deployed": false,
  "battery_pct": 78,
  "fault_code": "OK",
  "op_state": "AUTONOMOUS_ACTIVE"
}`,
    note: '<strong>Adapter win:</strong> Nested door &amp; ramp states, status strings, and timestamps normalize at the edge adapter—zero operator UI changes needed.',
  },
  estonia: {
    sourceLabel: 'Vendor B · Estonia (MQTT Telemetry)',
    raw: `topic: fleet/jp/yahiko-mica07/state
payload: {
  "id": "mica-07",
  "ts_ms": 1734710400450,
  "gps": [37.7051, 138.8264],
  "kph": 15.0,
  "door_open": false,
  "ramp_out": false,
  "batt_mv": 48200,
  "fault": 0,
  "autonomy": 1
}`,
    canonical: `// Decoded ProtoJSON (VehicleTelemetry v3)
{
  "vehicle_id": "jp-yahiko-mica07",
  "timestamp_ms": 1734710400450,
  "position": { "lat": 37.7051, "lon": 138.8264 },
  "speed_mps": 4.17,
  "door_state": "DOOR_CLOSED",
  "ramp_deployed": false,
  "battery_pct": 84,
  "fault_code": "OK",
  "op_state": "AUTONOMOUS_ACTIVE"
}`,
    note: '<strong>Adapter win:</strong> Voltage curves (mV → %), kph → m/s, array GPS, and MQTT topics map cleanly into the same downstream AppSync stream.',
  },
  japan: {
    sourceLabel: 'Vendor C · Japan (Decoded Multi-Frame CAN Gateway)',
    raw: `gateway_frame: 0x4A2..0x4A4 (CAN-FD decoded)
  veh_code  : 0x091A
  ts_ms     : 1734710400890
  pos_e7    : [354437000, 1396380000]
  vel_cm_s  : 520
  door_ramp : 0x00 (closed, stowed)
  soc_pct   : 91
  fault_bm  : 0x0000 (OK)`,
    canonical: `// Decoded ProtoJSON (VehicleTelemetry v3)
{
  "vehicle_id": "jp-yokohama-pilot03",
  "timestamp_ms": 1734710400890,
  "position": { "lat": 35.4437, "lon": 139.6380 },
  "speed_mps": 5.2,
  "door_state": "DOOR_CLOSED",
  "ramp_deployed": false,
  "battery_pct": 91,
  "fault_code": "OK",
  "op_state": "AUTONOMOUS_ACTIVE"
}`,
    note: '<strong>Adapter win:</strong> Multi-frame CAN-FD structs normalize into identical Protobuf contracts—negotiated directly with Japanese OEM engineering teams.',
  },
};

const DECISION_MEMOS = {
  ceo: {
    problem: 'As fleet deployments grew, provisioned database and server costs climbed steeply with each added site—and leadership initially treated it as an unavoidable cost of scaling.',
    decision: 'Reframed query inefficiency in executive unit-economics terms—separating <strong>idle baseline overhead from per-vehicle scaling cost</strong> and proposing a 1-year serverless AWS redesign rebuilding 50 core APIs for 10,000+ target capacity.',
    outcome: 'Won <strong>CEO approval</strong> and delivered the redesign on schedule, cutting data query volume by <strong>90%</strong> and removing cloud overhead as a blocker to multi-site expansion.',
  },
  field: {
    problem: 'Remote Level 4 bus routes carried recurring operational labor that never surfaced in cloud latency dashboards—manual passenger counting and complex OEM operator consoles.',
    decision: 'Went to the field (<em>Genba</em>) to observe monitoring staff and riders directly. Turned those bottlenecks into two product initiatives: an <strong>AI passenger counting system</strong> and a unified real-time routing UI.',
    outcome: 'Eliminated <strong>$43K/vehicle/yr</strong> in L4 operating costs and enabled <strong>1,000+ non-technical staff</strong> to dispatch autonomous shuttles without vendor-specific toolkits.',
  },
  nissan: {
    problem: 'Connecting Nissan’s autonomous pilot fleet to our 60-person startup’s platform risked telemetry drops in dense urban Yokohama under their existing heavy integration protocol.',
    decision: 'Joined weekly CTO-level engineering reviews without formal authority. Replaced protocol debates with <strong>empirical packet-drop benchmarks</strong> framed around Nissan’s #1 priority: safety.',
    outcome: 'Aligned Nissan’s veteran engineering team on lightweight shared telemetry with store-and-forward recovery—delivering a <strong>5-vehicle pilot with 100% data transmission reliability</strong>.',
  },
};

let sceneController = null;
let lastFocusedBeforeModal = null;
let simArchMode = 'isolated'; // 'legacy' | 'isolated'
let simSpikeActive = false;
let simSelectedLayer = 'ingest';

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('ryota_portfolio_theme_v10', theme);
  } catch {}
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#FAF8F5' : '#111110');

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const isLight = theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? 'Switch to Obsidian dark mode' : 'Switch to Paper light mode');
    const label = btn.querySelector('.theme-label');
    if (label) label.textContent = isLight ? 'Obsidian' : 'Paper';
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

/* ==========================================================================
   Accessible Detail Sheet Modal (Smooth Exit + Focus Trap + Focus Restore)
   ========================================================================== */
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

function getFocusable(container) {
  return Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
  );
}

function openDetailSheet(key) {
  const data = DETAIL_SHEETS[key];
  const modal = document.getElementById('detail-modal');
  const kickerEl = document.getElementById('sheet-kicker');
  const titleEl = document.getElementById('sheet-title');
  const subEl = document.getElementById('sheet-subtitle');
  const bodyEl = document.getElementById('sheet-body');
  if (!data || !modal || !bodyEl) return;

  lastFocusedBeforeModal = document.activeElement;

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
  if (data.tabbed) {
    const tabKeys = Object.keys(data.tabbed);
    html += `
      <div class="sheet-tabs" role="tablist" aria-label="Publication categories">
        ${tabKeys
          .map(
            (tk, i) =>
              `<button id="stab-${tk}" class="sheet-tab-btn${i === 0 ? ' active' : ''}" type="button" role="tab" aria-selected="${i === 0}" aria-controls="sheet-tab-panel" data-sheet-tab="${tk}">${data.tabbed[tk].label}</button>`
          )
          .join('')}
      </div>
      <div id="sheet-tab-panel" role="tabpanel" aria-labelledby="stab-${tabKeys[0]}" style="display:flex;flex-direction:column;gap:10px;">
        ${renderLinkCards(data.tabbed[tabKeys[0]].links)}
      </div>
    `;
  }
  if (data.tech?.length) {
    html += `<div><div class="sheet-group-label">Technical Stack</div><div class="pill-strip">${data.tech
      .map((t) => `<span class="tech-pill">${t}</span>`)
      .join('')}</div></div>`;
  }

  bodyEl.innerHTML = html;

  if (data.tabbed) {
    const tabBtns = Array.from(bodyEl.querySelectorAll('[data-sheet-tab]'));
    const tabPanel = bodyEl.querySelector('#sheet-tab-panel');
    const activateTab = (btn) => {
      const tk = btn.dataset.sheetTab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (tabPanel && data.tabbed[tk]) {
        tabPanel.setAttribute('aria-labelledby', btn.id);
        tabPanel.innerHTML = renderLinkCards(data.tabbed[tk].links);
      }
    };
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateTab(btn));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const next = tabBtns[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabBtns.length) % tabBtns.length];
          next.focus();
          activateTab(next);
        }
      });
    });
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  bodyEl.scrollTop = 0;

  requestAnimationFrame(() => {
    document.getElementById('sheet-close-btn')?.focus();
  });
}

function closeDetailSheet() {
  const modal = document.getElementById('detail-modal');
  if (!modal || !modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
}

/* ==========================================================================
   WOW MODULE 1: Live Fault-Isolation & Scale Simulator
   ========================================================================== */
function updateSimulatorUI() {
  const isLegacy = simArchMode === 'legacy';
  const spike = simSpikeActive;

  // Toggle buttons
  document.querySelectorAll('[data-sim-mode]').forEach((btn) => {
    const active = btn.dataset.simMode === simArchMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const spikeBtn = document.getElementById('sim-spike-btn');
  if (spikeBtn) {
    spikeBtn.classList.toggle('is-spiking', spike);
    spikeBtn.setAttribute('aria-pressed', String(spike));
    spikeBtn.textContent = spike ? 'Reset Vehicle Spike' : 'Simulate 1 Noisy Vehicle Spike';
  }

  // SVG node & wire states
  const setClass = (id, stateClass) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-healthy', 'is-degraded', 'is-isolated');
    if (stateClass) el.classList.add(stateClass);
  };

  const healthyState = isLegacy && spike ? 'is-degraded' : 'is-healthy';
  const noisyState = spike ? (isLegacy ? 'is-degraded' : 'is-isolated') : 'is-healthy';

  setClass('sim-bus-1', noisyState);
  setClass('sim-bus-2', healthyState);
  setClass('sim-bus-3', healthyState);
  setClass('sim-wire-1', noisyState);
  setClass('sim-wire-2', healthyState);
  setClass('sim-wire-3', healthyState);
  setClass('sim-core-box', isLegacy && spike ? 'is-degraded' : 'is-healthy');
  setClass('sim-wire-out', isLegacy && spike ? 'is-degraded' : 'is-healthy');
  setClass('sim-ops-box', isLegacy && spike ? 'is-degraded' : 'is-healthy');

  // Dynamic SVG labels that accurately reflect Legacy vs Isolated architecture (zero stale labels!)
  const bus1Label = document.getElementById('sim-bus-1-label');
  const bus3Label = document.getElementById('sim-bus-3-label');
  const bus3Sub = document.getElementById('sim-bus-3-sub');
  const coreTitle = document.getElementById('sim-core-title');
  const coreSub = document.getElementById('sim-core-sub');
  const coreLine1 = document.getElementById('sim-core-line1');
  const coreLine2 = document.getElementById('sim-core-line2');
  const coreLine3 = document.getElementById('sim-core-line3');
  const opsLine1 = document.getElementById('sim-ops-line1');
  const opsLine2 = document.getElementById('sim-ops-line2');
  const opsLine3 = document.getElementById('sim-ops-line3');

  if (bus1Label) bus1Label.textContent = spike ? 'L4 Bus #01 (Spiking)' : 'L4 Bus #01 (Site A)';
  if (bus3Label) bus3Label.textContent = isLegacy ? 'Bus #03 (Site C)' : 'Multi-OEM Fleet';
  if (bus3Sub) bus3Sub.textContent = isLegacy ? 'Legacy Adapter' : '40+ Vehicle Models';
  if (coreTitle) coreTitle.textContent = isLegacy ? 'Legacy Shared Backend' : 'AWS Serverless Cloud Core';
  if (coreSub) {
    coreSub.textContent = isLegacy
      ? spike
        ? 'SHARED QUEUE BLOCKED · LOCKS'
        : 'Shared DB & Queue (4 Sites)'
      : spike
        ? 'BUS #01 ISOLATED · SHARDS OK'
        : 'Per-Vehicle Shards · 50 APIs';
  }
  if (coreLine1) coreLine1.textContent = isLegacy ? 'Single Shared Ingestion Queue' : 'Ingest: API GW · MQTT · DLQ';
  if (coreLine2) coreLine2.textContent = isLegacy ? 'Monolithic Relational Tables' : 'Compute: Lambda · Kafka · ECS';
  if (coreLine3) coreLine3.textContent = isLegacy ? 'No Per-Vehicle Isolation' : 'Data: DynamoDB (vehicle_id) · AppSync';
  if (opsLine1) opsLine1.textContent = isLegacy ? '4 Pilot Sites' : '1,000+ Staff';
  if (opsLine2) opsLine2.textContent = isLegacy ? 'OEM-Specific' : 'Unified Routing &';
  if (opsLine3) opsLine3.textContent = isLegacy ? 'Toolkits' : 'AI ($43K/veh/yr)';

  // Highlight selected SVG node matching active layer chip
  const layerToBox = { edge: 'sim-bus-3', ingest: 'sim-bus-1', aws: 'sim-core-box', operator: 'sim-ops-box' };
  ['sim-bus-1', 'sim-bus-2', 'sim-bus-3', 'sim-core-box', 'sim-ops-box'].forEach((id) => {
    document.getElementById(id)?.classList.toggle('is-selected', layerToBox[simSelectedLayer] === id);
  });

  // Live metrics
  const p99El = document.getElementById('sim-metric-p99');
  const sitesEl = document.getElementById('sim-metric-sites');
  const queryEl = document.getElementById('sim-metric-query');
  const pillEl = document.getElementById('sim-status-pill');

  if (p99El) {
    const val = isLegacy ? (spike ? '2,840 ms' : '310 ms') : spike ? '52 ms' : '48 ms';
    p99El.textContent = val;
    p99El.classList.toggle('is-warn', isLegacy && spike);
  }
  if (sitesEl) {
    sitesEl.textContent = isLegacy ? (spike ? 'Stalled (4 sites)' : '4 Live Sites') : '23 Live Sites';
    sitesEl.classList.toggle('is-warn', isLegacy && spike);
  }
  if (queryEl) {
    queryEl.textContent = isLegacy ? '100% Baseline' : '−90% Queries';
    queryEl.classList.toggle('is-warn', isLegacy && spike);
  }
  if (pillEl) {
    pillEl.classList.toggle('is-warn', isLegacy && spike);
    if (isLegacy && spike) {
      pillEl.textContent = 'CASCADING STALL · 1 VEHICLE BLOCKED FLEET';
    } else if (!isLegacy && spike) {
      pillEl.textContent = 'FAULT ISOLATED · 22 OTHER SITES UNAFFECTED';
    } else if (isLegacy) {
      pillEl.textContent = 'LEGACY SHARED PIPELINE · CLICK SPIKE TO TEST';
    } else {
      pillEl.textContent = 'ISOLATED SERVERLESS · NOMINAL';
    }
  }

  // Layer detail copy
  const layer = SIM_LAYERS[simSelectedLayer];
  const titleEl = document.getElementById('sim-inspector-title');
  const textEl = document.getElementById('sim-inspector-text');
  if (layer && titleEl && textEl) {
    titleEl.textContent = layer.title;
    textEl.textContent = layer.text;
  }
  document.querySelectorAll('[data-sim-layer]').forEach((btn) => {
    const active = btn.dataset.simLayer === simSelectedLayer;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function initSimulator() {
  document.querySelectorAll('[data-sim-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      simArchMode = btn.dataset.simMode;
      updateSimulatorUI();
    });
  });
  document.getElementById('sim-spike-btn')?.addEventListener('click', () => {
    simSpikeActive = !simSpikeActive;
    updateSimulatorUI();
  });
  document.querySelectorAll('[data-sim-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      simSelectedLayer = btn.dataset.simLayer;
      updateSimulatorUI();
    });
  });
  // Click directly on SVG boxes to inspect layers
  const boxLayerMap = {
    'sim-bus-1': 'ingest',
    'sim-bus-2': 'edge',
    'sim-bus-3': 'edge',
    'sim-core-box': 'aws',
    'sim-ops-box': 'operator',
  };
  Object.entries(boxLayerMap).forEach(([boxId, layerKey]) => {
    document.getElementById(boxId)?.addEventListener('click', () => {
      simSelectedLayer = layerKey;
      updateSimulatorUI();
    });
  });
  updateSimulatorUI();
}

function swapFade(el, updateFn) {
  if (!el) {
    updateFn();
    return;
  }
  el.classList.add('is-swapping');
  setTimeout(() => {
    updateFn();
    el.classList.remove('is-swapping');
  }, 90);
}

/* ==========================================================================
   WOW MODULE 2: Multi-OEM Protocol Normalizer (with Arrow Keys + Smooth Fade)
   ========================================================================== */
function initOemNormalizer() {
  const tabs = Array.from(document.querySelectorAll('[data-oem]'));
  const panel = document.getElementById('oem-panel');
  const srcLabel = document.getElementById('oem-source-label');
  const rawEl = document.getElementById('oem-raw-code');
  const canonEl = document.getElementById('oem-canonical-code');
  const noteEl = document.getElementById('oem-outcome-note');

  function selectOem(key, immediate = false) {
    const data = OEM_PAYLOADS[key];
    if (!data) return;
    tabs.forEach((t) => {
      const active = t.dataset.oem === key;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    const apply = () => {
      if (srcLabel) srcLabel.textContent = data.sourceLabel;
      if (rawEl) rawEl.textContent = data.raw;
      if (canonEl) canonEl.textContent = data.canonical;
      if (noteEl) noteEl.innerHTML = data.note;
    };
    if (immediate) apply();
    else swapFade(panel, apply);
  }

  tabs.forEach((t, idx) => {
    t.addEventListener('click', () => selectOem(t.dataset.oem));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        selectOem(next.dataset.oem);
      }
    });
  });
  selectOem('france', true);
}

/* ==========================================================================
   WOW MODULE 3: Architect x PM Decision Memos (with Arrow Keys + Smooth Fade)
   ========================================================================== */
function initDecisionMemos() {
  const tabs = Array.from(document.querySelectorAll('[data-memo]'));
  const panel = document.getElementById('memo-panel');
  const probEl = document.getElementById('memo-problem');
  const decEl = document.getElementById('memo-decision');
  const outEl = document.getElementById('memo-outcome');

  function selectMemo(key, immediate = false) {
    const data = DECISION_MEMOS[key];
    if (!data) return;
    tabs.forEach((t) => {
      const active = t.dataset.memo === key;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    const apply = () => {
      if (probEl) probEl.innerHTML = data.problem;
      if (decEl) decEl.innerHTML = data.decision;
      if (outEl) outEl.innerHTML = data.outcome;
    };
    if (immediate) apply();
    else swapFade(panel, apply);
  }

  tabs.forEach((t, idx) => {
    t.addEventListener('click', () => selectMemo(t.dataset.memo));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        selectMemo(next.dataset.memo);
      }
    });
  });
  selectMemo('ceo', true);
}

/* ==========================================================================
   Reveal, Scroll Spy & Mobile Drawer (with Backdrop + Escape Close)
   ========================================================================== */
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

  const setActive = (id) => {
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  };

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.getAttribute('id'));
      });
    },
    { rootMargin: '-28% 0px -52% 0px' }
  );
  sections.forEach((sec) => obs.observe(sec));

  window.addEventListener(
    'scroll',
    () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActive('contact');
      }
    },
    { passive: true }
  );
}

function initMobileDrawer() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    backdrop?.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (!open) btn.focus();
  };

  drawer.setAttribute('aria-hidden', 'true');
  btn.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
  backdrop?.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((item) => item.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem('ryota_portfolio_theme_v10');
    if (stored === 'light' || stored === 'dark') savedTheme = stored;
  } catch {}
  setTheme(savedTheme);

  const canvas = document.getElementById('scene3d-canvas');
  const captionEl = document.getElementById('scene-caption');
  sceneController = initScene3D(canvas, {
    onModeChange: (_mode, meta) => {
      if (captionEl && meta) {
        captionEl.textContent = meta.caption;
      }
    },
  });

  document.querySelectorAll('.scene-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchSceneMode(btn.dataset.scene));
  });

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  document.querySelectorAll('[data-detail]').forEach((trigger) => {
    trigger.addEventListener('click', () => openDetailSheet(trigger.dataset.detail));
  });

  document.getElementById('sheet-close-btn')?.addEventListener('click', closeDetailSheet);
  const detailModal = document.getElementById('detail-modal');
  detailModal?.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetailSheet();
  });

  // Keyboard trap inside Detail Modal + Escape close
  window.addEventListener('keydown', (e) => {
    if (!detailModal?.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeDetailSheet();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = getFocusable(detailModal);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  initSimulator();
  initOemNormalizer();
  initDecisionMemos();
  initReveal();
  initScrollSpy();
  initMobileDrawer();
});
