/* ==========================================================================
   PORTFOLIO DATA — single source of truth for content & verified evidence.
   Every technical claim, metric, and URL comes from the inspected local
   repositories and original pre-redesign portfolio. Nothing fabricated.
   ========================================================================== */

export const HERO = {
  name: 'Prajwal Navada G P',
  role: 'Systems · Embedded · Computer Architecture',
  availability: 'Open to Systems, Embedded & Software Engineering Internships',
  intro: 'Building the software and firmware underneath computing systems.',
  description:
    'Third-year CSE student (CGPA 9.2). I spend most of my time on C/C++, Linux/POSIX internals, ESP32 FreeRTOS benchmarking, and cache-coherence verification — focused on how software behaves directly on hardware.',
  resumeLabel: 'Resume (PDF)',
  projectsLabel: 'Explore Work',
  unitTag: 'UNIT // PN-01 · REV 3.0',
};

export const FOCUS_AREAS = [
  {
    id: 'arch',
    label: 'DOM-ARCH-01',
    title: 'Computer Architecture & Verification',
    body: 'Exploring RV32I fetch/decode/execute modeling, MESI cache-coherence fault injection, and cycle-accurate measurement with Xtensa <code>CCOUNT</code> counters.',
    testPad: 'TP_ARCH',
  },
  {
    id: 'emb',
    label: 'DOM-EMB-02',
    title: 'Embedded Systems & Firmware',
    body: 'Writing C/C++ firmware on ESP32 (ESP-IDF &amp; FreeRTOS SMP), interfacing MPU6050/MPU6500 and BMP280/DHT11 over I2C/SPI, and fitting TinyML inside tight SRAM limits.',
    testPad: 'TP_EMB',
  },
  {
    id: 'sys',
    label: 'DOM-SYS-03',
    title: 'Systems Software & Networking',
    body: 'Building POSIX TCP servers, non-blocking <code>select()</code>/<code>poll()</code> event loops, and Unix process pipelines from scratch — debugged with GDB, Valgrind, ASan, and <code>strace</code>.',
    testPad: 'TP_SYS',
  },
];

/* Real, verified measurements from V-Core/README.md (ESP32-WROOM-32, rev v3.1, 240 MHz, ESP-IDF v6.1). */
export const VCORE_EXPERIMENTS = {
  hardware: [
    { k: 'MCU', v: 'ESP32-WROOM-32 (rev v3.1)' },
    { k: 'Cores', v: 'Dual Xtensa LX6 @ 240 MHz' },
    { k: 'Stack', v: 'C99 · ESP-IDF v6.1 · FreeRTOS SMP' },
    { k: 'Timer', v: 'rsr.ccount (4.17 ns nominal)' },
  ],
  exp008: [
    { label: 'Cross-core polling', meanUs: 18.825, maxUs: 34, runs: '18.805, 18.825, 18.838, 18.833' },
    { label: 'Same-core polling', meanUs: 20.776, maxUs: 33, runs: '20.785, 20.771, 20.776, 20.771' },
    { label: 'Same-core notify-wait', meanUs: 25.794, maxUs: 33, runs: '26.024, 25.729, 25.703, 25.718' },
    { label: 'Cross-core notify-wait', meanUs: 28.650, maxUs: 35, runs: '28.655, 28.650, 28.645, 28.649' },
  ],
  exp010: [
    { size: '1,024 elements', single: 30757, dual: 26119, speedup: '1.18×', reduction: '15.1%' },
    { size: '4,096 elements', single: 122917, dual: 84486, speedup: '1.45×', reduction: '31.3%' },
  ],
  exp011: [
    { phase: 'A1 — Shared Core 0', cycles: 286648, us: 1194.4, note: 'baseline (prio-6 compute + prio-5 sys)' },
    { phase: 'B1 — Core-separated', cycles: 5904, us: 24.6, note: '48.55× faster (compute pinned Core 1)' },
    { phase: 'B2 — Core-separated', cycles: 5904, us: 24.6, note: '48.55× replicate' },
    { phase: 'A2 — Shared Core 0', cycles: 286648, us: 1194.4, note: 'return to baseline (no drift)' },
  ],
  caemStatus: [
    { item: 'CAEM v0.5', status: 'FAILED', detail: 'Evaluated and not validated (MAPE 181.03%; regret 8.93 µs vs fixed P2 4.82 µs).' },
    { item: 'CAEM v0.8', status: 'UNVALIDATED', detail: 'Specification complete; Exp017-B and Exp017-C not yet executed.' },
    { item: 'Exp016 matrix', status: 'PARTIAL', detail: 'Executed 2026-12-26: ok=7, failed=1 (condition 4 = designed fail-closed sensor starvation).' },
    { item: 'Exp017-A Camp. 2', status: 'RECORDED', detail: 'Executed 2026-12-30: 62 VALID / 28 DISCARDED / 90 scored runs; firmware frozen.' },
  ],
  limitations: [
    'Single hardware unit (ESP32 DevKit V1, silicon rev v3.1) and single ESP-IDF v6.1 config.',
    'Integer dot-product compute workload only (no floating-point or SIMD).',
    'Exp011 48.55× gain reflects the tested priority-6 compute / priority-5 system task setup (10 ms period) — not necessarily attributable to core separation alone.',
    'No cache-coherence management or power/thermal profiling in current baseline.',
  ],
};

