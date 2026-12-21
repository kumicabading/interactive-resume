/* ==========================================================================
   KUMIKO A. CABADING — INTERACTIVE LAVENDER BUBBLE RESUME
   script.js · Vanilla JavaScript (no libraries, no backend)
   --------------------------------------------------------------------------
   HOW TO EDIT YOUR INFORMATION
   • All resume content lives in RESUME_DATA below — edit the text there and
     the bubble labels, popup cards and lists update automatically.
   • Bubble sizes live in SIZE_WEIGHTS, glass colours in BASE_TINTS.
   • Bubble positions and drifting motion are generated in section 5.
   • Popup card markup is built by the render...() functions in section 8.
   ========================================================================== */
'use strict';

/* ==========================================================================
   1. RESUME CONTENT — 10 bubbles. Personal details and skill groups each get
   their own bubble; About Me, Education, Experience and Seminars stay grouped.
   ========================================================================== */
const RESUME_DATA = {
  /* ---------- PERSONAL DETAILS (01–04) ---------- */
  name: {
    title: 'Name',
    labelLines: ['Name'],
    eyebrow: 'Resume · 01',
    icon: 'user',
    kind: 'fact',
    factStyle: 'name',
    value: 'Kumiko A. Cabading'
  },
  age: {
    title: 'Age',
    labelLines: ['Age'],
    eyebrow: 'Resume · 02',
    icon: 'cake',
    kind: 'fact',
    factStyle: 'age',
    value: '20',
    sub: 'Years Old'
  },
  birthday: {
    title: 'Birthday',
    labelLines: ['Birthday'],
    eyebrow: 'Resume · 03',
    icon: 'calendar',
    kind: 'fact',
    factStyle: 'date',
    value: 'October 2, 2006'
  },
  residence: {
    title: 'Residence',
    labelLines: ['Residence'],
    eyebrow: 'Resume · 04',
    icon: 'pin',
    kind: 'fact',
    factStyle: 'place',
    value: 'Kassel Residences, Parañaque City'
  },

  /* ---------- ABOUT ME (05) ---------- */
  about: {
    title: 'About Me',
    labelLines: ['About', 'Me'],
    eyebrow: 'Resume · 05',
    icon: 'sparkles',
    kind: 'about',
    name: 'Kumiko A. Cabading',
    profileTag: 'Computer Engineering Student',
    intro:
      'I am a <strong>Bachelor of Science in Computer Engineering</strong> student at ' +
      '<strong>Polytechnic University of the Philippines – Parañaque City Campus</strong>.'
  },

  /* ---------- EDUCATION (06) — all levels grouped in one bubble ---------- */
  education: {
    title: 'Education',
    labelLines: ['Education'],
    eyebrow: 'Resume · 06',
    icon: 'cap',
    kind: 'education',
    items: [
      {
        level: 'Junior High School',
        school: 'Olivarez College',
        address: 'Dr. A. Santos Avenue (Sucat Road), San Dionisio, Parañaque City, Metro Manila, Philippines',
        date: '2018 – 2022',
        status: 'Junior High School Graduate'
      },
      {
        level: 'Senior High School',
        school: 'New Era University',
        address: 'No. 9 Central Avenue, New Era, Quezon City, Philippines 1107',
        date: '2022 – 2024',
        status: 'Senior High School Graduate'
      },
      {
        level: 'College',
        school: 'Polytechnic University of the Philippines - Parañaque City Campus',
        program: 'Bachelor of Science in Computer Engineering',
        address: 'Col. E. De Leon Street, Barangay Santo Niño, Parañaque City',
        date: '2024 – Present',
        status: 'Currently Studying',
        current: true
      }
    ]
  },

  /* ---------- EXPERIENCE (07) — internship, project & activities together ---------- */
  experience: {
    title: 'Experience',
    labelLines: ['Experience'],
    eyebrow: 'Resume · 07',
    icon: 'briefcase',
    kind: 'experience',
    internship: {
      role: 'Admin & MIS Internship (On-The-Job Training)',
      date: 'August – December 2026'
    },
    project: {
      label: 'Completed Project',
      title: 'ORDESK Website Project',
      badge: 'Completed',
      description: 'Completed ORDESK Website Project for their Administration Permits.'
    },
    activitiesLabel: 'Responsibilities and Activities',
    activities: [
      'Learned to extract Biometrics.',
      'CCTV Setup.',
      'DVR Setup.',
      'LAN Cable Crimping.',
      'Testing CCTV Cameras.',
      'Fixing CPU RAM.'
    ]
  },

  /* ---------- SEMINARS (08) — all five grouped in one bubble ---------- */
  seminars: {
    title: 'Seminars',
    labelLines: ['Seminars'],
    eyebrow: 'Resume · 08',
    icon: 'sparkles',
    kind: 'seminars',
    items: [
      { title: 'Arduino Workshop Participation', date: '' },
      { title: 'Code, Connect, Create!', date: 'January 2025' },
      { title: 'Unlocking the Future of Computer Engineering', date: 'April 2025' },
      { title: 'ArduInnovation', date: 'January 2026' },
      { title: 'Research Methodologies for Future Computer Engineers', date: 'June 2026' }
    ]
  },

  /* ---------- SOFT SKILLS (09) ---------- */
  softSkills: {
    title: 'Soft Skills',
    labelLines: ['Soft', 'Skills'],
    eyebrow: 'Resume · 09',
    icon: 'heart',
    kind: 'soft',
    items: [
      'Attentive',
      'Adaptability & Flexibility',
      'Active',
      'Time Management',
      'Communication Skills',
      'Customer Relationship',
      'Maintaining a Friendly & Positive Attitude'
    ]
  },

  /* ---------- TECHNICAL SKILLS (10) ---------- */
  technicalSkills: {
    title: 'Technical Skills',
    labelLines: ['Technical', 'Skills'],
    eyebrow: 'Resume · 10',
    icon: 'code',
    kind: 'technical',
    languages: ['Python', 'C', 'C++'],
    tools: [
      'Microsoft Office (Word, Excel, PowerPoint)',
      'Arduino IDE',
      'Visual Studio Code',
      'AutoCAD',
      'Canva',
      'Codex',
      'OpenCode'
    ]
  }
};

/* Order of the 10 bubbles on the main screen (also their keyboard Tab order) */
const SECTION_ORDER = [
  'name', 'age', 'birthday', 'residence',
  'about', 'education', 'experience', 'seminars',
  'softSkills', 'technicalSkills'
];

/* ==========================================================================
   2. SVG ICONS (inline, so there are no external icon libraries)
   ========================================================================== */
const ICONS = {
  user:
    '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.7-3.7 3.4-5.6 7.2-5.6s6.5 1.9 7.2 5.6"/>',
  idCard:
    '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.6" cy="11" r="1.7"/><path d="M5.8 15.8c.4-1.4 1.5-2.1 2.8-2.1s2.4.7 2.8 2.1"/><path d="M14 10.2h4"/><path d="M14 14h3"/>',
  cake:
    '<path d="M4 20h16"/><path d="M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"/><path d="M5 16c1.5 1.4 3 1.4 4.5 0s3-1.4 4.5 0 3 1.4 5 0"/><path d="M12 8V6"/><path d="M12 3.2c.9.9.9 1.9 0 2.6-.9-.7-.9-1.7 0-2.6Z"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3 10h18"/>',
  pin:
    '<path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  sparkles:
    '<path d="m12 3 1.9 5.4L19 10l-5.1 1.6L12 17l-1.9-5.4L5 10l5.1-1.6L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  school:
    '<path d="M3 21h18"/><path d="M5 21V8.5L12 4l7 4.5V21"/><path d="M9.5 21v-6h5v6"/><path d="M9 11h.01"/><path d="M15 11h.01"/>',
  cap:
    '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5"/><path d="M22 9v5"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7"/><path d="M3 12h18"/>',
  project:
    '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><path d="M7 6.5h.01"/><path d="M10 6.5h.01"/><path d="m9.5 13-2 2 2 2"/><path d="m14.5 13 2 2-2 2"/>',
  tools:
    '<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2l-5.7 5.7 3 3 5.7-5.7a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.5-2.5 2.1-3.1Z"/>',
  wrench:
    '<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2l-5.7 5.7 3 3 5.7-5.7a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.5-2.5 2.1-3.1Z"/>',
  chip:
    '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/><path d="M10.5 12h3"/>',
  code:
    '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m13.5 5-3 14"/>',
  connect:
    '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  key:
    '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8"/><path d="m16 7 3 3"/><path d="m13 10 3 3"/>',
  bulb:
    '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z"/>',
  book:
    '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/>',
  heart:
    '<path d="M12 20s-7-4.4-7-9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7 3.4C19 15.6 12 20 12 20Z"/>',
  presentation:
    '<rect x="3" y="4" width="18" height="12" rx="2.2"/><path d="M8 20h8"/><path d="M12 16v4"/><path d="m8.2 11.4 2.3-2.4 2 1.7 3.3-3.4"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 6.8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>'
};

