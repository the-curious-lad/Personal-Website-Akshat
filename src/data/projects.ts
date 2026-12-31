export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  decisions: string[];
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
  diagramId?: 'streamvault' | 'passnikaal';
  caseStudy: {
    overview: string;
    architecture: string[];
    scopeNotes: string;
  };
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'streamvault',
    title: 'StreamVault',
    summary:
      'Event-driven video platform across three Spring Boot services that moves uploads directly to S3, transcodes adaptive HLS streams asynchronously, and emails users on completion.',
    decisions: [
      'Issued presigned S3 upload URLs so raw video streams never pass through the API service.',
      'Decoupled API, FFmpeg worker, and email notifier over a RabbitMQ topic exchange.',
      'Persisted explicit VideoStatus transitions in PostgreSQL and served HLS via CloudFront.',
    ],
    tags: ['Java 17', 'Spring Boot', 'RabbitMQ', 'AWS S3'],
    repoUrl: 'https://github.com/the-curious-lad/System-design-Streaming-Project',
    featured: true,
    diagramId: 'streamvault',
    caseStudy: {
      overview:
        'Three independently deployable Spring Boot 4 microservices (streamingv2, transcoding-worker, notification-worker) paired with a Next.js 15 and HLS.js client.',
      architecture: [
        'POST /api/upload/url issues a presigned S3 PUT URL via AWS SDK v2.',
        'POST /api/upload/complete saves metadata and publishes a typed VideoProcessingMessage to RabbitMQ.',
        'transcoding-worker consumes video.transcode, runs FFmpeg for 1080p/720p/480p HLS renditions, and uploads playlists to S3.',
        'notification-worker consumes video.notification and sends SMTP confirmation.',
      ],
      scopeNotes:
        'Spring Security is wired into streamingv2 but currently permits all requests; dead-letter retries and service-layer tests beyond contextLoads() are open next steps.',
    },
  },
  {
    id: 'passnikaal',
    title: 'PassNikaal',
    summary:
      'Campus outpass platform pairing a Spring Boot core API and a scheduled 9:00 PM curfew microservice with a Next.js portal and webcam QR verification.',
    decisions: [
      'Split nightly curfew sweeps into a separate cutoff-service so batch jobs never slow gate scans.',
      'Encoded opaque 256-bit ZXing tokens in QR codes rather than student PII.',
      'Enforced single active outpass and state transitions atomically in PostgreSQL.',
    ],
    tags: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Next.js'],
    repoUrl: 'https://github.com/the-curious-lad/PassNikaal',
    featured: true,
    diagramId: 'passnikaal',
    caseStudy: {
      overview:
        'Four role portals (Student, Warden, Gate Guard, Admin) backed by JWT authentication, institutional OTP verification, Bucket4j rate limiting, and client-side jsQR webcam decoding.',
      architecture: [
        'Students request Market or Home passes after 6-digit institutional email verification.',
        'Wardens review queues or batch-approve requests; QrService binds a 256-bit token.',
        'Gate guards verify exit and return via webcam jsQR scan, image upload, or roll number.',
        'cutoff-service runs at 9:00 PM to flag unreturned passes and prune expired QR assets.',
      ],
      scopeNotes:
        'Includes integration tests for auth flow, concurrency, and outpass lifecycle; native mobile scanner and SMS/WhatsApp alerts remain on the roadmap.',
    },
  },
];

