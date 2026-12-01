// All site content lives here — edit this file to update the website.
// In bullet points, wrap text in **double asterisks** to make it bold.

export const profile = {
  name: 'Bhagya Patel',
  firstName: 'Bhagya',
  initials: 'bp',
  role: 'Software Engineer',
  title: 'Software Engineer II',
  company: 'Amazon',
  location: 'Toronto, Canada',
  timeZone: 'America/Toronto',
  email: 'bhagya02.p@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bhagyap/',
  github: 'https://github.com/bhagya2002',
  resume: '/Bhagya_Patel_Resume.pdf',
  instagram: 'https://www.instagram.com/look_its_bhagya/',
  // Small caption above the nav dock on the home page.
  caption: ['Software Engineer', 'Amazon Devices'],
  // Under the footer name.
  stages: ['Build', 'Learn', 'Ship', 'Repeat'],
};

// The giant word on the home page, and the word under each letter.
export const heroWord = [
  { char: 'b', label: 'Build' },
  { char: 'h', label: 'Hack' },
  { char: 'a', label: 'Automate' },
  { char: 'g', label: 'Grow' },
  { char: 'y', label: 'Yearn' },
  { char: 'a', label: 'Adapt' },
];

// The motto, split across two lines like the original.
export const motto = {
  lead: 'A software engineer with a passion for coding to make a difference.',
  rest: 'Driven by creativity, curiosity, and a dedication to pushing boundaries.',
};

export const experience = [
  {
    id: 'aura',
    company: 'Amazon',
    role: 'Software Development Engineer II',
    team: 'Devices · Ambient Understanding, Reasoning and Action (AURA)',
    period: 'Sep 2026 – Present',
    current: true,
    location: 'Toronto, ON',
    tags: ['Edge Computing', 'Java', 'vLLM', 'Strands Agents'],
    points: [
      'Repurposed the ambient speech-recognition pipeline for Amazon Retail customer-support call analysis, **cutting transcription cost 98%**, from $3.6M to $84K.',
      'Designed a low-friction enrolment flow that runs entirely on-device, modeled to **lift weekly Voice ID creation 20–30%** and add 1.4–2.1M newly recognised household members a year.',
      'Automated production support across four services with AI agents that investigate telemetry, explain failures, file evidence-rich tickets and draft fixes, **cutting resolution time 74%**.',
      'Engineered a **hybrid edge-agent runtime on NVIDIA Jetson Thor** with vLLM and the Strands Agents SDK: persistent-memory Alexa interactions fully on-device, in 2–6 seconds per warm turn.',
    ],
  },
  {
    id: 'ahsem',
    company: 'Amazon',
    role: 'Software Development Engineer I',
    team: 'Devices · Alexa Hybrid Skills Execution & Management (AHSEM)',
    period: 'Jun 2025 – Sep 2026',
    location: 'Toronto, ON',
    tags: ['Python', 'AWS', 'LangGraph', 'Alexa+'],
    points: [
      'Architected a **serverless AWS inference platform** for a 10K-concurrent, 200K-daily ambient-session target, cutting per-task compute 40% with cursor-based incremental processing.',
      'Built **Alexa’s first ambient-AI experimentation framework** with LangGraph in one week, enabling 10+ executive demos and patterns later adopted in production.',
      'Improved ambient-insight **accuracy 4× while halving LLM token usage** and reducing hallucinations 30%, with Applied Scientists on context filtering and model routing.',
      'Contributed to **Alexa+ on Echo Show 8 and Echo Show 11**.',
    ],
  },
  {
    id: 'atb-ft',
    company: 'ATB Financial',
    role: 'Software Engineer',
    team: 'Salesforce Migration · Mortgage Renewals Sustainment',
    period: 'May 2025 – Jun 2025',
    location: 'Edmonton, AB',
    tags: ['Salesforce', 'Copado'],
    points: ['Returned full-time to sustain the mortgage renewals platform on Salesforce before joining Amazon.'],
  },
  {
    id: 'atb-3',
    company: 'ATB Financial',
    role: 'Software Engineer Intern',
    team: 'Salesforce Migration · Mortgage Renewals',
    period: 'May 2024 – Dec 2024',
    location: 'Edmonton, AB',
    tags: ['Salesforce', 'Apex', 'Python', 'Playwright'],
    points: [
      'Streamlined client-support workflows with custom Apex actions and Salesforce Flows, **increasing user satisfaction 42%** and cutting case-resolution time 50%.',
      'Migrated the regression suite to Playwright (Python), **from 1 hour to 14 minutes**.',
      'Integrated GitLab merge-request and pipeline events with Google Chat, ending manual CI/CD status reporting across **20+ teams**.',
    ],
  },
  {
    id: 'atb-2',
    company: 'ATB Financial',
    role: 'Software Engineer Intern',
    team: 'Salesforce Migration · Business Banking',
    period: 'Jan 2023 – Aug 2023',
    location: 'Calgary, AB',
    tags: ['TypeScript', 'GraphQL', 'Selenium', 'Maven'],
    points: [
      'Optimized Salesforce–SAP synchronization by refactoring TypeScript services and GraphQL queries: **6× faster API responses** with 25% fewer requests.',
      'Led end-to-end test automation with Selenium (Java), **reducing setup-related failures 37%**.',
    ],
  },
  {
    id: 'atb-1',
    company: 'ATB Financial',
    role: 'Software Engineer Intern',
    team: 'System Integration · Business Banking',
    period: 'May 2022 – Aug 2022',
    location: 'Calgary, AB',
    tags: ['GitLab CI/CD', 'Jest'],
    points: ['First co-op term: built and tested integrations for business banking systems, with GitLab CI pipelines and Jest unit tests.'],
  },
];