/** Build an inline SVG string from the ICONS map. */
function svgIcon(name) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONS[name] || '') +
    '</svg>'
  );
}

/* ==========================================================================
   3. SMALL HELPERS, DOM REFERENCES & APPLICATION STATE
   ========================================================================== */
const $ = (selector) => document.querySelector(selector);
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const rand = (min, max) => Math.random() * (max - min) + min;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const welcomeScreen = $('#welcomeScreen');
const mainScreen = $('#mainScreen');
const exploreBtn = $('#exploreBtn');
const homeBtn = $('#homeBtn');
const resetBtn = $('#resetBtn');
const bubbleField = $('#bubbleField');
const soundToggle = $('#soundToggle');
const soundState = $('#soundState');
const dustLayer = $('#dustLayer');
const sceneBubbleLayer = $('#sceneBubbles');

const modal = $('#modal');
const modalBackdrop = $('#modalBackdrop');
const modalCard = $('#modalCard');
const modalClose = $('#modalClose');
const modalIcon = $('#modalIcon');
const modalEyebrow = $('#modalEyebrow');
const modalTitle = $('#modalTitle');
const modalBody = $('#modalBody');
const burstLayer = $('#burstLayer');
const liveRegion = $('#liveRegion');

/* Application state */
let currentScreen = 'welcome';     // 'welcome' | 'main'
let layoutIndex = 0;               // cycles through the 3 constellation variants
let currentMode = 'wide';          // 'wide' | 'compact' | 'tall'
let modalOpen = false;
let isPopping = false;             // true while a bubble is bursting
let isRearranging = false;         // true while Reset Bubbles animates
let lastPoppedSection = null;
let soundEnabled = true;
let resizeFrame = null;
let announceTimer = null;

/* ==========================================================================
   4. ANIMATED LAVENDER BACKGROUND — dust, stars & tiny drifting bubbles
   ========================================================================== */
function createBackgroundDust() {
  if (!dustLayer) return;
  const compact = window.innerWidth < 700;
  const dotCount = compact ? 20 : 36;
  const starCount = compact ? 6 : 10;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement('span');
    dot.className = 'dust';
    dot.style.setProperty('--x', rand(2, 98).toFixed(2) + '%');
    dot.style.setProperty('--y', rand(4, 96).toFixed(2) + '%');
    dot.style.setProperty('--size', rand(2.5, 5.5).toFixed(1) + 'px');
    dot.style.setProperty('--dur', rand(14, 26).toFixed(1) + 's');
    dot.style.setProperty('--delay', (-rand(0, 24)).toFixed(1) + 's');
    dot.style.setProperty('--drift-x', rand(-34, 34).toFixed(0) + 'px');
    dot.style.setProperty('--drift-y', (-rand(40, 110)).toFixed(0) + 'px');
    dot.style.setProperty('--alpha', rand(0.35, 0.8).toFixed(2));
    fragment.appendChild(dot);
  }

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('span');
    star.className = 'dust dust--star';
    star.textContent = i % 2 === 0 ? '✦' : '✧';
    star.style.setProperty('--x', rand(4, 95).toFixed(2) + '%');
    star.style.setProperty('--y', rand(5, 92).toFixed(2) + '%');
    star.style.setProperty('--size', rand(2.2, 4.2).toFixed(1) + 'px');
    star.style.setProperty('--dur', rand(4, 8).toFixed(1) + 's');
    star.style.setProperty('--delay', (-rand(0, 8)).toFixed(1) + 's');
    star.style.setProperty('--drift-x', rand(-10, 10).toFixed(0) + 'px');
    star.style.setProperty('--drift-y', rand(-14, 8).toFixed(0) + 'px');
    star.style.setProperty('--alpha', rand(0.55, 0.95).toFixed(2));
    fragment.appendChild(star);
  }

  dustLayer.appendChild(fragment);
}

/** Small decorative glass bubbles that drift slowly behind the resume bubbles. */
function createSceneBubbles() {
  if (!sceneBubbleLayer) return;
  const compact = window.innerWidth < 700;
  const count = compact ? 10 : 18;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const bubble = document.createElement('span');
    bubble.className = 'scene-bubble scene-bubble--' + (i % 3 === 0 ? 'violet' : i % 3 === 1 ? 'lilac' : 'pearl');
    bubble.style.setProperty('--x', rand(2, 95).toFixed(2) + '%');
    bubble.style.setProperty('--y', rand(4, 92).toFixed(2) + '%');
    bubble.style.setProperty('--s', rand(compact ? 8 : 12, compact ? 26 : 46).toFixed(1) + 'px');
    bubble.style.setProperty('--dur', rand(15, 30).toFixed(1) + 's');
    bubble.style.setProperty('--delay', (-rand(0, 28)).toFixed(1) + 's');
    bubble.style.setProperty('--dx', rand(-46, 46).toFixed(0) + 'px');
    bubble.style.setProperty('--dy', rand(-64, -14).toFixed(0) + 'px');
    bubble.style.setProperty('--alpha', rand(0.34, 0.72).toFixed(2));
    fragment.appendChild(bubble);
  }

  sceneBubbleLayer.appendChild(fragment);
}

/* ==========================================================================
   5. BUBBLE CONSTELLATION, GLASS TINTS & FREE-FLOATING MOTION
   --------------------------------------------------------------------------
   The 10 starting positions are generated as a golden-angle "lavender
   universe": About Me sits at the centre while the other 9 bubbles spiral
   outwards on a soft elliptical orbit. A tiny deterministic relaxation
   guarantees that no two bubbles ever start on top of each other.

   Once they appear, every bubble becomes a free-floating body (section 5b):
   • it drifts across the WHOLE bubble field in its own direction and speed
   • smaller bubbles travel a little faster than bigger ones
   • gentle curved, random-looking paths (slow turn + two soft wobbles)
   • soft bouncing off the field edges, with a tiny jelly pulse
   • gentle collision avoidance so bubbles never overlap heavily
   • subtle rotation + breathing on some bubbles
   • the motion never stops (constant cruising speed, no friction)
   • Reset Bubbles cycles 3 starting formations + fresh glass tints/paths.
   ========================================================================== */
const BUBBLE_COUNT = SECTION_ORDER.length;
const LAYOUT_VARIANTS = 3;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const MOTION_TAU = Math.PI * 2;

/* Size multipliers — important bubbles are slightly bigger. Average ≈ 1. */
const SIZE_WEIGHTS = {
  name: 1.04,
  age: 0.86,
  birthday: 0.92,
  residence: 0.98,
  about: 1.14,
  education: 1.26,
  experience: 1.14,
  seminars: 1.1,
  softSkills: 1.08,
  technicalSkills: 1.12
};

/* Lavender glass shades, rotated on Reset for a fresh but cohesive look. */
const BASE_TINTS = [
  'pearl', 'frost', 'orchid', 'lilac',
  'pearl', 'royal', 'violet', 'frost',
  'lilac', 'royal'
];

