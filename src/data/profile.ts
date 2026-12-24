export interface PlayerDossierField {
  label: string;
  value: string;
  sublabel?: string;
}

export const PLAYER_PROFILE = {
  name: 'AKSHAT MANI TRIPATHI',
  shortName: 'AKSHAT M. TRIPATHI',
  squadNumber: '07',
  tagline: 'Building Intelligent Systems. Engineering What Comes Next.',
  supportingLine:
    'Software Engineer focused on backend systems, distributed architectures and intelligent AI applications.',
  positioning: 'Software Engineer · Backend Engineering · Distributed Systems · AI Engineering',
  clubStatus: 'Free Agent · Open to SDE & Backend Roles (Remote / On-Site)',
  academy: 'National Institute of Technology, Hamirpur',
  degree: 'B.Tech in Computer Science and Engineering',
  tenure: '2023 – 2027',
  cgpa: '8.12 / 10',
  email: 'iamak2407@gmail.com',
  links: {
    githubPrimary: 'https://github.com/the-curious-lad',
    githubSecondary: 'https://github.com/iam-akshat01',
    linkedin: 'https://www.linkedin.com/in/akshat-mani-tripathi-81903928b/',
    leetcode: 'https://leetcode.com/u/iamakshat2407/',
    codeforces: 'https://codeforces.com/profile/iam_akshat__',
  },
  dossier: [
    {
      label: 'Position',
      value: 'Software Engineer',
      sublabel: 'Backend & Distributed Systems',
    },
    {
      label: 'Preferred Foot',
      value: 'Java · C++',
      sublabel: 'With TypeScript, JavaScript & Python',
    },
    {
      label: 'Play Style',
      value: 'Event-Driven Architecture',
      sublabel: 'Microservices · Async Pipelines · AI Agents',
    },
    {
      label: 'Key Strength',
      value: 'Problem Solving',
      sublabel: '750+ DSA · System Design · Clean Contracts',
    },
    {
      label: 'Current Club',
      value: 'Open for Transfer',
      sublabel: 'Seeking SDE / Backend / AI Eng (Remote & Hybrid)',
    },
    {
      label: 'Academy',
      value: 'NIT Hamirpur',
      sublabel: 'B.Tech CSE (2023–2027) · CGPA 8.12',
    },
  ] satisfies PlayerDossierField[],
  narrative: [
    'Computer Science undergraduate at NIT Hamirpur building backend systems where services communicate reliably under async load, strict state machines, and clear data contracts — not just CRUD endpoints on the happy path.',
    'My core foundation sits in Java, C++, Spring Boot, Node.js, PostgreSQL, and RabbitMQ message-driven pipelines, paired with competitive programming discipline across 750+ solved algorithmic problems.',
    'Increasingly, I bring that same systems rigor into AI engineering — structuring deterministic controllers around multi-agent LLM workflows, vector search retrieval, and schema-validated outputs.',
  ],
};
