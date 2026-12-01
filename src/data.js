// All site content lives here — edit this file to update the website.

export const profile = {
  name: 'Bhagya Patel',
  initials: 'bp',
  role: 'Software Engineer',
  company: 'Amazon',
  location: 'Toronto, Canada',
  email: 'bhagya02.p@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bhagyap/',
  github: 'https://github.com/bhagya2002',
  resume: '/Bhagya_Patel_Resume.pdf',
  // Motto — words wrapped in [brackets] get the marker highlight.
  motto:
    'with a [passion] for coding to make a difference, driven by [creativity], [curiosity], and a dedication to [pushing boundaries].',
  intro:
    "I'm a Software Engineer at Amazon in Toronto, building ambient and on-device AI for Alexa — from serverless inference platforms to agents that run entirely on the edge.",
};

export const about = [
  "I'm Bhagya — a software engineer on Amazon Devices in Toronto. Today I work on AURA (Ambient Understanding, Reasoning and Action), where I build the systems that let Alexa understand what's happening around it and act on it, often without ever leaving the device.",
  "Before Amazon, I spent four terms at ATB Financial across Calgary and Edmonton, working on system integration, test automation and a large Salesforce migration for business banking and mortgage renewals. That's where I learned to love the unglamorous work of making things fast, reliable and easy for other engineers.",
  'I studied Software Engineering at the University of Alberta. Outside of work I like hackathons, tinkering with new models and tools, and figuring out how AI can make technology feel a little more human.',
];

export const education = {
  school: 'University of Alberta',
  degree: 'Bachelor of Engineering — Software Engineering',
  period: 'Sep 2021 – Apr 2025',
  location: 'Edmonton, AB',
  detail: 'Cumulative GPA: 3.5 / 4.0',
};

export const skills = {
  Languages: ['Python', 'Java', 'TypeScript', 'SQL', 'Apex'],
  'AI & Agents': ['LangGraph', 'Strands Agents SDK', 'vLLM', 'Edge Computing'],
  'Cloud & Backend': ['AWS', 'Serverless', 'GraphQL', 'Salesforce'],
  'Testing & Delivery': ['Playwright', 'Selenium', 'Jest', 'GitLab CI/CD', 'Maven', 'Copado', 'Postman'],
};

export const experience = [
  {
    company: 'Amazon',
    role: 'Software Development Engineer II',
    team: 'Devices — Ambient Understanding, Reasoning and Action (AURA)',
    period: 'Sep 2026 — Present',
    start: '2026',
    location: 'Toronto, ON',
    tags: ['Edge Computing', 'Java', 'vLLM', 'Strands Agents'],
    points: [
      'Repurposed the ambient speech-recognition pipeline for Amazon Retail customer-support call analysis, cutting the team’s transcription cost 98% — from $3.6M to $84K.',
      'Designed a low-friction enrolment flow that runs entirely on-device, modeled to lift weekly Voice ID creation 20–30% and add 1.4–2.1M newly recognised household members a year.',
      'Automated production support across four services with AI agents that investigate telemetry, explain failures, file evidence-rich tickets and draft fixes for review — cutting resolution time 74%.',
      'Engineered a hybrid edge-agent runtime on NVIDIA Jetson Thor with vLLM and the Strands Agents SDK, delivering persistent-memory Alexa interactions fully on-device in 2–6s per warm turn.',
    ],
  },
  {
    company: 'Amazon',
    role: 'Software Development Engineer I',
    team: 'Devices — Alexa Hybrid Skills Execution & Management (AHSEM)',
    period: 'Jun 2025 — Sep 2026',
    start: '2025',
    location: 'Toronto, ON',
    tags: ['Python', 'AWS', 'LangGraph', 'Alexa+'],
    points: [
      'Architected a serverless AWS inference platform for a 10K-concurrent, 200K-daily ambient-session target, cutting per-task compute 40% with cursor-based incremental processing.',
      'Built Alexa’s first ambient-AI experimentation framework with LangGraph in one week, enabling 10+ executive demos and establishing patterns later adopted in production.',
      'Improved ambient-insight accuracy 4× while halving LLM token usage and reducing hallucinations 30%, partnering with Applied Scientists on context filtering and model routing.',
      'Contributed to Alexa+ on Echo Show 8 and Echo Show 11.',
    ],
  },
  {
    company: 'ATB Financial',
    role: 'Software Engineer',
    team: 'Salesforce Migration — Mortgage Renewals Sustainment',
    period: 'May 2025 — Jun 2025',
    start: '2025',
    location: 'Edmonton, AB',
    tags: ['Salesforce', 'Copado'],
    points: ['Returned full-time to support and sustain the mortgage renewals platform on Salesforce before joining Amazon.'],
  },
  {
    company: 'ATB Financial',
    role: 'Software Engineer Intern',
    team: 'Salesforce Migration — Mortgage Renewals',
    period: 'May 2024 — Dec 2024',
    start: '2024',
    location: 'Edmonton, AB',
    tags: ['Salesforce', 'Apex', 'Python', 'Playwright'],
    points: [
      'Streamlined client-support workflows with custom Apex actions and Salesforce Flows, increasing user satisfaction 42% and cutting case-resolution time 50%.',
      'Migrated the regression suite to Playwright (Python), reducing run time from 1 hour to 14 minutes.',
      'Integrated GitLab merge-request and pipeline events with Google Chat, eliminating manual CI/CD status reporting across 20+ teams.',
    ],
  },
  {
    company: 'ATB Financial',
    role: 'Software Engineer Intern',
    team: 'Salesforce Migration — Business Banking',
    period: 'Jan 2023 — Aug 2023',
    start: '2023',
    location: 'Calgary, AB',
    tags: ['TypeScript', 'GraphQL', 'Selenium', 'Maven'],
    points: [
      'Optimized Salesforce–SAP synchronization by refactoring TypeScript services and GraphQL queries — 6× faster API responses with 25% fewer requests.',
      'Led end-to-end test automation with Selenium (Java), reducing setup-related failures by 37% and extending coverage across all major features.',
    ],
  },
  {
    company: 'ATB Financial',
    role: 'Software Engineer Intern',
    team: 'System Integration — Business Banking',
    period: 'May 2022 — Aug 2022',
    start: '2022',
    location: 'Calgary, AB',
    tags: ['GitLab CI/CD', 'Jest'],
    points: ['First co-op term: built and tested integrations for business banking systems, with CI pipelines in GitLab and unit testing in Jest.'],
  },
];