export const GRID_PROJECTS: ProjectItem[] = [
  {
    id: 'assignment-pdf-generator',
    title: 'Assignment PDF Generator',
    summary:
      'LangGraph workflow that converts a pasted or uploaded assignment into an answered PDF using coordinator, analyzer, answer and judge agents with MCP tools over stdio.',
    tags: ['LangGraph', 'MCP', 'Express', 'React'],
    repoUrl: 'https://github.com/the-curious-lad/learnMCP',
    decisions: [
      'Connected separate filesystem and search MCP servers over stdio via a shared manager.',
      'Batched answers in groups of three and added one Judge-driven revision pass.',
      'Streamed stage progress to the React frontend over Server-Sent Events.',
    ],
    caseStudy: {
      overview:
        'Full-stack Node.js/Express and React 19 application orchestrating Gemini structured agents via LangGraph, Zod output schemas, unpdf text extraction, and PDFKit generation.',
      architecture: [
        'Coordinator agent routes pasted text, local file paths, or Multer-uploaded PDFs/images.',
        'Analyzer extracts structured questions and search queries; Search MCP server gathers context.',
        'Answer Generator processes batches of 3 questions; Judge runs up to 1 targeted revision pass.',
        'Filesystem MCP server + PDFKit write the answered PDF and stream completion over SSE.',
      ],
      scopeNotes:
        'Has no authentication and no automated test suite; built as a single-user workflow tool.',
    },
  },
  {
    id: 'ai-dsa-interviewer',
    title: 'AI DSA Interviewer',
    summary:
      'Five-stage technical interview simulator with a deterministic stage controller, externalized Gemini prompts and a Monaco coding workspace.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Gemini API'],
    repoUrl: 'https://github.com/the-curious-lad/AI-DSA-Interviewer',
    decisions: [
      'Kept stage advancement deterministic in the controller while agents only score.',
      'Externalized six prompt files to decouple prompt tuning from backend services.',
    ],
    caseStudy: {
      overview:
        'Express 5 and MongoDB backend paired with a React + Monaco Editor client walking candidates through Problem Understanding, Approach, Coding, Code Review, and Report stages.',
      architecture: [
        'stageService enforces attempt limits and triggers hints after failed approach attempts.',
        'Agents return Zod-validated scores and feedback stored in InterviewSession.',
      ],
      scopeNotes:
        'The interview question is currently hardcoded rather than dynamically queried from a question bank.',
    },
  },
  {
    id: 'ai-gardener',
    title: 'AI Gardener',
    summary:
      'Phase-aware gardening orchestrator combining Gemma 3 4B, 768-dim MongoDB Atlas Vector Search and rolling context summaries with an 8-case verification suite.',
    tags: ['Node.js', 'MongoDB', 'Vector Search', 'Ollama'],
    repoUrl: 'https://github.com/the-curious-lad/ai-gardener',
    decisions: [
      'Kept vision observational so photo reads feed the Planner rather than mutating state directly.',
      'Pre-filtered a single 2,174-record collection by knowledge_type with cosine fallback.',
    ],
    caseStudy: {
      overview:
        'Implements a KNOW → PLAN → ACT → OBSERVE → UPDATE loop with Zod-validated LLM routing, leaf photo diagnosis, and bounded conversation context.',
      architecture: [
        'Query Rewriter requests only missing garden constraints before planning.',
        'Atlas Vector Search retrieves plant and climate records; Context Summarizer bounds prompt size.',
      ],
      scopeNotes:
        'Verified by an 8-test orchestration script (scripts/verify-all-tests.js); previously listed Render demo is inactive.',
    },
  },
  {
    id: 'auth-file-management',
    title: 'Secure Auth & File Service',
    summary:
      'Two standalone Express 5 backends implementing OTP/JWT authentication with MongoDB TTL indexes and role-based PostgreSQL file storage via Drizzle ORM.',
    tags: ['Express', 'PostgreSQL', 'Drizzle ORM', 'JWT'],
    repoUrl: 'https://github.com/the-curious-lad/Authentication-System-and-File-Management',
    decisions: [
      'Rate-limited OTP and login routes at 4 requests/min per IP with Zod validation.',
      'Enforced Admin/User ownership checks and 100 MB Multer upload limits.',
    ],
    caseStudy: {
      overview:
        'Two independent services: an email-OTP signup/login API on MongoDB and a cookie-authenticated file vault on PostgreSQL.',
      architecture: [
        'auth/ hashes passwords with bcrypt, stores 6-digit OTPs with 5-minute TTL, and issues JWTs.',
        'file_upload_system/ manages metadata via Drizzle ORM and blocks executable MIME types.',
      ],
      scopeNotes:
        'auth/client is a starter scaffold and file_upload_system/src/config/redis.js is an empty placeholder.',
    },
  },
];

export const ALSO_BUILT = {
  title: 'Dream Decoder',
  note: 'AI dream journal with emotion mapping and transition graphs (React, Express, MongoDB, Gemini)',
  liveUrl: 'https://dream-decoder-weld.vercel.app',
  repoUrl: 'https://github.com/the-curious-lad/Dream-Decoder',
};
