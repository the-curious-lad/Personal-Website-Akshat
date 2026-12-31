interface ArchitectureDiagramProps {
  variant: 'streamvault' | 'passnikaal';
}

export function ArchitectureDiagram({ variant }: ArchitectureDiagramProps) {
  if (variant === 'streamvault') {
    return (
      <div className="rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/55 p-5">
        <svg
          viewBox="0 0 560 276"
          className="h-auto w-full"
          role="img"
          aria-label="StreamVault architecture: Next.js client requests presigned S3 upload URL from streamingv2 API, uploads directly to S3, triggers RabbitMQ topic exchange to FFmpeg transcoding-worker and notification-worker, and serves HLS via CloudFront."
        >
          <defs>
            <marker
              id="arrow-gold"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C8A96A" />
            </marker>
          </defs>

          <rect x="12" y="18" width="140" height="60" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
          <text x="82" y="44" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">Next.js 15</text>
          <text x="82" y="64" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">HLS client</text>

          <rect x="206" y="18" width="148" height="60" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.7" />
          <text x="280" y="44" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">streamingv2</text>
          <text x="280" y="64" textAnchor="middle" fill="#C8A96A" fontSize="13" fontFamily="JetBrains Mono, monospace">Spring Boot</text>

          <rect x="408" y="18" width="140" height="60" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
          <text x="478" y="44" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">PostgreSQL</text>
          <text x="478" y="64" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">VideoStatus</text>

          <line x1="152" y1="48" x2="202" y2="48" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold)" />
          <line x1="354" y1="48" x2="404" y2="48" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold)" />

          <rect x="12" y="114" width="140" height="60" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
          <text x="82" y="140" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">AWS S3</text>
          <text x="82" y="160" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">Presigned PUT</text>

          <rect x="206" y="114" width="148" height="60" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.7" />
          <text x="280" y="140" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">RabbitMQ</text>
          <text x="280" y="160" textAnchor="middle" fill="#C8A96A" fontSize="13" fontFamily="JetBrains Mono, monospace">AMQP topic</text>

          <rect x="408" y="114" width="140" height="60" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
          <text x="478" y="140" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">CloudFront</text>
          <text x="478" y="160" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">HLS CDN</text>

          <line x1="82" y1="78" x2="82" y2="110" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold)" />
          <line x1="280" y1="78" x2="280" y2="110" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold)" />

          <rect x="86" y="204" width="176" height="54" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
          <text x="174" y="227" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">transcoding-worker</text>
          <text x="174" y="246" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">FFmpeg 1080/720/480</text>

          <rect x="308" y="204" width="184" height="54" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
          <text x="400" y="227" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">notification-worker</text>
          <text x="400" y="246" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">SMTP confirmation</text>

          <line x1="242" y1="174" x2="205" y2="201" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold)" />
          <line x1="318" y1="174" x2="364" y2="201" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold)" />
          <line x1="86" y1="228" x2="72" y2="178" stroke="#C8A96A" strokeWidth="1.15" strokeDasharray="4 3" markerEnd="url(#arrow-gold)" />
          <line x1="152" y1="144" x2="404" y2="144" stroke="#C8A96A" strokeWidth="1.15" strokeDasharray="4 3" markerEnd="url(#arrow-gold)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#C8A96A]/20 bg-[#101A30]/55 p-5">
      <svg
        viewBox="0 0 560 276"
        className="h-auto w-full"
        role="img"
        aria-label="PassNikaal architecture: Next.js 4-role portal calls outpass-core Spring Boot API with JWT/RBAC and ZXing QR engine backed by PostgreSQL, paired with scheduled 9 PM cutoff-service."
      >
        <defs>
          <marker
            id="arrow-gold-pn"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C8A96A" />
          </marker>
        </defs>

        <rect x="14" y="24" width="146" height="64" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
        <text x="87" y="51" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">Next.js 16</text>
        <text x="87" y="72" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">4 portals · jsQR</text>

        <rect x="202" y="24" width="160" height="64" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.7" />
        <text x="282" y="51" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">outpass-core</text>
        <text x="282" y="72" textAnchor="middle" fill="#C8A96A" fontSize="13" fontFamily="JetBrains Mono, monospace">JWT · ZXing QR</text>

        <rect x="404" y="24" width="142" height="64" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
        <text x="475" y="51" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">PostgreSQL</text>
        <text x="475" y="72" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">DB constraints</text>

        <line x1="160" y1="56" x2="198" y2="56" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold-pn)" />
        <line x1="362" y1="56" x2="400" y2="56" stroke="#C8A96A" strokeWidth="1.25" markerEnd="url(#arrow-gold-pn)" />

        <rect x="14" y="144" width="256" height="92" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.45" />
        <text x="142" y="174" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">Outpass State Machine</text>
        <text x="142" y="197" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">PENDING → APPROVED → EXITED</text>
        <text x="142" y="218" textAnchor="middle" fill="#C8A96A" fontSize="13" fontFamily="JetBrains Mono, monospace">RETURNED / NOT_RETURNED</text>

        <rect x="298" y="144" width="248" height="92" rx="10" fill="#0B0E14" stroke="#C8A96A" strokeOpacity="0.7" />
        <text x="422" y="174" textAnchor="middle" fill="#F8F7F2" fontSize="13" fontFamily="JetBrains Mono, monospace">cutoff-service</text>
        <text x="422" y="197" textAnchor="middle" fill="#A8ADB7" fontSize="13" fontFamily="JetBrains Mono, monospace">@Scheduled 9:00 PM job</text>
        <text x="422" y="218" textAnchor="middle" fill="#C8A96A" fontSize="13" fontFamily="JetBrains Mono, monospace">Overdue flags · QR prune</text>

        <line x1="252" y1="88" x2="188" y2="140" stroke="#C8A96A" strokeWidth="1.2" markerEnd="url(#arrow-gold-pn)" />
        <line x1="475" y1="88" x2="438" y2="140" stroke="#C8A96A" strokeWidth="1.2" markerEnd="url(#arrow-gold-pn)" />
      </svg>
    </div>
  );
}