export const CURRENT_WORK = [
  {
    id: 'vcore',
    caseStudy: '/projects/v-core',
    label: 'EXP-ESP32-VCORE',
    badge: 'FLAGSHIP · ACTIVE RESEARCH',
    stack: 'C99 · ESP-IDF v6.1 · FreeRTOS SMP · Xtensa LX6 · rsr.ccount',
    title: 'V-Core — Dual-Core Execution & Hardware Characterization',
    takeaway: 'Pinning a compute task off Core 0 eliminated preemption on the system task in our tested ESP32 setup — turning 1.19 ms latency into 24.6 µs (48.55×).',
    highlights: [
      { value: '48.55×', label: 'Exp 011 ABBA latency gain' },
      { value: '1.45×', label: 'Exp 010 speedup (4096 el.)' },
      { value: '18.8 µs', label: 'Exp 008 cross-core poll' },
    ],
    body: 'A measurement-first study of dual-core parallel computing on ESP32-WROOM-32 across 11 controlled experiments — characterizing synchronization overhead, crossover thresholds, workload interference, and priority-dependent starvation using hardware cycle counters.',
    panelATitle: 'MEASURED RESULTS (EXP 008–011)',
    panelA: [
      {
        strong: '48.55× Latency Reduction (Exp 011, ABBA)',
        p: 'Shared-core mean 1,194.4 µs (286,648 cycles) vs core-separated 24.6 µs (5,904 cycles) under tested prio-6/prio-5 config.',
      },
      {
        strong: '1.45× Dual-Core Speedup (Exp 010)',
        p: 'At 4,096 elements (122,917 → 84,486 cycles); crossover lies between 256 and 1,024 elements.',
      },
      {
        strong: 'Sync Overhead (Exp 008, 4 runs)',
        p: 'Cross-core polling 18.825 µs vs cross-core notification-wait 28.650 µs.',
      },
    ],
    panelBTitle: 'RESEARCH STATUS (CAEM EXP 015–017)',
    panelB: [
      {
        strong: 'Honest Model Evaluation',
        p: 'CAEM v0.5 failed validation (MAPE 181.03%). CAEM v0.8 is specified but unvalidated pending Exp017-B/C.',
      },
      {
        strong: 'Fail-Closed Starvation Detection',
        p: 'Exp016 full matrix (ok=7, failed=1) reproduced priority-dependent sensor starvation; Exp017-A recorded 62 valid / 28 discarded runs.',
      },
    ],
    status: 'PRIVATE REPOSITORY · MANUSCRIPT IN PREPARATION',
    testPad: 'TP_VCORE',
  },
  {
    id: 'mesi',
    caseStudy: '/projects/mesi',
    label: 'RES-MESI-VERIF',
    badge: 'COLLABORATIVE · VERIFICATION',
    stack: 'C++17 · GoogleTest (323 tests) · Fault Injection · Python Analysis',
    title: 'MESI Cache Coherence Verification',
    takeaway: 'In our 432-campaign fault-injection pilot, combining reference-data and transition checks (D+T) caught every activated fault — while invariant checks flagged structural violations data alone missed.',
    highlights: [
      { value: 'D+T', label: 'Caught all activated faults' },
      { value: '432', label: 'Fault-injection campaigns' },
      { value: '323', label: 'C++ GoogleTest checks' },
    ],
    body: 'A collaborative C++17 verification framework investigating the detection capabilities and blind spots of invariant (I), reference-data (D), and transition-conformance (T) checks across eight controlled MESI fault models.',
    collabNote: 'Collaborative project: baseline cache simulator implemented by a project teammate; verification engine, fault-injection experiments, and analysis led by me.',
    panelATitle: 'MY CONTRIBUTION',
    panelA: [
      {
        strong: 'Verification Engine & Checkers',
        p: 'Implemented invariant, reference-data, and transition checkers plus bounded state/schedule exploration.',
      },
      {
        strong: 'Fault-Injection Pilot',
        p: 'Ran 432 fault campaigns across 7 checker combinations (3,024 observations) with 323 GoogleTest regression tests.',
      },
    ],
    panelBTitle: 'KEY FINDINGS & LIMITATIONS',
    panelB: [
      {
        strong: 'Checker Ablation',
        p: 'D+T detected all activated campaigns in the evaluated fault set; I caught structural ownership violations data checking missed.',
      },
      {
        strong: 'Verification Overhead',
        p: 'Sequential functional model (not cycle-accurate). All-tracked-address verification averaged 4.16× accessed-address runtime.',
      },
    ],
    status: 'MANUSCRIPT IN PROGRESS · RTL/VERILATOR PLANNED NEXT',
    github: 'https://github.com/Nerdtrovert/MESI_Cache_Verification',
    githubLabel: 'GitHub →',
    testPad: 'TP_MESI',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'mini-redis',
    caseStudy: '/projects/mini-redis',
    label: 'PRJ-REDIS-V2',
    badge: 'v2.5.5 · C++17',
    stack: 'C++17 · POSIX Sockets · std::unordered_map · CMake',
    title: 'Mini-Redis — In-Memory Key-Value Store',
    body: 'A modular, Redis-inspired in-memory key-value server in C++17 over raw TCP sockets (port 8080). Cleanly separates networking (<code>main.cpp</code>), newline-delimited command parsing (<code>Parser</code>), execution (<code>CommandExecutor</code>), and hash-table storage (<code>Storage</code>) with file persistence via <code>SAVE</code>/<code>LOAD</code> to <code>redis.txt</code>.',
    github: 'https://github.com/Nerdtrovert/mini-redis',
    githubLabel: 'GitHub →',
    testPad: 'TP_REDIS',
  },
  {
    id: 'mini-http',
    caseStudy: '/projects/mini-http',
    label: 'PRJ-HTTP-POLL',
    badge: 'EVENT-DRIVEN I/O',
    stack: 'C · POSIX Sockets · TCP/IP · poll() · Non-blocking I/O',
    title: 'Mini HTTP Server — Event-Driven Static File Server',
    body: 'A hand-built HTTP/1.1 static-file server in C directly on POSIX TCP sockets. Evolved from <code>fork()</code> per client to <code>select()</code> and now a single-process <code>poll()</code> event loop with O(1) swap-with-last descriptor compaction.',
    body2: 'Handles <code>GET</code> and <code>HEAD</code>, strict request-line validation, MIME types, partial writes, and 4 KiB file streaming.',
    focus: 'File-descriptor management, event-driven networking, partial TCP I/O, and connection lifecycle.',
    github: 'https://github.com/Nerdtrovert/http-server',
    githubLabel: 'GitHub →',
    testPad: 'TP_HTTP',
  },
  {
    id: 'mini-shell',
    caseStudy: '/projects/mini-shell',
    label: 'PRJ-SHELL-C17',
    badge: 'UNIX PROCESS CONTROL',
    stack: 'C17 · Linux · POSIX · fork/exec · pipe/dup2',
    title: 'Mini Shell — Unix-Like Shell',
    body: 'A lightweight command interpreter in C17 with modular parsing, built-ins (<code>cd</code>, <code>exit</code>), external execution via <code>fork()</code>/<code>execvp()</code>/<code>waitpid()</code>, output redirection (<code>&gt;</code>), and single-stage pipelines (<code>cmd1 | cmd2</code>) using <code>pipe()</code> and <code>dup2()</code>.',
    github: 'https://github.com/Nerdtrovert/mini-shell',
    githubLabel: 'GitHub →',
    testPad: 'TP_SHELL',
  },
  {
    id: 'edge-ai',
    caseStudy: '/projects/edge-ai',
    label: 'PRJ-HAWK-TINYML',
    badge: 'ON-DEVICE TINYML',
    stack: 'ESP32 · C++ · MPU6050 · DHT11 · Edge Impulse · MQTT',
    title: 'EdgeAI-Predict (Machine Hawk) — Predictive Maintenance',
    body: 'An edge condition-monitoring system on ESP32 sampling vibration (MPU6050) and temperature/humidity (DHT11), running on-device Edge Impulse TinyML anomaly scoring with moving-average trend forecasting, driving a 5 V safety relay and publishing telemetry to ThingsBoard over MQTT.',
    github: 'https://github.com/Nerdtrovert/machine-hawk-esp32',
    githubLabel: 'GitHub →',
    testPad: 'TP_EDGE',
  },
  {
    id: 'hardware-labs',
    caseStudy: '/projects/hardware-labs',
    label: 'LAB-RV32I-ISS',
    badge: 'ONGOING LAB',
    stack: 'C++17 · RV32I ISA · Reference Model',
    title: 'RV32I CPU Verification & Architecture Lab',
    body: 'An incremental C++17 reference model tracing how RISC-V machine code becomes architectural state: byte-addressable bounds-checked memory, little-endian fetch, full R/I/S/B/U/J decode with signed immediates, immutable <code>x0</code> register policy, and arithmetic execution (<code>ADDI</code>, <code>ADD</code>, <code>SUB</code>).',
    github: 'https://github.com/Nerdtrovert/rv32i-iss',
    githubLabel: 'GitHub →',
    fullWidth: true,
    testPad: 'TP_RV32I',
  },
];

