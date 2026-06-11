// Single source of truth for everything displayed on the site.
// Edit here, not in the components.

export const site = {
  name: "Viet Nguyen",
  firstName: "Viet",
  lastName: "Nguyen",
  heroRoles: [
    "Computer Engineering Student",
    "Full-Stack",
    "Building Systems & AI",
    "Software Developer",
  ],
  location: "Toronto, ON",
  email: "vietnguy05@gmail.com",
  github: "https://github.com/VietN2",
  githubHandle: "VietN2",
  linkedin: "https://www.linkedin.com/in/viet-nguyen-978305338",
  resumePath: "/Viet-Nguyen-Resume.pdf",
};

export const about = {
  paragraphs: [
    "I'm a computer engineering student at York University in Toronto. I like building things from the ground up so I actually understand how they work — last year that meant designing a 4-bit CPU in Verilog, module by module, and debugging it through waveform traces until the test programs passed.",
    "Right now I'm building FocusFlow, a productivity dashboard designed around a Claude agent that will triage raw brain dumps into structured tasks through direct database tool use. It started as a tool I needed myself, which is the best reason to keep shipping.",
    "Away from a keyboard I supervise lifeguards for the City of Toronto, climb V4–V5 boulders, and keep adding to a 60-plus song guitar repertoire.",
  ],
};

export type Stat = { value: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 15, suffix: "", label: "instructions in my CPU's custom ISA" },
  { value: 7, suffix: "", label: "Verilog modules, built and verified solo" },
  { value: 3, suffix: "+", label: "years leading aquatics teams" },
  { value: 4, suffix: "", label: "projects built from scratch — no tutorials" },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  status: "Complete" | "In development";
  tagline: string;
  description: string[];
  highlights: string[];
  stack: string[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "cpu",
    index: "01",
    title: "4-Bit CPU",
    status: "Complete",
    tagline: "A working CPU designed from scratch in Verilog",
    description: [
      "An accumulator-based, multi-cycle CPU with a 15-instruction ISA, built module by module: ALU, program counter, registers, instruction and data memory, and an FSM control unit.",
      "The full CPU runs three self-checking test programs covering arithmetic, conditional branching, and carry/zero flag behaviour, with a dedicated ALU testbench verifying every operation and its edge cases.",
    ],
    highlights: [
      "Diagnosed a control-signal latching bug through waveform analysis — the accumulator write enable stayed high into the next FETCH cycle and corrupted stores",
      "Self-checking testbench with program selection via plusargs and a simulation watchdog",
      "Multi-cycle FETCH → DECODE → EXECUTE datapath with a proper FSM, not a single-cycle shortcut",
    ],
    stack: ["Verilog", "Icarus Verilog", "GTKWave", "Assembly"],
    link: { label: "github.com/VietN2/4-Bit-CPU", href: "https://github.com/VietN2/4-Bit-CPU" },
  },
  {
    slug: "focusflow",
    index: "02",
    title: "FocusFlow",
    status: "In development",
    tagline: "AI productivity dashboard that turns brain dumps into structured tasks",
    description: [
      "A full-stack dashboard designed around how ADHD brains actually work: dump unstructured thoughts into an inbox, and a Claude agent classifies them into tasks, reminders, ideas, and notes — by mutating the database through structured tool use, not just generating text. That agent is the core feature in active development.",
      "The daily view is built around a hard top-3 task limit and a visual habit tracker to cut decision friction. Schema and data models are in place; I'm building it because I'll use it every day.",
    ],
    highlights: [
      "Architecture centred on Claude API tool use that writes to the database — agent actions, not chat output",
      "Daily top-3 task surfacing designed to reduce choice paralysis",
      "Schema-first, typed end to end by design: Next.js App Router, Prisma, Zod, Vitest",
    ],
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Prisma", "Claude API", "Vitest"],
    link: { label: "github.com/VietN2", href: "https://github.com/VietN2" },
  },
  {
    slug: "plant",
    index: "03",
    title: "Plant Watering System",
    status: "Complete",
    tagline: "Embedded irrigation automation with live sensor telemetry",
    description: [
      "A solo embedded project: an Arduino reads soil moisture in real time and drives irrigation automatically, with live sensor readings streamed into MATLAB for visualization and performance analysis.",
      "End-to-end ownership — hardware wiring, firmware, and the data visualization layer.",
    ],
    highlights: [
      "Real-time sensor sampling driving a physical actuator",
      "MATLAB pipeline for visualizing live readings over time",
    ],
    stack: ["Arduino", "C/C++", "MATLAB"],
    link: { label: "github.com/VietN2", href: "https://github.com/VietN2" },
  },
  {
    slug: "portfolio",
    index: "04",
    title: "This Site",
    status: "Complete",
    tagline: "Hand-built portfolio with a Claude-powered chatbot",
    description: [
      "No template, no UI kit. A monochrome, editorial layout with a custom cursor, a mouse-following spotlight grid, and a chatbot that answers questions about me through the Claude API — with a rule-based fallback so it works even without a key.",
    ],
    highlights: [
      "Claude API (Haiku) chatbot behind a Next.js API route",
      "Custom dual-element cursor with mix-blend-mode inversion",
      "Light/dark theme with no flash on load",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Claude API"],
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Pool-in-Charge / Lifeguard Supervisor",
    org: "City of Toronto",
    period: "Jun 2023 — Present",
    location: "Toronto, ON",
    points: [
      "Lead safety operations for a high-traffic public facility — zero critical incidents through proactive monitoring and rapid response",
      "Coordinate a team of 4–5 lifeguards, delegating tasks and making the calls during emergencies",
    ],
  },
  {
    role: "AI Trainer",
    org: "Outlier",
    period: "Oct 2024 — 2025",
    location: "Remote",
    points: [
      "Evaluated and improved LLM outputs by identifying failure cases and providing structured feedback on coding and reasoning tasks",
      "Worked within strict quality guidelines to keep reliability high across large-scale datasets",
    ],
  },
];

export const education = {
  school: "York University",
  degree: "B.Eng. Computer Engineering",
  period: "Expected Apr 2028",
  location: "Toronto, ON",
  coursework: [
    "Data Structures & Algorithms",
    "Computer Organization",
    "Object-Oriented Programming",
    "Embedded Systems",
    "Electricity & Magnetism",
  ],
};

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Java", "C/C++", "Python", "TypeScript", "JavaScript", "Bash", "Verilog", "Assembly"],
  },
  {
    label: "Frameworks",
    items: ["React", "Next.js", "Node.js", "Tailwind CSS", "REST APIs", "Prisma"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub Actions", "Docker", "AWS (EC2 / S3 / Lambda)", "Linux / Unix", "Icarus Verilog / GTKWave", "Vitest"],
  },
  {
    label: "AI",
    items: ["Claude API", "OpenAI API", "AI Agents", "Tool Use", "Prompt Engineering"],
  },
];