/** Stable pseudo-random 0–1 for deterministic jitter (no Math.random needed). */
function hash01(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Choose the layout mode for the current bubble field shape.
 *   wide    → desktop / laptop / tablet landscape
 *   compact → short landscape screens (phones on their side)
 *   tall    → tablet & phone portrait
 */
function getLayoutMode(width, height) {
  const isLandscapeShape = width / height >= 1.45;
  if (isLandscapeShape && height < 430 && width >= 540) return 'compact';
  if (isLandscapeShape && width >= 760) return 'wide';
  return 'tall';
}

/** Base bubble diameter unit, screen edge margin and starting gap for a field. */
function getGeometry(mode, width, height) {
  let unit = Math.sqrt((width * height) / BUBBLE_COUNT);
  if (mode === 'wide') unit *= 0.5;
  else if (mode === 'compact') unit *= 0.64;
  else unit *= 0.65;

  /* Never shrink below a comfortable tap target (smallest bubble = 0.86 unit),
     and never grow so big that the free-floating bubbles have no room to roam. */
  unit = Math.max(unit, 54);
  if (mode === 'wide') unit = Math.min(unit, 150);
  else if (mode === 'compact') unit = Math.min(unit, 112);
  else unit = Math.min(unit, 134);

  const edge = mode === 'tall' ? 5 : 6;
  const gap = clamp(unit * 0.08, 4, 11);
  return { unit, edge, gap };
}

/** Push overlapping circles apart (position-based relaxation, keeps centre calm). */
function relaxLayout(items, width, height, edge, gap, maxIterations) {
  for (let iteration = 0; iteration < maxIterations; iteration++) {
    let moved = false;

    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDistance = a.r + b.r + gap;
        const distSq = dx * dx + dy * dy;

        if (distSq < minDistance * minDistance) {
          const dist = Math.sqrt(distSq) || 0.001;
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = minDistance - dist;
          const weightA = a.id === 'about' ? 0.3 : 1;
          const weightB = b.id === 'about' ? 0.3 : 1;
          const total = weightA + weightB;

          a.x -= nx * overlap * (weightA / total);
          a.y -= ny * overlap * (weightA / total);
          b.x += nx * overlap * (weightB / total);
          b.y += ny * overlap * (weightB / total);
          moved = true;
        }
      }
    }

    items.forEach((item) => {
      item.x = clamp(item.x, item.r + edge, Math.max(item.r + edge, width - item.r - edge));
      item.y = clamp(item.y, item.r + edge, Math.max(item.r + edge, height - item.r - edge));
    });

    if (!moved) break;
  }
}

/** Count still-overlapping pairs after relaxation. */
function countLayoutOverlaps(items, gap) {
  let count = 0;
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i];
      const b = items[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      if (Math.hypot(dx, dy) < a.r + b.r + gap - 0.6) count++;
    }
  }
  return count;
}

/**
 * Build anchor positions + diameters for every bubble.
 * @returns {{mode:string,width:number,height:number,unit:number,edge:number,gap:number,specs:Array}}
 */
function computeLayout(mode, width, height, variant) {
  const { unit, edge, gap } = getGeometry(mode, width, height);
  const cx = width / 2;
  const cy = height / 2;
  const variantIndex = ((variant % LAYOUT_VARIANTS) + LAYOUT_VARIANTS) % LAYOUT_VARIANTS;

  /* Orbit radii leave room for the biggest possible bubble at the edge. */
  const orbitX = Math.max(10, width / 2 - edge - unit * 0.59);
  const orbitY = Math.max(10, height / 2 - edge - unit * 0.59);

  const outerIds = SECTION_ORDER.filter((id) => id !== 'about');
  const outerCount = outerIds.length;
  const shift = variantIndex * 6;
  const direction = variantIndex === 1 ? -1 : 1;
  const startAngle = 0.55 + variantIndex * 0.42;
  const items = [];

  outerIds.forEach((_, k) => {
    const id = outerIds[(k + shift) % outerCount];
    const diameter = Math.round(unit * SIZE_WEIGHTS[id]);
    const r = diameter / 2;
    const rho = Math.sqrt((k + 0.9) / (outerCount + 0.4));
    const angle = startAngle + direction * k * GOLDEN_ANGLE;

    /* Tiny deterministic jitter keeps the spiral organic instead of mathematical. */
    const jitterX = (hash01(variantIndex * 97 + k * 13 + 1) - 0.5) * 0.07 * orbitX;
    const jitterY = (hash01(variantIndex * 89 + k * 29 + 7) - 0.5) * 0.07 * orbitY;
    const minX = r + edge;
    const maxX = Math.max(minX, width - r - edge);
    const minY = r + edge;
    const maxY = Math.max(minY, height - r - edge);

    items.push({
      id,
      diameter,
      r,
      x: clamp(cx + orbitX * rho * Math.cos(angle) + jitterX, minX, maxX),
      y: clamp(cy + orbitY * rho * Math.sin(angle) + jitterY, minY, maxY)
    });
  });

  /* About Me is the heart of the constellation. */
  {
    const diameter = Math.round(unit * SIZE_WEIGHTS.about);
    items.push({ id: 'about', diameter, r: diameter / 2, x: cx, y: cy });
  }

  /* Relax until no two bubbles touch, then softly retry if a tiny screen is tight. */
  relaxLayout(items, width, height, edge, gap, 1400);
  if (countLayoutOverlaps(items, gap) > 0) {
    relaxLayout(items, width, height, edge, Math.max(2, gap * 0.35), 900);
  }

  const byId = new Map(items.map((item) => [item.id, item]));
  const specs = SECTION_ORDER.map((id) => {
    const item = byId.get(id);
    return { id, diameter: item.diameter, x: item.x, y: item.y };
  });

  return { mode, width, height, unit, edge, gap, specs };
}

/* --------------------------------------------------------------------------
   5b. Free-floating motion engine (requestAnimationFrame)
   --------------------------------------------------------------------------
   Every bubble is a little "soap bubble" with a constant cruising speed and
   a slowly turning heading. The heading is nudged by two sine waves, which
   produces smooth, random-looking loops and arcs that explore the entire
   field. There is no friction and no anchor spring, so a bubble never
   settles down — it keeps gliding until it is popped or the page is hidden.
   -------------------------------------------------------------------------- */
let motionBubbles = [];       // active physics bodies (one per bubble slot)
let motionRaf = null;
let motionLast = 0;
let motionTime = 0;
let motionBounds = null;      // { width, height, edge, pad, mode }

/** Keep the cached velocity vector in sync with a body's heading + speed. */
function syncVelocity(body) {
  body.vx = Math.cos(body.heading) * body.speed;
  body.vy = Math.sin(body.heading) * body.speed;
}

/** Build one free-floating bubble: personal speed, heading, curves & sparkle. */
function createMotionBody(spec, mode, unit) {
  const wide = mode === 'wide';
  const small = !wide;
  const radius = spec.diameter / 2;

  /* Smaller bubbles cruise a little faster than the big ones. Brisk so the
     bouncing is easy to see as they travel across the whole field. */
  const sizeFactor = Math.pow((unit / 2) / Math.max(8, radius), 0.62);
  const baseSpeed = clamp(unit * 0.55, 40, 96);
  const speed = baseSpeed * sizeFactor * rand(0.82, 1.3);

  /* Mostly straight paths with a gentle curve — the movement comes from the
     bounces off walls and other bubbles rather than from tight wandering. */
  const heading = rand(0, MOTION_TAU);
  const turnSign = Math.random() < 0.5 ? -1 : 1;
  const spin = turnSign * rand(0.008, 0.04);
  const wobbleA = rand(0.02, 0.08);
  const wobbleB = rand(0.01, 0.05);
  const wobbleWA = rand(0.16, 0.32);
  const wobbleWB = wobbleWA * rand(1.7, 2.6);
  const rotates = Math.random() < 0.68;

  return {
    id: spec.id,
    slot: null,
    floatEl: null,
    r: radius,
    ax: spec.x,          // starting anchor (used for the reduced-motion snap)
    ay: spec.y,
    x: spec.x,
    y: spec.y,
    heading,
    speed,
    vx: Math.cos(heading) * speed,
    vy: Math.sin(heading) * speed,
    spin,
    wobbleA,
    wobbleB,
    wobbleWA,
    wobbleWB,
    wobblePA: rand(0, MOTION_TAU),
    wobblePB: rand(0, MOTION_TAU),
    bounceTime: -10,
    rotAmp: rotates ? rand(2, 5.5) * (small ? 0.8 : 1) : 0,
    rotW: rand(0.32, 0.75),
    rotP: rand(0, MOTION_TAU),
    scaleAmp: rand(0.01, 0.022),
    scaleW: rand(0.6, 1.2),
    scaleP: rand(0, MOTION_TAU),
    popped: false
  };
}