export const OTHER_PROJECTS = [
  {
    id: 'mars',
    label: 'EXH-MARS-01',
    stack: 'ESP32 · Raspberry Pi · C++ · Python · WebSocket',
    title: 'Mars Mission Control — Distributed Exhibition Telemetry',
    body: 'Collaborative distributed telemetry system built for a Mars-themed science exhibition. I developed the ESP32 lander controller (TCP port 5006) and contributed Raspberry Pi gateway integration and real-time WebSocket dashboard work across lander, rover (UDP 5005 relay), and drone (UDP 5007) subsystems.',
    github: 'https://github.com/Nerdtrovert/mars-mission-control',
    githubLabel: 'GitHub →',
    testPad: 'TP_MARS',
  },
  {
    id: 'degradewatch',
    label: 'APP-DGRD-02',
    stack: 'Python · FastAPI · PostgreSQL · Razorpay API · LLM',
    title: 'DegradeWatch — Payment Incident Response',
    body: 'Automated payment-incident response system detecting statistically significant transaction degradation, evaluating severity with confidence-aware decision logic, triggering high-confidence recovery actions, and routing ambiguous anomalies for human approval.',
    github: 'https://github.com/nerdtrovert/degrade-watch',
    githubLabel: 'GitHub →',
    testPad: 'TP_DGRD',
  },
  {
    id: 'base',
    label: 'APP-BASE-03',
    stack: 'React · IndexedDB · Dexie · Zustand · PWA',
    title: 'Base — Local-First Student Workspace',
    body: 'Offline-first student workspace running entirely in the browser on IndexedDB with user-owned local storage for notes and task boards without a centralized backend.',
    links: [
      { href: 'https://github.com/Nerdtrovert/base', label: 'GitHub →' },
      { href: 'https://base-workspace.onrender.com', label: 'Live Demo →' },
    ],
    testPad: 'TP_BASE',
  },
  {
    id: 'quizlive',
    label: 'APP-QUIZ-04',
    stack: 'React · Node.js · Socket.IO · MySQL · JWT',
    title: 'QuizLive — Multiplayer Quiz Platform',
    body: 'Real-time multiplayer quiz game using Socket.IO synchronization, server-side timestamp validation against client timing manipulation, JWT auth, and MySQL state modeling.',
    links: [
      { href: 'https://github.com/Nerdtrovert/quiz-platform', label: 'GitHub →' },
      { href: 'https://qurio-nhol.onrender.com/', label: 'Live Demo →' },
    ],
    testPad: 'TP_QUIZ',
  },
  {
    id: 'auditorium',
    label: 'APP-HALL-05',
    stack: 'React · Node.js · Express · MySQL · Cron',
    title: 'Auditorium Booking System',
    body: 'Database-backed hall reservation system built for three colleges to replace manual paper slips, with double-booking prevention, scheduled email alerts, and separate student/admin flows.',
    github: 'https://github.com/Nerdtrovert/multimedia-hall',
    githubLabel: 'GitHub →',
    testPad: 'TP_HALL',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'core-sys',
    label: 'CORE-SYS-01',
    primary: true,
    title: 'Systems Engineering',
    skills: ['C / C17', 'C++17', 'Linux', 'Operating Systems', 'POSIX APIs', 'Memory Management', 'CMake / Make'],
    testPad: 'TP_SYS_SK',
  },
  {
    id: 'core-emb',
    label: 'CORE-EMB-02',
    primary: true,
    title: 'Embedded & Multiprocessing',
    skills: ['ESP32 (Xtensa LX6)', 'ESP-IDF', 'FreeRTOS SMP', 'I2C / SPI', 'TinyML (Edge Impulse)', 'MQTT'],
    testPad: 'TP_EMB_SK',
  },
  {
    id: 'core-arch',
    label: 'CORE-ARCH-03',
    primary: true,
    title: 'Architecture & Verification',
    skills: ['RISC-V (RV32I)', 'MESI Coherence', 'Fault Injection', 'rsr.ccount Profiling', 'GoogleTest', 'GDB', 'Valgrind', 'ASan', 'strace'],
    testPad: 'TP_ARCH_SK',
  },
  {
    id: 'net',
    label: 'NET-MOD-04',
    title: 'Networking',
    skills: ['TCP/IP', 'UDP', 'POSIX Sockets', 'select() / poll()', 'HTTP/1.1', 'WebSockets'],
    testPad: 'TP_NET_SK',
  },
  {
    id: 'data',
    label: 'DAT-MOD-05',
    title: 'Backend & Tooling',
    skills: ['Python', 'FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'React', 'Git'],
    testPad: 'TP_DAT_SK',
  },
];

export const EDUCATION = [
  {
    id: 'edu',
    label: 'EDU-VTU-01',
    title: 'Dr. H.N. National College of Engineering',
    lines: [
      'B.E. Computer Science & Engineering (VTU)',
      'Class of 2028 · CGPA: 9.2',
      'Core coursework: Operating Systems, Computer Architecture, Computer Networks, DBMS.',
    ],
    testPad: 'TP_EDU',
  },
  {
    id: 'nptel',
    label: 'ACH-NPTEL-01',
    title: 'NPTEL Elite + Gold',
    lines: ["Earned Elite + Gold certification in NPTEL's Java programming course, administered by IIT Kharagpur."],
    testPad: 'TP_ACH1',
  },
  {
    id: 'lead',
    label: 'ACH-LEAD-02',
    title: 'Project Leadership',
    lines: ['Guided three project teams through architecture decisions, interface contracts, and hardware/software debugging.'],
    testPad: 'TP_ACH2',
  },
];

export const LEARNING = [
  {
    id: 'ex1',
    label: 'LOG-CUR-01',
    title: 'Current Exploration',
    body: 'Deepening RISC-V microarchitecture decoding, validating MESI fault-injection blind spots, and characterizing dual-core RTOS timing behavior on ESP32.',
    testPad: 'TP_EX1',
  },
  {
    id: 'ex2',
    label: 'LOG-NXT-02',
    title: 'Next on the Bench',
    body: 'SystemVerilog RTL integration with Verilator co-simulation, Linux kernel modules & character drivers, and embedded Linux bring-up on dev boards.',
    testPad: 'TP_EX2',
  },
];

export const CONTACTS = [
  {
    id: 'email',
    label: 'PORT-SMTP',
    title: 'Email',
    value: 'prajwalnavada74@gmail.com',
    href: 'mailto:prajwalnavada74@gmail.com',
  },
  {
    id: 'linkedin',
    label: 'PORT-LINK',
    title: 'LinkedIn',
    value: 'Prajwal Navada G P',
    href: 'https://www.linkedin.com/in/prajwalnavadagp/',
  },
  {
    id: 'github',
    label: 'PORT-GIT',
    title: 'GitHub',
    value: '@Nerdtrovert',
    href: 'https://github.com/Nerdtrovert/',
  },
];

export const FOOTER = {
  line1: 'Handmade engineering workbench — systems software, embedded firmware, and computer architecture.',
  spec: 'UNIT PN-01 · REV 3.0 · STATIC BUILD · NO TRACKERS',
};

export const M2_MODULES = [
  { label: 'BAY_01 // ACTIVE', title: 'Current Research', desc: 'V-Core · Dual-Core ESP32', testPad: 'TP1' },
  { label: 'BAY_02 // FOCUS', title: 'Under the Hood', desc: 'Linux · Firmware · Arch', testPad: 'TP2' },
];

export const PENCIL_NOTE = '* bench note: keep I2C traces short (<10 cm) to limit bus capacitance.';
