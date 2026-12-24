export interface SkillAttribute {
  name: string;
  tier: 'Primary Weapon' | 'Match-Ready' | 'Active Arsenal' | 'Foundation';
  context: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  readinessLabel: string;
  readinessLevel: number; // Visual bar only (not a fake FIFA rating — represents CV/project focus proportion)
  items: SkillAttribute[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    code: 'ATK',
    title: 'Backend Engineering',
    subtitle: 'Production REST APIs, Security & Service Boundaries',
    readinessLabel: 'Core Engine',
    readinessLevel: 94,
    items: [
      { name: 'Java 17 & Spring Boot', tier: 'Primary Weapon', context: 'StreamVault, PassNikaal' },
      { name: 'Node.js & Express.js', tier: 'Primary Weapon', context: 'AI Gardener, DSA Interviewer, Auth' },
      { name: 'Spring Security & JWT', tier: 'Match-Ready', context: 'RBAC, OTP, httpOnly cookies' },
      { name: 'REST API Design & Zod', tier: 'Match-Ready', context: 'Validation, rate limiting, DTOs' },
    ],
  },
  {
    id: 'distributed',
    code: 'MID',
    title: 'Distributed Systems',
    subtitle: 'Event-Driven Pipelines & Asynchronous Decoupling',
    readinessLabel: 'Playmaker',
    readinessLevel: 90,
    items: [
      { name: 'RabbitMQ (AMQP)', tier: 'Primary Weapon', context: 'Topic exchanges, typed DTO queues' },
      { name: 'Microservices Architecture', tier: 'Match-Ready', context: '3-service VOD + cutoff batching' },
      { name: 'Async Job Processing', tier: 'Match-Ready', context: 'FFmpeg workers & @Scheduled crons' },
      { name: 'State Machines & Concurrency', tier: 'Match-Ready', context: 'Atomic transitions & DB constraints' },
    ],
  },
  {
    id: 'ai',
    code: 'CAM',
    title: 'AI Engineering',
    subtitle: 'Multi-Agent Orchestration, RAG & Schema-Grounded LLMs',
    readinessLabel: 'Tactical Edge',
    readinessLevel: 88,
    items: [
      { name: 'Gemini API & Gemma 3', tier: 'Primary Weapon', context: 'Multimodal & structured JSON output' },
      { name: 'Multi-Agent Pipelines', tier: 'Match-Ready', context: 'Deterministic controller + evaluator agents' },
      { name: 'RAG & Vector Databases', tier: 'Match-Ready', context: 'MongoDB Atlas Vector Search, pre-filters' },
      { name: 'Prompt & Context Engineering', tier: 'Match-Ready', context: 'Externalized prompts & rolling summaries' },
    ],
  },
  {
    id: 'databases',
    code: 'DEF',
    title: 'Databases & Persistence',
    subtitle: 'Relational Integrity, Document Stores & Caching',
    readinessLabel: 'Backline',
    readinessLevel: 88,
    items: [
      { name: 'PostgreSQL', tier: 'Primary Weapon', context: 'PassNikaal, StreamVault, File Vault' },
      { name: 'MongoDB & Mongoose', tier: 'Primary Weapon', context: 'AI Gardener, DSA Interviewer, DreamGPT' },
      { name: 'Spring Data JPA & Drizzle ORM', tier: 'Match-Ready', context: 'Type-safe queries & schema DDL' },
      { name: 'Redis', tier: 'Active Arsenal', context: 'Caching & rate-limit concepts' },
    ],
  },
  {
    id: 'languages-cs',
    code: 'CAP',
    title: 'Languages & Core CS',
    subtitle: 'Competitive Programming Rigor & Systems Fundamentals',
    readinessLabel: 'Club Captain',
    readinessLevel: 92,
    items: [
      { name: 'Java & C++', tier: 'Primary Weapon', context: 'Preferred languages for backend & DSA' },
      { name: 'JavaScript, TypeScript & Python', tier: 'Match-Ready', context: 'Full-stack services & AI tooling' },
      { name: 'DSA & System Design', tier: 'Primary Weapon', context: '750+ solved, Graphs, DP, Greedy' },
      { name: 'OS, DBMS, CN & OOP', tier: 'Foundation', context: 'NIT Hamirpur CSE core curriculum' },
    ],
  },
  {
    id: 'infra',
    code: 'GK',
    title: 'Cloud & Infrastructure',
    subtitle: 'Storage, CDN Delivery, Media & Developer Tooling',
    readinessLabel: 'Shot Stopper',
    readinessLevel: 84,
    items: [
      { name: 'AWS S3 & CloudFront', tier: 'Match-Ready', context: 'Presigned uploads & HLS CDN delivery' },
      { name: 'FFmpeg Media Pipelines', tier: 'Match-Ready', context: 'Multi-bitrate HLS packaging' },
      { name: 'Git, Maven & Linux', tier: 'Match-Ready', context: 'Daily build & version control' },
      { name: 'Docker', tier: 'Active Arsenal', context: 'Containerized local Postgres & RabbitMQ' },
    ],
  },
];