// Two dark cards on the home page ("Work I'm proud of").
export const featured = [
  {
    name: 'Alexa+',
    org: 'Amazon',
    role: 'Software Development Engineer',
    summary: 'Ambient, on-device AI that lets Alexa understand the room and act on it.',
    timeline: 'Jun 2025 → now',
  },
  {
    name: 'Enhanced Banking',
    org: 'ATB Financial',
    role: 'Software Engineer · Salesforce migration',
    summary: 'A migration that brings everything a banker needs into one streamlined place, all within reach.',
    timeline: '2022 → 2025',
  },
];

// Rows on the Work page. Click a row to expand it.
export const work = [
  {
    name: 'Alexa+',
    variant: 'on Edge',
    org: 'Amazon',
    summary: 'Local inference that connects your whole home together, with Alexa and ambient AI running right on the device.',
    role: 'Software Development Engineer II',
    timeline: 'Sep 2026 → now',
    roles: ['aura'],
  },
  {
    name: 'Alexa+',
    variant: 'on Cloud',
    org: 'Amazon',
    summary: 'Ambient AI that lets Alexa understand the room and act on it.',
    role: 'Software Development Engineer I',
    timeline: 'Jun 2025 → Sep 2026',
    roles: ['ahsem'],
  },
  {
    name: 'Enhanced Banking',
    org: 'ATB Financial',
    summary: 'Salesforce migrations, system integration and test automation, bringing banking into one streamlined place.',
    role: 'Software Engineer · Co-op',
    timeline: '2022 → 2025',
    roles: ['atb-ft', 'atb-3', 'atb-2', 'atb-1'],
  },
];

export const projects = [
  {
    name: 'Mobility Mate',
    kind: 'Hackathon · Jan 2024',
    description:
      'An AI voice assistant that supports elderly patients through physiotherapy, personalizing responses to each patient’s history and treatment plan.',
    stack: ['React', 'Whisper', 'Firebase', 'OpenAI'],
    link: 'https://github.com/bhagya2002',
  },
];

export const about = {
  headline: 'I like turning hard problems into things that feel simple.',
  intro:
    'I’m Bhagya, a software engineer on Amazon Devices in Toronto. I build the systems that let Alexa understand what’s happening around it and act on it, often without ever leaving the device.',
  who: [
    'I’m curious by default. When something works, whether it’s a model, a pipeline or a product, I want to know why, and then I want to build my own version of it.',
    'Before Amazon, I spent four terms at ATB Financial across Calgary and Edmonton, working on system integration, test automation and a large Salesforce migration. That’s where I learned to love the unglamorous work of making things fast, reliable and easy for other engineers.',
  ],
  questions: [
    'How small can a useful model get?',
    'What should never leave the device?',
    'Why is this test flaky?',
    'Can an agent fix this before I wake up?',
    'What would make this feel instant?',
  ],
  journey: [
    { years: '2021 – 2025', title: 'Student', text: 'Software Engineering at the University of Alberta.' },
    { years: '2022 – 2025', title: 'ATB Financial', text: 'Integration, test automation and Salesforce migrations, across four terms.' },
    { years: '2025 – now', title: 'Amazon', text: 'Ambient and on-device AI for Alexa.' },
  ],
};

export const education = {
  school: 'University of Alberta',
  degree: 'Bachelor of Engineering, Software Engineering',
  period: 'Sep 2021 – Apr 2025',
  location: 'Edmonton, AB',
  gpa: '3.5 / 4.0',
};

export const skills = {
  Languages: ['Python', 'Java', 'TypeScript', 'SQL', 'Apex'],
  'AI & agents': ['LangGraph', 'Strands Agents SDK', 'vLLM', 'Edge computing'],
  'Cloud & backend': ['AWS', 'Serverless', 'GraphQL', 'Salesforce'],
  'Testing & delivery': ['Playwright', 'Selenium', 'Jest', 'GitLab CI/CD', 'Maven', 'Copado', 'Postman'],
};

export const resumeSummary =
  'Software engineer at Amazon building ambient and on-device AI for Alexa. I’ve cut a $3.6M transcription bill to $84K, shipped an agent runtime that runs entirely on NVIDIA Jetson Thor, and built AI on-call agents that resolve incidents 74% faster. Before that, four terms at ATB Financial on Salesforce migrations, integrations and test automation.';