/** Write a bubble's current position, rotation, breathing & bounce to the DOM. */
function paintMotionBody(body, time) {
  if (!body.floatEl) return;
  const dx = body.x - body.ax;
  const dy = body.y - body.ay;
  const angle = body.rotAmp ? body.rotAmp * Math.sin(body.rotW * time + body.rotP) : 0;
  const breathe = body.scaleAmp * Math.sin(body.scaleW * time + body.scaleP);
  const sinceBounce = time - body.bounceTime;
  const bounce =
    sinceBounce >= 0 && sinceBounce < 0.8
      ? 0.12 * Math.exp(-4.6 * sinceBounce) * Math.cos(sinceBounce * 13)
      : 0;
  /* Squash-and-stretch makes every impact read as a real bounce. */
  const scaleX = (1 + breathe) * (1 + bounce * 0.85);
  const scaleY = (1 + breathe) * (1 - bounce * 0.7);
  body.floatEl.style.transform =
    'translate3d(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px, 0) rotate(' +
    angle.toFixed(2) + 'deg) scaleX(' + scaleX.toFixed(4) + ') scaleY(' + scaleY.toFixed(4) + ')';
}

/** Limits for a bubble centre inside the visible field. */
function getBodyLimits(body) {
  const { width, height, edge } = motionBounds;
  /* Gentle rotation and the bounce "jelly" pulse make the square hit-box
     slightly larger than the resting circle, so keep a small breathing room
     at the walls to guarantee the whole bubble always stays on screen. */
  const wiggle = body.r * (body.rotAmp ? 0.14 : 0.09);
  const keep = body.r + edge + wiggle;
  return {
    minX: Math.min(keep, width / 2),
    maxX: Math.max(width - keep, width / 2),
    minY: Math.min(keep, height / 2),
    maxY: Math.max(height - keep, height / 2)
  };
}

/**
 * Reflect a body off a wall (normal points back into the field), then steer
 * it gently inwards. The inward nudge stops bubbles from "skipping" along the
 * same wall for a long time, so every bubble truly roams the whole field.
 */
function bounceOffWall(body, nx, ny) {
  const dot = body.vx * nx + body.vy * ny;
  if (dot < 0) {
    body.vx -= 2 * dot * nx;
    body.vy -= 2 * dot * ny;
  }
  const steer = rand(0.85, 1.75) * body.speed;
  body.vx += nx * steer;
  body.vy += ny * steer;
  const len = Math.hypot(body.vx, body.vy) || 1;
  body.vx = (body.vx / len) * body.speed;
  body.vy = (body.vy / len) * body.speed;
}

/**
 * Bounce a body off the field edges. The velocity is reflected across the
 * wall normal and steered smoothly inwards, then a small jelly pulse plays.
 */
function bounceBody(body, time) {
  if (!motionBounds) return;
  const { minX, maxX, minY, maxY } = getBodyLimits(body);
  let bounced = false;

  if (body.x < minX) {
    body.x = minX;
    bounceOffWall(body, 1, 0);
    bounced = true;
  } else if (body.x > maxX) {
    body.x = maxX;
    bounceOffWall(body, -1, 0);
    bounced = true;
  }

  if (body.y < minY) {
    body.y = minY;
    bounceOffWall(body, 0, 1);
    bounced = true;
  } else if (body.y > maxY) {
    body.y = maxY;
    bounceOffWall(body, 0, -1);
    bounced = true;
  }

  if (bounced) {
    body.heading = Math.atan2(body.vy, body.vx);
    if (time - body.bounceTime > 0.25) body.bounceTime = time;
  }
  syncVelocity(body);
}

/** Advance the whole lavender universe by one small time step. */
function updateMotion(dt) {
  if (!motionBounds || !motionBubbles.length) return;
  const t = motionTime;
  const count = motionBubbles.length;
  const pad = motionBounds.pad;

  /* 1 — Glide every bubble along its own curving path. */
  for (let i = 0; i < count; i++) {
    const b = motionBubbles[i];
    if (b.popped) continue;

    b.heading +=
      (b.spin +
        b.wobbleA * Math.sin(b.wobbleWA * t + b.wobblePA) +
        b.wobbleB * Math.sin(b.wobbleWB * t + b.wobblePB)) * dt;
    syncVelocity(b);
    b.x += b.vx * dt;
    b.y += b.vy * dt;

    /* 2 — Bounce softly off the edges of the visible field. */
    bounceBody(b, t);
  }

  /* 3 — Soft bubble-to-bubble collisions: separate, then deflect gently. */
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < count; i++) {
      const a = motionBubbles[i];
      if (a.popped) continue;

      for (let j = i + 1; j < count; j++) {
        const b = motionBubbles[j];
        if (b.popped) continue;

        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const minDistance = a.r + b.r + pad;
        const distSq = dx * dx + dy * dy;

        if (distSq < minDistance * minDistance) {
          const dist = Math.sqrt(distSq);
          let nx;
          let ny;
          if (dist < 0.001) {
            const fallbackAngle = (i * 2.399 + j * 1.618) % MOTION_TAU;
            nx = Math.cos(fallbackAngle);
            ny = Math.sin(fallbackAngle);
            dx = nx;
            dy = ny;
          } else {
            nx = dx / dist;
            ny = dy / dist;
          }

          /* Positional separation: each bubble yields half of the overlap. */
          const overlap = minDistance - (dist < 0.001 ? 0 : dist);
          const push = overlap * 0.5;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;

          /* Glancing rebound: bounce the approaching part of their motion. */
          const relativeVelocity = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (relativeVelocity < 0) {
            const impulse = -(1 + 0.98) * relativeVelocity * 0.5;
            a.vx -= nx * impulse;
            a.vy -= ny * impulse;
            b.vx += nx * impulse;
            b.vy += ny * impulse;

            /* Each bubble keeps its own cruising speed — only the direction
               changes — so collisions can never bring a bubble to a halt. */
            a.heading = Math.atan2(a.vy, a.vx);
            b.heading = Math.atan2(b.vy, b.vx);
            syncVelocity(a);
            syncVelocity(b);
            if (pass === 0) {
              if (t - a.bounceTime > 0.25) a.bounceTime = t;
              if (t - b.bounceTime > 0.25) b.bounceTime = t;
            }
          }
        }
      }
    }

    for (let i = 0; i < count; i++) {
      const b = motionBubbles[i];
      if (!b.popped) bounceBody(b, t);
    }
  }

  /* 4 — Paint the transforms. */
  for (let i = 0; i < count; i++) {
    const b = motionBubbles[i];
    if (!b.popped) paintMotionBody(b, t);
  }
}

function stopMotion() {
  if (motionRaf !== null) {
    cancelAnimationFrame(motionRaf);
    motionRaf = null;
  }
}

function motionStep(now) {
  motionRaf = null;
  if (
    currentScreen !== 'main' ||
    modalOpen ||
    isRearranging ||
    prefersReducedMotion() ||
    !motionBubbles.length
  ) {
    return;
  }

  const dt = clamp((now - motionLast) / 1000, 0, 0.034);
  motionLast = now;
  motionTime += dt;
  updateMotion(dt);
  motionRaf = requestAnimationFrame(motionStep);
}

function startMotion() {
  if (motionRaf !== null) return;
  if (currentScreen !== 'main' || modalOpen || isRearranging) return;
  if (prefersReducedMotion() || !motionBubbles.length) return;
  motionLast = performance.now();
  motionRaf = requestAnimationFrame(motionStep);
}

/** Put every bubble back on its anchor (used for reduced-motion preference). */
function snapBubblesToAnchors() {
  motionBubbles.forEach((body) => {
    body.x = body.ax;
    body.y = body.ay;
    body.vx = 0;
    body.vy = 0;
    if (body.floatEl) body.floatEl.style.transform = 'translate3d(0px, 0px, 0)';
  });
}

/* ==========================================================================
   6. LABEL FITTING & BUBBLE LIFECYCLE (spawn, resize, respawn)
   --------------------------------------------------------------------------
   Bubble labels are auto-fitted with real DOM measurements so every word
   stays inside its sphere on every screen size. If a bubble is small, its
   decorative icon gracefully steps aside to give the label more room, and
   very long labels can switch to a compact wording.
   ========================================================================== */
function applyLabelLines(labelEl, lines) {
  labelEl.innerHTML = lines.map((line) => '<span>' + line + '</span>').join('');
}

