export interface SkillGroup {
  title: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend',
    items: [
      'Java 17 & Spring Boot',
      'Spring Security & Data JPA',
      'Node.js & Express.js',
      'REST APIs & Zod',
      'JWT, bcrypt & RBAC',
    ],
  },
  {
    title: 'Distributed Systems',
    items: [
      'RabbitMQ (AMQP)',
      'Event-Driven Architecture',
      'Microservices',
      'Async Workers & Cron Batching',
      'State Machines & Rate Limiting',
    ],
  },
  {
    title: 'AI',
    items: [
      'LangGraph & LangChain',
      'Model Context Protocol (MCP)',
      'Gemini API & Ollama (Gemma 3)',
      'RAG & Atlas Vector Search',
      'Structured Outputs & Prompting',
    ],
  },
  {
    title: 'Data & Cloud',
    items: [
      'PostgreSQL & Drizzle ORM',
      'MongoDB & Redis',
      'AWS S3 & CloudFront',
      'FFmpeg & Git',
      'C++, TypeScript & Python',
    ],
  },
];
