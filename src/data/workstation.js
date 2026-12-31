/* ==========================================================================
   CRT WORKSTATION DATA — derived directly from src/data/projects.js.
   Single source of truth. No invented statuses, metrics, or destinations.
   ========================================================================== */

import { CURRENT_WORK, FEATURED_PROJECTS, HERO, CONTACTS } from './projects.js';

const STATUS_SHORT = {
  vcore: 'ACTIVE',
  mesi: 'COLLAB',
  'mini-redis': 'v2.5.5',
  'mini-http': 'POLL I/O',
  'mini-shell': 'C17',
  'edge-ai': 'TINYML',
  'hardware-labs': 'LAB',
};

const LABEL_SHORT = {
  vcore: 'V-Core',
  mesi: 'MESI Verif.',
  'mini-redis': 'Mini-Redis',
  'mini-http': 'Mini HTTP',
  'mini-shell': 'Mini Shell',
  'edge-ai': 'EdgeAI-Predict',
  'hardware-labs': 'RV32I Lab',
};

function stripHtml(str = '') {
  return str.replace(/<[^>]*>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
}

function concise(str, max = 148) {
  const clean = stripHtml(str).trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s]+$/, '') + '…';
}

const researchEntries = CURRENT_WORK.map((w) => ({
  id: w.id,
  name: LABEL_SHORT[w.id] || w.title,
  fullTitle: w.title,
  status: STATUS_SHORT[w.id] || w.badge,
  statusDetail: w.badge,
  stack: w.stack,
  summary: concise(w.body, 145),
  caseStudy: w.caseStudy,
  section: '#current-work',
  github: w.github || null,
}));

const projectEntries = FEATURED_PROJECTS.map((p) => ({
  id: p.id,
  name: LABEL_SHORT[p.id] || p.title,
  fullTitle: p.title,
  status: STATUS_SHORT[p.id] || p.badge,
  statusDetail: p.badge,
  stack: p.stack,
  summary: concise(p.body, 145),
  caseStudy: p.caseStudy,
  section: '#projects',
  github: p.github || null,
}));

export const WORKSTATION_PROJECTS = [...researchEntries, ...projectEntries];

export const WORKSTATION_RESEARCH = [
  ...researchEntries,
  ...projectEntries.filter((p) => p.id === 'hardware-labs'),
];

const github = CONTACTS.find((c) => c.id === 'github');
const email = CONTACTS.find((c) => c.id === 'email');

export const WORKSTATION_SYSTEM = [
  { key: 'USER', value: HERO.name },
  { key: 'ROLE', value: 'Systems · Embedded · Arch' },
  { key: 'EDU ', value: 'B.E. CSE (2028) · 9.2 CGPA' },
  { key: 'LANG', value: 'C / C17 · C++17 · Python' },
  { key: 'MCU ', value: 'ESP32 · ESP-IDF · FreeRTOS' },
  { key: 'ARCH', value: 'RV32I · MESI · rsr.ccount' },
  { key: 'DBG ', value: 'GDB · Valgrind · ASan · strace' },
  { key: 'NET ', value: 'TCP/UDP · poll() · HTTP/1.1' },
  { key: 'GIT ', value: github?.value || '@Nerdtrovert', href: github?.href },
  { key: 'MAIL', value: email?.value || '', href: email?.href },
];

export const WORKSTATION_MODES = ['PROJECTS', 'RESEARCH', 'SYSTEM'];