function measureLabelFont(slot, hasIcon) {
  const diameter = parseFloat(slot.style.getPropertyValue('--size')) || 80;
  const content = slot.querySelector('.bubble__content');
  const label = slot.querySelector('.bubble__label');
  const icon = slot.querySelector('.bubble__icon');
  slot.dataset.icon = hasIcon ? 'on' : 'off';

  const contentStyle = getComputedStyle(content);
  const gap = hasIcon ? (parseFloat(contentStyle.rowGap) || parseFloat(contentStyle.gap) || 0) : 0;
  const iconHeight = hasIcon ? icon.offsetHeight : 0;
  const availableWidth = diameter * (hasIcon ? 0.82 : 0.88);
  const availableHeight = diameter * 0.8 - iconHeight - gap;
  const spans = Array.from(label.children);
  const lineCount = Math.max(1, spans.length);
  const lineHeightFactor = lineCount > 1 ? 1.27 : 1.2;

  const fits = (fontSize) => {
    label.style.fontSize = fontSize.toFixed(2) + 'px';
    let widest = 0;
    for (let i = 0; i < spans.length; i++) widest = Math.max(widest, spans[i].offsetWidth);
    const height = lineCount * fontSize * lineHeightFactor;
    return widest <= availableWidth + 0.5 && height <= availableHeight + 0.5;
  };

  const minFont = 6;
  const maxFont = Math.min(22, diameter * 0.16);
  if (fits(maxFont)) return maxFont;
  if (!fits(minFont)) return minFont;

  let low = minFont;
  let high = maxFont;
  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    if (fits(mid)) low = mid;
    else high = mid;
  }
  return low;
}

/** Pick the largest readable label layout for one bubble slot. */
function fitBubbleLabel(slot) {
  const data = RESUME_DATA[slot.dataset.section];
  const label = slot.querySelector('.bubble__label');
  if (!data || !label) return;

  const diameter = parseFloat(slot.style.getPropertyValue('--size')) || 80;
  const fullLines = data.labelLines;
  const shortLines = data.shortLines || null;
  const iconThreshold = Math.max(9.5, diameter * 0.085);

  const evaluate = (lines, icon) => {
    applyLabelLines(label, lines);
    return { lines, icon, fs: measureLabelFont(slot, icon) };
  };

  let result = evaluate(fullLines, true);

  /* If the icon squeezes the label too small, let the words breathe without it. */
  if (result.fs < iconThreshold) {
    const withoutIcon = evaluate(fullLines, false);
    if (withoutIcon.fs > result.fs + 0.25) result = withoutIcon;
  }

  /* Still small? Try the compact wording (e.g. "Prog. Languages"). */
  if (result.fs < 11.2 && shortLines) {
    let shortResult = evaluate(shortLines, true);
    if (shortResult.fs < iconThreshold) {
      const shortNoIcon = evaluate(shortLines, false);
      if (shortNoIcon.fs > shortResult.fs + 0.25) shortResult = shortNoIcon;
    }
    if (shortResult.fs > result.fs + 0.35) result = shortResult;
  }

  applyLabelLines(label, result.lines);
  const finalFont = measureLabelFont(slot, result.icon);
  label.style.fontSize = finalFont.toFixed(2) + 'px';
  slot.dataset.icon = result.icon ? 'on' : 'off';
  slot.dataset.mini = diameter < 60 ? 'true' : 'false';
  slot.dataset.labelMode = shortLines && result.lines === shortLines ? 'short' : 'full';
  slot.style.setProperty('--label-fs', finalFont.toFixed(2) + 'px');
}

function fitAllBubbleLabels() {
  const slots = bubbleField.querySelectorAll('.bubble-slot');
  for (let i = 0; i < slots.length; i++) fitBubbleLabel(slots[i]);
}

/** Create the 15 interactive glass bubbles for the current field shape. */
function respawnBubbles({ stagger = 50 } = {}) {
  const rect = bubbleField.getBoundingClientRect();
  if (rect.width < 20 || rect.height < 20) return;

  stopMotion();
  motionTime = 0;
  currentMode = getLayoutMode(rect.width, rect.height);
  const layout = computeLayout(currentMode, rect.width, rect.height, layoutIndex);
  const tintShift = layoutIndex * 5;

  motionBounds = {
    width: layout.width,
    height: layout.height,
    edge: layout.edge,
    pad: layout.gap,
    mode: currentMode
  };

  bubbleField.innerHTML = '';
  motionBubbles = [];
  const fragment = document.createDocumentFragment();

  layout.specs.forEach((spec, index) => {
    const data = RESUME_DATA[spec.id];
    const tint = BASE_TINTS[(index + tintShift) % BUBBLE_COUNT];
    const body = createMotionBody(spec, currentMode, layout.unit);

    const slot = document.createElement('div');
    slot.className = 'bubble-slot is-entering';
    slot.dataset.section = spec.id;
    slot.dataset.mode = currentMode;
    slot.style.left = spec.x.toFixed(1) + 'px';
    slot.style.top = spec.y.toFixed(1) + 'px';
    slot.style.setProperty('--size', spec.diameter + 'px');
    slot.style.setProperty('--enter-delay', index * stagger + 'ms');
    slot.innerHTML =
      '<div class="bubble-float">' +
        '<button class="bubble bubble--' + tint + '" type="button" data-section="' + spec.id + '" aria-label="Open ' + data.title + '">' +
          '<span class="bubble__content">' +
            '<span class="bubble__icon" aria-hidden="true">' + svgIcon(data.icon) + '</span>' +
            '<span class="bubble__label" aria-hidden="true"></span>' +
          '</span>' +
          '<span class="bubble__spark" aria-hidden="true">✦</span>' +
        '</button>' +
      '</div>';

    body.slot = slot;
    body.floatEl = slot.querySelector('.bubble-float');
    motionBubbles.push(body);
    fragment.appendChild(slot);
  });

  bubbleField.appendChild(fragment);
  bubbleField.dataset.layout = currentMode;
  fitAllBubbleLabels();
  startMotion();
}

/** Reposition existing bubbles after a same-mode resize (no respawn flicker). */
function repositionBubbles() {
  const slots = bubbleField.querySelectorAll('.bubble-slot');
  if (!slots.length) return;

  const rect = bubbleField.getBoundingClientRect();
  if (rect.width < 20 || rect.height < 20) return;

  const mode = getLayoutMode(rect.width, rect.height);
  const layout = computeLayout(mode, rect.width, rect.height, layoutIndex);
  const specById = new Map(layout.specs.map((spec) => [spec.id, spec]));
  const bodyById = new Map(motionBubbles.map((body) => [body.id, body]));

  currentMode = mode;
  motionBounds = {
    width: layout.width,
    height: layout.height,
    edge: layout.edge,
    pad: layout.gap,
    mode
  };

  const reduced = prefersReducedMotion();
  slots.forEach((slot) => {
    const spec = specById.get(slot.dataset.section);
    if (!spec) return;
    slot.style.left = spec.x.toFixed(1) + 'px';
    slot.style.top = spec.y.toFixed(1) + 'px';
    slot.style.setProperty('--size', spec.diameter + 'px');
    slot.dataset.mode = mode;

    const body = bodyById.get(slot.dataset.section);
    if (body) {
      body.ax = spec.x;
      body.ay = spec.y;
      body.r = spec.diameter / 2;
      body.x = clamp(body.x, body.r + layout.edge, Math.max(body.r + layout.edge, layout.width - body.r - layout.edge));
      body.y = clamp(body.y, body.r + layout.edge, Math.max(body.r + layout.edge, layout.height - body.r - layout.edge));
      syncVelocity(body);
      if (reduced) {
        body.x = spec.x;
        body.y = spec.y;
        if (body.floatEl) body.floatEl.style.transform = 'translate3d(0px, 0px, 0)';
      }
    }
  });

  bubbleField.dataset.layout = mode;
  fitAllBubbleLabels();
  if (!modalOpen) startMotion();
}

function scheduleResize() {
  if (resizeFrame) cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = null;

    const rect = bubbleField.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    /* If the screen shape changed (e.g. rotation), respawn with the right layout. */
    const nextMode = getLayoutMode(rect.width, rect.height);
    const hasBubbles = bubbleField.querySelector('.bubble-slot');

    if (hasBubbles && nextMode !== currentMode && !modalOpen && !isPopping && !isRearranging) {
      respawnBubbles({ stagger: 28 });
    } else if (hasBubbles) {
      repositionBubbles();
    }
  });
}

/* ==========================================================================
   7. BUBBLE POP PARTICLES (glowing purple dust, stars, rings & flash)
   ========================================================================== */
const PARTICLE_COLORS = ['#b078ff', '#d8bcff', '#8a4ff0', '#a361ff', '#e8d4ff', '#c79cff'];

