export interface ProjectTrophy {
  id: string;
  trophyNumber: string;
  competitionTier: string;
  year: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  keyContribution: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  flagship?: boolean;
  architectureFlow: string[];
  verifiedHighlights: string[];
  engineeringTradeoffs: string[];
  honestScope: string;
}

export const PROJECTS: ProjectTrophy[] = [
  {
    id: 'streamvault',
    trophyNumber: 'I',
    competitionTier: 'Distributed Systems Cup',
    year: '2025',
    name: 'StreamVault',
    subtitle: 'Event-Driven Distributed Video Processing Platform',
    shortDescription:
      'Three independently deployable Spring Boot microservices orchestrating presigned S3 video uploads, RabbitMQ async transcoding into adaptive HLS bitrates, CloudFront delivery, and email notifications.',
    keyContribution:
      'Decoupled the upload, FFmpeg transcoding, and SMTP notification stages across two RabbitMQ queues on a topic exchange so raw video bytes never touch the API server.',
    stack: [
      'Java 17',
      'Spring Boot 4',
      'RabbitMQ',
      'PostgreSQL',
      'AWS S3',
      'CloudFront',
      'FFmpeg',
      'Next.js 15',
      'HLS.js',
    ],
    repoUrl: 'https://github.com/the-curious-lad/System-design-Streaming-Project',
    flagship: true,
    architectureFlow: [
      'Next.js client requests presigned PUT URL (POST /api/upload/url)',
      'Browser streams video directly to AWS S3 via AWS SDK v2 presigned URL',
      'Callback (POST /api/upload/complete) persists metadata & publishes VideoProcessingMessage',
      'transcoding-worker consumes video.transcode & runs FFmpeg (1080p / 720p / 480p HLS)',
      'HLS playlists pushed to S3, state flips READY, served via CloudFront CDN',
      'notification-worker consumes video.notification & dispatches SMTP confirmation',
    ],
    verifiedHighlights: [
      'Three separate Spring Boot services (streamingv2, transcoding-worker, notification-worker) sharing only explicit AMQP message DTO contracts.',
      'Direct browser-to-S3 upload flow prevents API server memory saturation during multi-megabyte uploads.',
      'VideoStatus state machine persisted via Spring Data JPA across async transitions.',
      'Includes Next.js 15 App Router frontend (streamvault/) with HLS.js adaptive playback.',
    ],
    engineeringTradeoffs: [
      'Chose presigned S3 URLs over multipart API proxying to keep core API stateless and lightweight.',
      'Used topic exchange routing (video.transcode / video.notification) for clean future fan-out.',
    ],
    honestScope:
      'Spring Security currently permits endpoints (JWT layer noted as next step), and queue dead-letter retries and unit tests beyond contextLoads() remain open roadmap items.',
  },
  {
    id: 'passnikaal',
    trophyNumber: 'II',
    competitionTier: 'Campus Systems Shield',
    year: '2025',
    name: 'PassNikaal',
    subtitle: 'Cryptographic Outpass & Campus Movement Ecosystem',
    shortDescription:
      'Full-stack residential university outpass system pairing a Spring Boot core API and a scheduled 9:00 PM curfew batch microservice with a Next.js 16 four-role portal and webcam QR scanner.',
    keyContribution:
      'Engineered an atomic outpass lifecycle state machine backed by PostgreSQL constraints, 256-bit ZXing QR tokens, and automated daily cutoff escalation.',
    stack: [
      'Java 17',
      'Spring Boot 3.3',
      'Spring Security',
      'PostgreSQL 16',
      'ZXing QR',
      'Bucket4j',
      'Next.js 16',
      'React 19',
      'jsQR',
    ],
    repoUrl: 'https://github.com/the-curious-lad/PassNikaal',
    flagship: true,
    architectureFlow: [
      'Student verifies institutional email via 6-digit OTP and submits Market or Home pass',
      'Warden/Approver reviews segregated queues with single or bulk batch approval',
      'QrService binds a 256-bit random token and streams a 300×300 ZXing PNG (no PII inside QR)',
      'Gate Guard verifies via live webcam (jsQR), QR image upload, or roll-number fallback',
      'cutoff-service @Scheduled 9:00 PM job flags EXITED passes as NOT_RETURNED & prunes stale QRs',
    ],
    verifiedHighlights: [
      'Dedicated portals for Student, Approver/Warden, Gate Guard, and Campus Admin.',
      'Server-side anti-replay verification: QR encodes only an opaque token, never student PII.',
      'Includes Bucket4j rate limiting and integration test suites (AuthFlowTest, ConcurrencyTest, OutpassLifecycleTest).',
    ],
    engineeringTradeoffs: [
      'Split scheduled curfew processing into cutoff-service (port 8081) so batch sweeps never contend with live gate-scan latency.',
      'Client-side jsQR webcam decoding lets campus guards scan phones using standard laptops without dedicated hardware.',
    ],
    honestScope:
      'Core web platform, two backend services, and integration tests are implemented; native mobile app and SMS/WhatsApp alerts are future roadmap items.',
  },
  {
    id: 'ai-gardener',
    trophyNumber: 'III',
    competitionTier: 'Agentic AI Trophy',
    year: '2026',
    name: 'AI Gardener',
    subtitle: 'Multimodal RAG & Phase-Aware Agentic Orchestrator',
    shortDescription:
      'Open-weight AI gardening platform built on Gemma 3 4B and MongoDB Atlas Vector Search implementing a KNOW → PLAN → ACT → OBSERVE → UPDATE loop with leaf photo diagnosis and bounded context memory.',
    keyContribution:
      'Designed a modular Query Rewriter, Zod-validated structured LLM pipeline, and rolling Context Summarizer with pre-filtered 768-dim vector retrieval across 2,174+ plant records.',
    stack: [
      'Node.js 20',
      'Express',
      'MongoDB Atlas',
      'Vector Search',
      'Gemma 3 (Ollama)',
      'Zod',
      'Vanilla JS',
    ],
    repoUrl: 'https://github.com/the-curious-lad/ai-gardener',
    flagship: true,
    architectureFlow: [
      'Query Rewriter detects intent and requests only missing context (location, area, sunlight)',
      'Pre-filtered 768-dim Atlas Vector Search queries plant_health_knowledge & climate datasets',
      'Phase-aware Planner generates PLANTING / GROWING / MAINTENANCE daily tasks',
      'Gemma 3 multimodal Photo Reader emits observational JSON (never mutates DB directly)',
      'Rolling Context Summarizer compresses history beyond threshold while keeping raw logs intact',
    ],
    verifiedHighlights: [
      'Every LLM structured output is validated against Zod schemas before any state update.',
      'Includes automatic in-memory cosine similarity fallback if Atlas Vector Search index is unavailable.',
      'Verified by an 8-case deterministic test script (scripts/verify-all-tests.js) covering clarification, vector retrieval, photo diagnosis, and context window bounding.',
    ],
    engineeringTradeoffs: [
      'Consolidated 17 knowledge_types into a single MongoDB collection with pre-filters instead of managing fragmented tables.',
      'Kept vision strictly observational so the Planner mediates all state transitions.',
    ],
    honestScope:
      'Backed by verified code and 8-case orchestration test suite; previously listed Render preview URL currently returns 404, so source repository is linked.',
  },
  {
    id: 'ai-dsa-interviewer',
    trophyNumber: 'IV',
    competitionTier: 'Multi-Agent Systems Cup',
    year: '2025',
    name: 'AI DSA Interviewer',
    subtitle: 'Stage-Driven Multi-Agent Technical Interview Simulator',
    shortDescription:
      'Structured technical interview simulator separating deterministic stage control from five specialized Gemini-powered evaluator agents, paired with a Monaco Editor coding workspace.',
    keyContribution:
      'Enforced a "Controller is the Judge, Agents are Evaluators" architecture across 5 sequential interview stages with 6 externalized prompt templates.',
    stack: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Gemini API',
      'Zod',
      'React',
      'Vite',
      'Monaco Editor',
    ],
    repoUrl: 'https://github.com/the-curious-lad/AI-DSA-Interviewer',
    architectureFlow: [
      'Session initialized in MongoDB with problem snapshot & stage = PROBLEM_UNDERSTANDING',
      'Stage 1–2: Problem Understanding & Approach Discussion agents score clarity (loop & hints if < pass threshold)',
      'Stage 3–4: Monaco Editor code submission evaluated by Coding & Code Review agents',
      'Stage 5: Report Agent compiles structured feedback and evaluationHistory',
    ],
    verifiedHighlights: [
      '6 externalized prompt files decouple prompt engineering from Express/Mongoose orchestration logic.',
      'Deterministic stageService controls retries, hint generation after 2 failed attempts, and advancement rules.',
      'Full-stack workspace with React + Monaco Editor + ReportDashboard.',
    ],
    engineeringTradeoffs: [
      'Isolated LLM agents as pure stateless scorers so prompt hallucinations cannot skip interview stages.',
    ],
    honestScope:
      'Multi-agent stage pipeline, Mongoose session/profile models, and Monaco UI are implemented; question snapshot notes future PostgreSQL sync.',
  },
  {
    id: 'auth-file-management',
    trophyNumber: 'V',
    competitionTier: 'Security & RBAC Plate',
    year: '2025',
    name: 'Secure Auth & File Service',
    subtitle: 'OTP Verification Pipeline & Role-Based File Storage APIs',
    shortDescription:
      'Two standalone Express 5 backend services built to harden authentication and authorization: a MongoDB OTP/JWT auth server and a PostgreSQL + Drizzle ORM role-based file vault.',
    keyContribution:
      'Implemented layered controller/service/middleware/validator architecture with Zod input schemas, IP rate limiting, bcrypt+pepper hashing, httpOnly JWT cookies, and Admin/User file ownership guards.',
    stack: [
      'Node.js',
      'Express 5',
      'PostgreSQL',
      'Drizzle ORM',
      'MongoDB',
      'JWT',
      'Zod',
      'Multer',
    ],
    repoUrl: 'https://github.com/the-curious-lad/Authentication-System-and-File-Management',
    architectureFlow: [
      'auth/: Zod validation → bcrypt password hash → 6-digit OTP stored with 5-min Mongo TTL → Gmail verification → JWT',
      'file_upload_system/: httpOnly JWT cookie auth + role middleware (admin / user)',
      'Multer disk storage (100 MB cap, blocks executable MIME types) + PostgreSQL metadata via Drizzle ORM',
      'Ownership verification enforced on download and delete routes',
    ],
    verifiedHighlights: [
      'Rate limiting (4 req/min per IP) protects OTP and login endpoints against brute force.',
      'Segregated filesdatabaseServices and userdatabaseServices modules over Drizzle ORM.',
    ],
    engineeringTradeoffs: [
      'Used httpOnly cookies for the file service and Mongo TTL indexes for ephemeral OTP cleanup.',
    ],
    honestScope:
      'Both Express APIs are implemented; auth/client is a starter scaffold and redis.js in file_upload_system is an unimplemented placeholder.',
  },
  {
    id: 'dream-decoder',
    trophyNumber: 'VI',
    competitionTier: 'Full-Stack AI Showcase',
    year: '2025',
    name: 'Dream Decoder',
    subtitle: 'AI Dream Journal, Emotion Taxonomy & Transition Graph',
    shortDescription:
      'Deployed full-stack React + Express + MongoDB application that analyzes dream entries via Gemini 2.5 Flash, tracks a 7-dream window, builds emotion transition graphs, and surfaces AI reflections.',
    keyContribution:
      'Built a controlled 50+ emotion taxonomy mapper and adjacency transition graph (adjgraph + freqmap) over recent dream history to ground AI therapy summaries.',
    stack: [
      'React',
      'Vite',
      'Node.js',
      'Express 5',
      'MongoDB',
      'JWT',
      'Gemini 2.5 Flash',
    ],
    repoUrl: 'https://github.com/the-curious-lad/Dream-Decoder',
    liveUrl: 'https://dream-decoder-weld.vercel.app',
    architectureFlow: [
      'JWT-authenticated user submits dream text to Express controller',
      'Gemini 2.5 Flash returns structured JSON paragraphs + constrained emotion tags',
      'Recent 7-dream window retrieved and mapped to broad emotion categories',
      'getAnalysisGraphs builds freqmap and directed emotion transition pairs (adjgraph)',
      'getAITherapist synthesizes behavioral reflection from the graph & frequency profile',
    ],
    verifiedHighlights: [
      'Live Vercel deployment active and verified.',
      'Maps 50+ fine-grained emotions into 5 core affective clusters before constructing transition graphs.',
    ],
    engineeringTradeoffs: [
      'Constrained Gemini output to a strict whitelist of valid emotions for reliable downstream graph aggregation.',
    ],
    honestScope:
      'Live full-stack application deployed on Vercel; transition pairs are surfaced directly to the LLM rather than running explicit server-side cycle detection.',
  },
];
