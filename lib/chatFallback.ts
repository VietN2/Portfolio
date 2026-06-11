// Rule-based answers used when no ANTHROPIC_API_KEY is configured
// (or the API call fails). Keeps the chatbot functional everywhere.

type Rule = { keywords: string[]; answer: string };

const rules: Rule[] = [
  {
    keywords: ["cpu", "verilog", "hardware", "fpga", "processor"],
    answer:
      "Viet designed a 4-bit CPU from scratch in Verilog — accumulator-based, multi-cycle (FETCH → DECODE → EXECUTE), with a 15-instruction ISA across 7 modules. It runs three self-checking test programs, and his favourite war story is diagnosing a control-signal latching bug through waveform analysis. Repo: github.com/VietN2/4-Bit-CPU",
  },
  {
    keywords: ["focusflow", "dashboard", "productivity", "adhd", "agent"],
    answer:
      "FocusFlow is Viet's current project: a full-stack productivity dashboard designed around a Claude agent that will triage raw brain dumps into tasks, reminders, ideas, and notes by mutating the database through structured tool use. Stack: Next.js, TypeScript, Tailwind, Prisma, Vitest. It's in active development, early stage — he's building it because he'll use it daily.",
  },
  {
    keywords: ["plant", "arduino", "watering", "embedded", "matlab"],
    answer:
      "The Plant Watering System is a solo embedded project: an Arduino reads soil moisture in real time and automates irrigation, with live sensor data visualized in MATLAB. Viet owned it end to end — hardware, firmware, and the data layer.",
  },
  {
    keywords: ["project", "built", "build", "portfolio", "work on"],
    answer:
      "Viet's main projects: a 4-bit CPU written from scratch in Verilog (complete, on GitHub), FocusFlow — an AI productivity dashboard using Claude API tool use (in development), an Arduino plant watering system with MATLAB telemetry, and this site itself. All built from scratch, no tutorials.",
  },
  {
    keywords: ["skill", "language", "stack", "tech", "know", "framework"],
    answer:
      "Languages: Java (strongest), C/C++, Python, TypeScript/JavaScript, SQL, Bash, Verilog, Assembly. Frameworks: React, Next.js, Node.js, Tailwind, Prisma. Tools: Git, GitHub Actions, Docker, AWS, Linux. AI: Claude API, OpenAI API, agents and tool use.",
  },
  {
    keywords: ["experience", "job", "lifeguard", "outlier", "trainer", "toronto"],
    answer:
      "Viet is a Pool-in-Charge / Lifeguard Supervisor for the City of Toronto (since June 2023) — leading a team of 4–5 guards with zero critical incidents. He also worked as an AI Trainer at Outlier, evaluating LLM outputs and flagging failure cases on coding and reasoning tasks.",
  },
  {
    keywords: ["school", "university", "york", "education", "degree", "study", "graduate"],
    answer:
      "Viet is studying Computer Engineering (B.Eng.) at York University in Toronto, expected to graduate in April 2028. Coursework includes data structures and algorithms, computer organization, OOP, and embedded systems.",
  },
  {
    keywords: ["contact", "email", "reach", "linkedin", "github", "hire", "connect"],
    answer:
      "Email: vietnguy05@gmail.com · GitHub: github.com/VietN2 · LinkedIn: linkedin.com/in/viet-nguyen-978305338. He's based in Toronto and open to software engineering, full-stack, cloud, and AI internships.",
  },
  {
    keywords: ["resume", "cv"],
    answer:
      "You can download Viet's resume directly from this site — hit the Resume link in the header. Short version: Computer Engineering at York, CPU built in Verilog, full-stack AI work with the Claude API, and leadership experience with the City of Toronto.",
  },
  {
    keywords: ["intern", "looking", "available", "opportunit", "open to"],
    answer:
      "Viet is looking for software engineering, full-stack, cloud, and AI/ML internships — Toronto or remote. Best way to reach him: vietnguy05@gmail.com.",
  },
  {
    keywords: ["hobby", "hobbies", "fun", "guitar", "climb", "outside"],
    answer:
      "Outside of engineering: guitar (a 60+ song repertoire), bouldering in the V4–V5 range, snowboarding, and learning Korean. He also supervises pools for the City of Toronto, which makes for better leadership stories than most group projects.",
  },
];

export const fallbackDefault =
  "I can tell you about Viet's projects (the 4-bit CPU, FocusFlow, the plant watering system), his skills, experience, education, or how to contact him. What would you like to know?";

export function answerFromRules(question: string): string {
  const q = question.toLowerCase();
  let best: { rule: Rule; hits: number } | null = null;
  for (const rule of rules) {
    const hits = rule.keywords.filter((k) => q.includes(k)).length;
    if (hits > 0 && (!best || hits > best.hits)) {
      best = { rule, hits };
    }
  }
  return best ? best.rule.answer : fallbackDefault;
}