function createBubbleBurst(x, y, bubbleSize) {
  if (prefersReducedMotion()) return;

  const fragment = document.createDocumentFragment();
  const radius = bubbleSize / 2;

  /* Soft flash at the centre of the pop */
  const flash = document.createElement('span');
  flash.className = 'burst-flash';
  flash.style.setProperty('--x', x.toFixed(1) + 'px');
  flash.style.setProperty('--y', y.toFixed(1) + 'px');
  flash.style.setProperty('--size', Math.round(bubbleSize * 1.2) + 'px');
  fragment.appendChild(flash);

  /* Two quick shockwave rings */
  [0, 0.07].forEach((delay, i) => {
    const ring = document.createElement('span');
    ring.className = 'burst-ring';
    ring.style.setProperty('--x', x.toFixed(1) + 'px');
    ring.style.setProperty('--y', y.toFixed(1) + 'px');
    ring.style.setProperty('--size', Math.round(bubbleSize * (i === 0 ? 0.94 : 1.08)) + 'px');
    ring.style.setProperty('--delay', delay + 's');
    ring.style.setProperty('--c', i === 0 ? 'rgba(190, 152, 255, 0.92)' : 'rgba(255, 255, 255, 0.9)');
    fragment.appendChild(ring);
  });

  /* Glowing dots, tiny stars and a few hollow bubbles radiating outwards */
  const count = 24;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + rand(-0.2, 0.2);
    const start = rand(0.12, 0.5) * radius;
    const distance = radius + rand(34, 108);
    const sx = Math.cos(angle) * start;
    const sy = Math.sin(angle) * start;
    const tx = Math.cos(angle) * distance - sx;
    const ty = Math.sin(angle) * distance - sy;

    const isStar = i % 6 === 0;
    const isRing = !isStar && i % 8 === 3;
    const size = isStar ? rand(11, 17) : isRing ? rand(5, 9) : rand(4, 9.5);

    const particle = document.createElement('span');
    particle.className =
      'burst-particle' +
      (isStar ? ' burst-particle--star' : isRing ? ' burst-particle--ring' : '');

    particle.style.left = (x + sx).toFixed(1) + 'px';
    particle.style.top = (y + sy).toFixed(1) + 'px';
    particle.style.setProperty('--x', (x + sx).toFixed(1) + 'px');
    particle.style.setProperty('--y', (y + sy).toFixed(1) + 'px');
    particle.style.setProperty('--tx', tx.toFixed(1) + 'px');
    particle.style.setProperty('--ty', ty.toFixed(1) + 'px');
    particle.style.setProperty('--size', size.toFixed(1) + 'px');
    particle.style.setProperty('--c', PARTICLE_COLORS[i % PARTICLE_COLORS.length]);
    particle.style.setProperty('--dur', rand(0.64, 0.96).toFixed(2) + 's');
    particle.style.setProperty('--delay', rand(0, 0.075).toFixed(2) + 's');
    particle.style.setProperty('--spin', ((Math.random() < 0.5 ? -1 : 1) * rand(120, 420)).toFixed(0) + 'deg');
    fragment.appendChild(particle);
  }

  /* Keep a reference to this burst's elements before the fragment is emptied */
  const created = Array.from(fragment.childNodes);
  burstLayer.appendChild(fragment);

  /* Clean up only this burst's elements so rapid pops never clash */
  window.setTimeout(() => {
    created.forEach((node) => {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
  }, 1300);
}

/* ==========================================================================
   8. WEB AUDIO API — soft bubble "POP" sound (no audio files needed)
   ========================================================================== */
let audioContext = null;
let masterBus = null;
let noiseBuffer = null;

/** Create the AudioContext lazily — always from a user interaction. */
function getAudioContext() {
  if (audioContext) return audioContext;

  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;

  try {
    audioContext = new AudioCtor();

    /* A gentle compressor keeps layered sounds soft and never harsh. */
    masterBus = audioContext.createDynamicsCompressor();
    masterBus.threshold.value = -18;
    masterBus.knee.value = 20;
    masterBus.ratio.value = 5;
    masterBus.attack.value = 0.003;
    masterBus.release.value = 0.2;
    masterBus.connect(audioContext.destination);
  } catch (error) {
    audioContext = null;
    masterBus = null;
  }

  return audioContext;
}

/** Resume audio after a user gesture (browsers block autoplay until then). */
function unlockAudio() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

function getNoiseBuffer(ctx) {
  if (!noiseBuffer || noiseBuffer.sampleRate !== ctx.sampleRate) {
    const length = Math.floor(ctx.sampleRate * 0.06);
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
  }
  return noiseBuffer;
}

/**
 * Play a short, soft, satisfying bubble pop:
 *  1) a round downward "bloop" (sine sweep)
 *  2) a tiny upward "pip"
 *  3) a brief filtered-noise snap
 *  4) a warm low body for small speakers
 * @param {number} pan 0 (left) → 1 (right) — follows the popped bubble's position.
 */
function playPopSound(pan = 0.5) {
  if (!soundEnabled) return;

  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});

  const start = ctx.currentTime + 0.008;

  /* Output chain: per-sound gain → optional stereo panner → compressor */
  const out = ctx.createGain();
  out.gain.value = 0.95;

  let tail = masterBus || ctx.destination;
  if (typeof ctx.createStereoPanner === 'function') {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(clamp((pan - 0.5) * 1.2, -0.8, 0.8), start);
    panner.connect(tail);
    tail = panner;
  }
  out.connect(tail);

  /* 1 — main "bloop" body: pitch glides down as the bubble releases */
  const body = ctx.createOscillator();
  body.type = 'sine';
  body.frequency.setValueAtTime(560, start);
  body.frequency.exponentialRampToValueAtTime(150, start + 0.14);

  const bodyFilter = ctx.createBiquadFilter();
  bodyFilter.type = 'lowpass';
  bodyFilter.Q.value = 0.7;
  bodyFilter.frequency.setValueAtTime(1900, start);
  bodyFilter.frequency.exponentialRampToValueAtTime(600, start + 0.16);

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, start);
  bodyGain.gain.exponentialRampToValueAtTime(0.34, start + 0.012);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);

  body.connect(bodyFilter);
  bodyFilter.connect(bodyGain);
  bodyGain.connect(out);
  body.start(start);
  body.stop(start + 0.22);

  /* 2 — tiny rising droplet "pip" that makes it feel bubbly */
  const dropStart = start + 0.018;
  const drop = ctx.createOscillator();
  drop.type = 'sine';
  drop.frequency.setValueAtTime(880, dropStart);
  drop.frequency.exponentialRampToValueAtTime(1650, dropStart + 0.06);

  const dropGain = ctx.createGain();
  dropGain.gain.setValueAtTime(0.0001, dropStart);
  dropGain.gain.exponentialRampToValueAtTime(0.055, dropStart + 0.01);
  dropGain.gain.exponentialRampToValueAtTime(0.0001, dropStart + 0.1);

  drop.connect(dropGain);
  dropGain.connect(out);
  drop.start(dropStart);
  drop.stop(dropStart + 0.11);

  /* 3 — very short band-passed noise gives the pop its delicate snap */
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 1850;
  noiseFilter.Q.value = 0.9;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, start);
  noiseGain.gain.exponentialRampToValueAtTime(0.085, start + 0.004);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.03);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(out);
  noise.start(start);
  noise.stop(start + 0.05);

  /* 4 — soft low triangle for a warm, rounded finish */
  const warm = ctx.createOscillator();
  warm.type = 'triangle';
  warm.frequency.setValueAtTime(260, start);
  warm.frequency.exponentialRampToValueAtTime(110, start + 0.1);

  const warmGain = ctx.createGain();
  warmGain.gain.setValueAtTime(0.0001, start);
  warmGain.gain.exponentialRampToValueAtTime(0.08, start + 0.01);
  warmGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);

  warm.connect(warmGain);
  warmGain.connect(out);
  warm.start(start);
  warm.stop(start + 0.16);

  /* Release the per-sound output node after the sound has finished */
  window.setTimeout(() => {
    try {
      out.disconnect();
    } catch (error) {
      /* already disconnected — nothing to do */
    }
  }, 800);
}

/* ==========================================================================
   9. POPUP CARD CONTENT — every bubble shows only its own information
   ========================================================================== */
function renderFact(item) {
  return `
    <div class="fact-card fact-card--${item.factStyle || 'default'}">
      <span class="fact-card__ornament" aria-hidden="true">✦</span>
      <p class="fact-card__value">${item.value}</p>
      ${item.sub ? `<p class="fact-card__sub">${item.sub}</p>` : ''}
    </div>`;
}

