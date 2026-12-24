import { Activity, Cpu, Database, Lock, Play, Terminal } from 'lucide-react';

interface ProjectVisualProps {
  projectId: string;
}

/**
 * Custom architectural / UI visual per project card (no football stock photos on project cards).
 */
export function ProjectVisual({ projectId }: ProjectVisualProps) {
  switch (projectId) {
    case 'streamvault':
      return (
        <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-[#C8A96A]/25 bg-gradient-to-br from-[#080E1C] via-[#101A30] to-[#0B0E14] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] text-[#DFC48D]">
              <Play className="h-3 w-3 fill-[#C8A96A] text-[#C8A96A]" />
              HLS ADAPTIVE STREAM · 1080p / 720p / 480p
            </span>
            <span className="rounded bg-[#2FB47E]/15 px-2 py-0.5 font-[var(--font-mono)] text-[9px] text-[#7BE4B8]">
              AMQP ASYNC
            </span>
          </div>
          {/* Pipeline Nodes */}
          <div className="grid grid-cols-4 items-center gap-1.5 text-center font-[var(--font-mono)] text-[9px]">
            <div className="rounded-lg border border-white/15 bg-[#0B0E14]/80 px-1.5 py-2 text-[#F8F7F2]">
              Next.js
              <span className="block text-[8px] text-[#A8ADB7]">Presigned PUT</span>
            </div>
            <div className="rounded-lg border border-[#C8A96A]/45 bg-[#C8A96A]/10 px-1.5 py-2 text-[#DFC48D]">
              AWS S3
              <span className="block text-[8px] text-[#CBD5E1]">Raw + HLS</span>
            </div>
            <div className="rounded-lg border border-white/15 bg-[#0B0E14]/80 px-1.5 py-2 text-[#F8F7F2]">
              RabbitMQ
              <span className="block text-[8px] text-[#A8ADB7]">2 Queues</span>
            </div>
            <div className="rounded-lg border border-[#2FB47E]/40 bg-[#2FB47E]/10 px-1.5 py-2 text-[#7BE4B8]">
              FFmpeg
              <span className="block text-[8px] text-[#CBD5E1]">CloudFront</span>
            </div>
          </div>
        </div>
      );

    case 'passnikaal':
      return (
        <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-[#C8A96A]/25 bg-gradient-to-br from-[#0A1324] via-[#101A30] to-[#0B0E14] p-4">
          <div className="flex items-center justify-between">
            <span className="font-[var(--font-mono)] text-[10px] text-[#DFC48D]">
              PASSNIKAAL · 4 ROLE PORTALS
            </span>
            <span className="rounded bg-[#C8A96A]/15 px-2 py-0.5 font-[var(--font-mono)] text-[9px] text-[#DFC48D]">
              256-BIT ZXING QR
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            {/* Mini QR Matrix Pattern */}
            <div className="grid h-16 w-16 shrink-0 grid-cols-4 gap-1 rounded-lg border border-[#C8A96A]/45 bg-[#F8F7F2] p-2">
              {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((bit, idx) => (
                <span
                  key={idx}
                  className={bit ? 'rounded-[1px] bg-[#101A30]' : 'bg-transparent'}
                />
              ))}
            </div>
            <div className="flex-1 space-y-1.5 font-[var(--font-mono)] text-[9px]">
              <div className="flex items-center justify-between rounded border border-white/10 bg-[#0B0E14]/80 px-2.5 py-1 text-[#F8F7F2]">
                <span>APPROVED → EXITED</span>
                <span className="text-[#7BE4B8]">jsQR SCAN</span>
              </div>
              <div className="flex items-center justify-between rounded border border-[#C8A96A]/35 bg-[#C8A96A]/10 px-2.5 py-1 text-[#DFC48D]">
                <span>9:00 PM CUTOFF BATCH</span>
                <span>PORT 8081</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-gardener':
      return (
        <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-[#C8A96A]/25 bg-gradient-to-br from-[#0A171A] via-[#101A30] to-[#0B0E14] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] text-[#7BE4B8]">
              <Cpu className="h-3 w-3" />
              GEMMA 3 4B · 768-DIM VECTOR RAG
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 font-[var(--font-mono)] text-[9px] text-[#F8F7F2]">
              8/8 TESTS
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-[var(--font-mono)] text-[9px]">
            <div className="rounded-lg border border-white/10 bg-[#0B0E14]/80 p-2">
              <span className="text-[#DFC48D]">REWRITER</span>
              <span className="mt-0.5 block text-[8px] text-[#A8ADB7]">knowledge_type filter</span>
            </div>
            <div className="rounded-lg border border-[#2FB47E]/40 bg-[#2FB47E]/10 p-2">
              <span className="text-[#7BE4B8]">ATLAS DB</span>
              <span className="mt-0.5 block text-[8px] text-[#CBD5E1]">2,174+ plant docs</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0B0E14]/80 p-2">
              <span className="text-[#DFC48D]">VISION</span>
              <span className="mt-0.5 block text-[8px] text-[#A8ADB7]">Zod-validated JSON</span>
            </div>
          </div>
        </div>
      );

    case 'ai-dsa-interviewer':
      return (
        <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-[#C8A96A]/25 bg-gradient-to-br from-[#0D1322] via-[#101A30] to-[#0B0E14] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] text-[#DFC48D]">
              <Terminal className="h-3 w-3" />
              MONACO WORKSPACE · 5 LLM AGENTS
            </span>
            <span className="rounded bg-[#C8A96A]/15 px-2 py-0.5 font-[var(--font-mono)] text-[9px] text-[#DFC48D]">
              STAGE MACHINE
            </span>
          </div>
          <div className="rounded-lg border border-white/12 bg-[#070A10] p-2.5 font-[var(--font-mono)] text-[9px] leading-relaxed">
            <div className="text-[#A8ADB7]">// Controller = Judge | Agents = Evaluators</div>
            <div className="mt-1 flex flex-wrap items-center gap-1 text-[#F8F7F2]">
              <span className="rounded bg-[#101A30] px-1.5 py-0.5 text-[#DFC48D]">Understand</span>
              <span>→</span>
              <span className="rounded bg-[#101A30] px-1.5 py-0.5 text-[#DFC48D]">Approach</span>
              <span>→</span>
              <span className="rounded bg-[#2FB47E]/20 px-1.5 py-0.5 text-[#7BE4B8]">Code</span>
              <span>→</span>
              <span className="rounded bg-[#101A30] px-1.5 py-0.5 text-[#F8F7F2]">Review</span>
            </div>
          </div>
        </div>
      );

    case 'auth-file-management':
      return (
        <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-[#C8A96A]/25 bg-gradient-to-br from-[#111526] via-[#101A30] to-[#0B0E14] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] text-[#DFC48D]">
              <Lock className="h-3 w-3" />
              ZERO-TRUST AUTH &amp; RBAC VAULT
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 font-[var(--font-mono)] text-[9px] text-[#F8F7F2]">
              DRIZZLE ORM
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-[var(--font-mono)] text-[9px]">
            <div className="rounded-lg border border-[#C8A96A]/35 bg-[#0B0E14]/80 p-2.5">
              <span className="block text-[#DFC48D]">auth/ Service</span>
              <span className="mt-0.5 block text-[8px] text-[#A8ADB7]">
                Zod · bcrypt · 6-digit OTP TTL · 4 req/min
              </span>
            </div>
            <div className="rounded-lg border border-white/15 bg-[#0B0E14]/80 p-2.5">
              <span className="block text-[#7BE4B8]">file_upload_system/</span>
              <span className="mt-0.5 block text-[8px] text-[#A8ADB7]">
                httpOnly JWT · Admin/User · 100 MB Multer
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-[#C8A96A]/25 bg-gradient-to-br from-[#161329] via-[#101A30] to-[#0B0E14] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] text-[#DFC48D]">
              <Activity className="h-3 w-3" />
              EMOTION GRAPH · 7-DREAM WINDOW
            </span>
            <span className="rounded bg-[#2FB47E]/20 px-2 py-0.5 font-[var(--font-mono)] text-[9px] text-[#7BE4B8]">
              LIVE ON VERCEL
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/12 bg-[#080B13]/85 p-2.5 font-[var(--font-mono)] text-[9px]">
            <div className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-[#C8A96A]" />
              <span className="text-[#F8F7F2]">Gemini 2.5 Flash → freqmap + adjgraph</span>
            </div>
            <span className="text-[#DFC48D]">50+ tags</span>
          </div>
        </div>
      );
  }
}