export const projects = [
  {
    name: 'Edge Agent Runtime',
    year: '2026',
    kind: 'Work · Amazon',
    description:
      'A hybrid agent runtime on NVIDIA Jetson Thor that gives Alexa persistent memory and consent-based voice and face enrollment — all on-device, 2–6 seconds per warm turn.',
    stack: ['vLLM', 'Strands Agents SDK', 'Jetson Thor'],
    metric: '100% on-device',
  },
  {
    name: 'AI On-Call Agents',
    year: '2026',
    kind: 'Work · Amazon',
    description:
      'Agents that investigate telemetry, explain failures to non-technical testers, file evidence-rich tickets and draft fixes for human review across four services.',
    stack: ['LLM Agents', 'AWS', 'Observability'],
    metric: '−74% resolution time',
  },
  {
    name: 'Ambient-AI Experimentation Framework',
    year: '2025',
    kind: 'Work · Amazon',
    description:
      'Alexa’s first framework for prototyping ambient-AI experiences, built in a week. Its configuration, evaluation and context patterns were later adopted in production.',
    stack: ['LangGraph', 'Python', 'AWS'],
    metric: '10+ exec demos',
  },
  {
    name: 'Mobility Mate',
    year: '2024',
    kind: 'Hackathon',
    description:
      'An AI voice assistant that supports elderly patients through physiotherapy, personalizing responses based on each patient’s history and treatment plan.',
    stack: ['React', 'Whisper', 'Firebase', 'OpenAI'],
    metric: '$135M market',
    link: 'https://github.com/bhagya2002',
  },
  {
    name: 'Playwright Regression Suite',
    year: '2024',
    kind: 'Work · ATB Financial',
    description:
      'Migrated a slow, flaky regression suite to Playwright (Python), making it more reliable and fast enough to run on every change.',
    stack: ['Playwright', 'Python', 'GitLab CI'],
    metric: '1h → 14 min',
  },
  {
    name: 'CI/CD → Google Chat',
    year: '2024',
    kind: 'Work · ATB Financial',
    description:
      'Wired GitLab merge-request and pipeline events into Google Chat, so 20+ teams stopped reporting build status by hand.',
    stack: ['GitLab', 'Webhooks', 'Google Chat'],
    metric: '20+ teams',
  },
];