function renderAbout(about) {
  return `
    <div class="profile-panel">
      <div class="profile-panel__avatar" aria-hidden="true">KC</div>
      <div>
        <p class="profile-panel__name">${about.name}</p>
        <p class="profile-panel__tag">${about.profileTag}</p>
      </div>
    </div>
    <blockquote class="about-quote">
      <span class="about-quote__mark" aria-hidden="true">&ldquo;</span>
      <p class="about-quote__text">${about.intro}</p>
    </blockquote>`;
}

/* Education: all three school levels in one tidy timeline */
function renderEducation(education) {
  return `
    <div class="timeline">
      ${education.items
        .map(
          (entry) => `
        <div class="timeline__item${entry.current ? ' timeline__item--current' : ''}">
          <span class="timeline__dot" aria-hidden="true"></span>
          <article class="edu-card">
            <div class="edu-card__top">
              <span class="edu-card__level">${entry.level}</span>
              <span class="edu-card__date">${entry.date}</span>
            </div>
            <h3 class="edu-card__school">${entry.school}</h3>
            ${entry.program ? `<p class="edu-card__program">${entry.program}</p>` : ''}
            ${entry.address ? `<p class="edu-card__address">${entry.address}</p>` : ''}
            <p class="edu-card__status">
              <span class="status-dot" aria-hidden="true"></span>
              <span>Status: ${entry.status}</span>
            </p>
          </article>
        </div>`
        )
        .join('')}
    </div>`;
}

/* Experience: internship, completed project and activities together */
function renderExperience(exp) {
  const project = exp.project;
  return `
    <article class="exp-card">
      <div class="exp-card__top">
        <h3 class="exp-card__role">${exp.internship.role}</h3>
        <span class="exp-card__date">${svgIcon('clock')}${exp.internship.date}</span>
      </div>
    </article>
    <div class="project-card">
      <div class="project-card__top">
        <span class="project-card__icon" aria-hidden="true">${svgIcon('project')}</span>
        <div class="project-card__info">
          <p class="project-card__label">${project.label}</p>
          <h4 class="project-card__title">${project.title}</h4>
        </div>
        <span class="project-card__badge">${svgIcon('check')}${project.badge}</span>
      </div>
      <p class="project-card__desc">${project.description}</p>
    </div>
    <div class="activities">
      <h4 class="subheading">${exp.activitiesLabel}</h4>
      <ul class="activity-grid">
        ${exp.activities
          .map(
            (activity) => `
          <li class="activity-item">
            <span class="activity-item__dot" aria-hidden="true">${svgIcon('check')}</span>
            <span>${activity}</span>
          </li>`
          )
          .join('')}
      </ul>
    </div>`;
}

/* All seminars & workshops in one clean vertical list (dates shown when provided) */
function renderSeminars(seminars) {
  return `
    <ol class="seminar-list seminar-list--popup" aria-label="Seminars and workshops">
      ${seminars.items
        .map(
          (seminar, index) => `
        <li class="seminar-item">
          <span class="seminar-item__num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          <span class="seminar-item__title">${seminar.title}</span>
          ${seminar.date ? `<span class="seminar-item__date">${seminar.date}</span>` : ''}
        </li>`
        )
        .join('')}
    </ol>`;
}

/* Soft Skills bubble */
function renderSoft(item) {
  return `
    <div class="tag-cloud tag-cloud--popup tag-cloud--soft">
      ${item.items.map((skill) => `<span class="tag tag--soft">${skill}</span>`).join('')}
    </div>`;
}

/* Technical Skills bubble — programming languages + software & tools */
function renderTechnical(item) {
  return `
    <div class="skills-wrap">
      <section class="skills-group">
        <h4 class="skills-group__title">${svgIcon('code')}Technical Skills</h4>
        <div class="skills-subgroup">
          <h5 class="skills-subgroup__title">Programming Languages</h5>
          <div class="tag-cloud tag-cloud--code">
            ${item.languages.map((language) => `<span class="tag tag--code">${language}</span>`).join('')}
          </div>
        </div>
        <div class="skills-subgroup">
          <h5 class="skills-subgroup__title">Software and Tools</h5>
          <div class="tag-cloud tag-cloud--tools">
            ${item.tools.map((tool) => `<span class="tag tag--tool">${tool}</span>`).join('')}
          </div>
        </div>
      </section>
    </div>`;
}

const RENDERERS = {
  fact: renderFact,
  about: renderAbout,
  education: renderEducation,
  experience: renderExperience,
  seminars: renderSeminars,
  soft: renderSoft,
  technical: renderTechnical
};

/* ==========================================================================
   10. POPUP CARD — open, close, focus handling
   ========================================================================== */
function announce(message) {
  window.clearTimeout(announceTimer);
  liveRegion.textContent = '';
  announceTimer = window.setTimeout(() => {
    liveRegion.textContent = message;
  }, 40);
}

function openModal(sectionId) {
  const data = RESUME_DATA[sectionId];
  const renderer = data && RENDERERS[data.kind];
  if (!data || !renderer) return;

  /* Freeze the universe while the popup is being read. */
  stopMotion();

  modalCard.dataset.kind = data.kind;
  modalIcon.innerHTML = svgIcon(data.icon);
  modalEyebrow.textContent = data.eyebrow;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = renderer(data);
  modalBody.scrollTop = 0;

  lastPoppedSection = sectionId;
  modalOpen = true;

  modal.inert = false;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  if ('inert' in mainScreen) mainScreen.inert = true;

  /* Focus the close button once the browser has painted the opened state.
     With reduced motion the visibility switch can take one extra frame, so
     we retry on the next frame / shortly after if focus has not landed yet. */
  const focusClose = () => {
    if (!modalOpen || modalClose === document.activeElement) return;
    if (modalCard.contains(document.activeElement)) return;
    modalClose.focus({ preventScroll: true });
  };
  requestAnimationFrame(() => {
    focusClose();
    if (modalClose !== document.activeElement) {
      requestAnimationFrame(focusClose);
      window.setTimeout(focusClose, 80);
    }
  });
  announce(data.title + ' opened.');
}

/**
 * Close the popup and respawn the bubbles.
 * @param {{respawn?: boolean, returnFocus?: boolean}} options
 */
function closeModal({ respawn = true, returnFocus = true } = {}) {
  if (!modalOpen) return;

  modalOpen = false;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modal.inert = true;
  document.body.classList.remove('modal-open');
  if ('inert' in mainScreen) mainScreen.inert = false;

  const focusSection = lastPoppedSection;

  if (respawn && currentScreen === 'main') {
    respawnBubbles({ stagger: 40 });
  }

  if (returnFocus && currentScreen === 'main') {
    window.setTimeout(() => {
      if (currentScreen !== 'main' || modalOpen) return;
      const target =
        bubbleField.querySelector(`.bubble[data-section="${focusSection}"]`) ||
        bubbleField.querySelector('.bubble');
      if (target) target.focus({ preventScroll: true });
    }, 260);
  }

  if (currentScreen === 'main') {
    announce('Bubbles are back. Choose another bubble to explore.');
  }
}

/* ==========================================================================
   11. POPPING A BUBBLE
   ========================================================================== */
let popTimers = [];

function clearPopTimers() {
  popTimers.forEach((timer) => window.clearTimeout(timer));
  popTimers = [];
}

/**
 * Full pop sequence:
 *  1. Play the Web Audio pop (if sound is ON) and freeze this bubble in place.
 *  2. Expand the bubble slightly (CSS .is-expanding).
 *  3. Burst into glowing particles + rings (CSS .is-popping).
 *  4. Fade the bubble away and open the matching popup card.
 * The other bubbles keep drifting until the popup actually opens.
 */
function popBubble(button) {
  if (!button || currentScreen !== 'main') return;
  if (isPopping || isRearranging || modalOpen) return;

  const slot = button.closest('.bubble-slot');
  if (!slot || slot.classList.contains('is-gone')) return;

  const sectionId = button.dataset.section;
  const body = motionBubbles.find((item) => item.slot === slot);
  if (body) {
    body.popped = true;
    body.vx = 0;
    body.vy = 0;
  }

  const rect = button.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const bubbleSize = rect.width;

  isPopping = true;

  /* 1 — Sound (Web Audio unlocks here from the user's click) */
  playPopSound(centerX / window.innerWidth);

  /* 2 — Quick, satisfying expansion */
  button.classList.add('is-expanding');

  /* 3 — Pop: particles fly, bubble bursts and fades */
  popTimers.push(
    window.setTimeout(() => {
      button.classList.remove('is-expanding');
      button.classList.add('is-popping');
      createBubbleBurst(centerX, centerY, bubbleSize);
    }, 135)
  );

  /* 4 — Reveal the popup card while the afterglow particles are still in the air */
  popTimers.push(
    window.setTimeout(() => {
      if (currentScreen !== 'main') {
        isPopping = false;
        return;
      }
      slot.classList.add('is-gone');
      isPopping = false;
      openModal(sectionId);
    }, 520)
  );

  /* Safety net: make sure the slot is hidden even if timers are throttled */
  popTimers.push(
    window.setTimeout(() => {
      if (slot.isConnected) slot.classList.add('is-gone');
    }, 760)
  );
}

/* ==========================================================================
   12. RESET BUBBLES — fade out, cycle constellation, respawn
   ========================================================================== */
function finishReset() {
  isRearranging = false;
  bubbleField.classList.remove('is-rearranging');
  bubbleField.setAttribute('aria-busy', 'false');
}

function resetBubbles() {
  if (currentScreen !== 'main' || modalOpen || isPopping || isRearranging) return;

  const buttons = bubbleField.querySelectorAll('.bubble');
  if (!buttons.length) return;

  isRearranging = true;
  stopMotion();
  bubbleField.classList.add('is-rearranging');
  bubbleField.setAttribute('aria-busy', 'true');

  window.setTimeout(() => {
    if (currentScreen !== 'main') {
      finishReset();
      return;
    }

    /* Next constellation variant + fresh glass tints + fresh motion rhythms */
    layoutIndex = (layoutIndex + 1) % LAYOUT_VARIANTS;
    finishReset();
    respawnBubbles({ stagger: 40 });
    announce('Bubbles rearranged. Pick a bubble to explore.');
  }, 320);
}

/* ==========================================================================
   13. SCREEN NAVIGATION (welcome ↔ main)
   ========================================================================== */
function goToMain() {
  if (currentScreen === 'main') return;

  stopMotion();
  motionBubbles = [];
  currentScreen = 'main';
  layoutIndex = 0;
  isPopping = false;
  isRearranging = false;
  modalOpen = false;
  clearPopTimers();

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modal.inert = true;
  document.body.classList.remove('modal-open');
  bubbleField.classList.remove('is-rearranging');
  bubbleField.setAttribute('aria-busy', 'false');
  bubbleField.innerHTML = '';

  welcomeScreen.classList.remove('is-active');
  welcomeScreen.setAttribute('aria-hidden', 'true');
  if ('inert' in welcomeScreen) welcomeScreen.inert = true;

  mainScreen.classList.add('is-active');
  mainScreen.setAttribute('aria-hidden', 'false');
  if ('inert' in mainScreen) mainScreen.inert = false;
  document.body.dataset.screen = 'main';

  /* Spawn the bubbles on the next frame so their entrance plays with the transition */
  requestAnimationFrame(() => {
    if (currentScreen !== 'main') return;
    window.setTimeout(() => {
      if (currentScreen === 'main') respawnBubbles({ stagger: 45 });
    }, 110);
  });

  announce('Resume opened. Click a bubble to discover more about me.');
}

function goHome() {
  if (currentScreen !== 'main') return;

  stopMotion();
  clearPopTimers();
  isPopping = false;
  finishReset();

  if (modalOpen) closeModal({ respawn: false, returnFocus: false });

  currentScreen = 'welcome';

  mainScreen.classList.remove('is-active');
  mainScreen.setAttribute('aria-hidden', 'true');
  if ('inert' in mainScreen) mainScreen.inert = true;

  welcomeScreen.classList.add('is-active');
  welcomeScreen.setAttribute('aria-hidden', 'false');
  if ('inert' in welcomeScreen) welcomeScreen.inert = false;
  document.body.dataset.screen = 'welcome';
  welcomeScreen.scrollTop = 0;

  /* Let the bubbles fade out with the screen, then clean up for next time */
  window.setTimeout(() => {
    if (currentScreen !== 'welcome') return;
    motionBubbles = [];
    bubbleField.innerHTML = '';
    burstLayer.innerHTML = '';
    exploreBtn.focus({ preventScroll: true });
  }, 720);

  announce('Welcome screen.');
}

/* ==========================================================================
   14. SOUND TOGGLE
   ========================================================================== */
function updateSoundUI() {
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  soundToggle.setAttribute('aria-label', soundEnabled ? 'Turn sound off' : 'Turn sound on');
  soundToggle.title = soundEnabled ? 'Sound is ON — click to mute' : 'Sound is OFF — click to unmute';
  soundState.textContent = soundEnabled ? 'ON' : 'OFF';
}

/**
 * Turn the sound effects on or off.
 * @param {boolean} enabled
 * @param {{preview?: boolean}} options preview = play a soft pop to confirm sound is on
 */
function setSoundEnabled(enabled, { preview = false } = {}) {
  soundEnabled = enabled;
  updateSoundUI();

  try {
    localStorage.setItem('kumiko-sound', enabled ? 'on' : 'off');
  } catch (error) {
    /* localStorage can be blocked for local files — the toggle still works */
  }

  if (enabled) {
    unlockAudio();
    if (preview) playPopSound(0.5);
  } else if (audioContext && audioContext.state === 'running') {
    audioContext.suspend().catch(() => {});
  }
}

function handleSoundToggle() {
  const next = !soundEnabled;
  setSoundEnabled(next, { preview: next });
  announce(next ? 'Sound on.' : 'Sound off.');
}

/* ==========================================================================
   15. EVENT LISTENERS & INITIALISATION
   ========================================================================== */
exploreBtn.addEventListener('click', () => {
  /* This click is the first user gesture that unlocks Web Audio. */
  unlockAudio();
  goToMain();
});

homeBtn.addEventListener('click', goHome);
resetBtn.addEventListener('click', resetBubbles);
soundToggle.addEventListener('click', handleSoundToggle);

/* Event delegation keeps all bubbles clickable even while they drift and respawn */
bubbleField.addEventListener('click', (event) => {
  const button = event.target.closest('.bubble');
  if (!button || !bubbleField.contains(button)) return;
  popBubble(button);
});

modalClose.addEventListener('click', () => closeModal());
modalBackdrop.addEventListener('click', () => closeModal());

/* Keyboard support inside the popup: Escape closes, Tab stays trapped in the card */
document.addEventListener('keydown', (event) => {
  if (!modalOpen) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key === 'Tab') {
    const focusable = [modalClose, modalBody];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (!modalCard.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* Keep bubbles neatly positioned and labelled on resize / rotation */
window.addEventListener('resize', scheduleResize);
window.addEventListener('orientationchange', () => {
  window.setTimeout(scheduleResize, 260);
});

if ('ResizeObserver' in window) {
  const fieldObserver = new ResizeObserver(scheduleResize);
  fieldObserver.observe(bubbleField);
}

/* Reposition once web fonts have settled (in case label widths change) */
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => scheduleResize()).catch(() => {});
}

/* Respect the visitor's motion preference live, without a reload */
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const handleMotionPreferenceChange = () => {
  if (motionPreference.matches) {
    stopMotion();
    snapBubblesToAnchors();
  } else {
    startMotion();
  }
};
if (typeof motionPreference.addEventListener === 'function') {
  motionPreference.addEventListener('change', handleMotionPreferenceChange);
} else if (typeof motionPreference.addListener === 'function') {
  motionPreference.addListener(handleMotionPreferenceChange);
}

/* Initialise */
function init() {
  /* Restore the visitor's sound preference (default: ON) */
  try {
    const saved = localStorage.getItem('kumiko-sound');
    if (saved === 'off') soundEnabled = false;
  } catch (error) {
    /* ignore storage restrictions */
  }

  updateSoundUI();
  modal.inert = true;

  createBackgroundDust();
  createSceneBubbles();

  /* The welcome screen is the initial screen (see <body data-screen="welcome">) */
  currentScreen = 'welcome';
  welcomeScreen.classList.add('is-active');
  welcomeScreen.setAttribute('aria-hidden', 'false');
  if ('inert' in welcomeScreen) welcomeScreen.inert = false;
  mainScreen.classList.remove('is-active');
  mainScreen.setAttribute('aria-hidden', 'true');
  if ('inert' in mainScreen) mainScreen.inert = true;
}

init();
