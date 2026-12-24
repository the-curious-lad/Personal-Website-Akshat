export interface CareerStat {
  id: string;
  footballLabel: string;
  value: string;
  realMetric: string;
  detail: string;
  link?: string;
}

export const CAREER_STATS: CareerStat[] = [
  {
    id: 'goals',
    footballLabel: 'Career Goals',
    value: '750+',
    realMetric: 'DSA Problems Solved',
    detail: 'Across LeetCode & Codeforces — graphs, dynamic programming, and greedy algorithms.',
    link: 'https://leetcode.com/u/iamakshat2407/',
  },
  {
    id: 'division',
    footballLabel: 'League Division',
    value: 'PUPIL',
    realMetric: 'Codeforces Rank',
    detail: 'Earned through active participation in rated competitive programming contests.',
    link: 'https://codeforces.com/profile/iam_akshat__',
  },
  {
    id: 'podium',
    footballLabel: 'Cup Podium',
    value: '3RD',
    realMetric: 'CodeCon — NIT Hamirpur',
    detail: 'Secured 3rd rank in the competitive programming contest organized at NIT Hamirpur.',
  },
  {
    id: 'continental',
    footballLabel: 'Global Stage',
    value: '#37',
    realMetric: 'Global Rank 37',
    detail: 'Brilliant International Olympiad of Mathematics — analytical problem solving worldwide.',
  },
];

export const EUROPEAN_GLORY_MOMENTS = [
  {
    badge: 'NIGHT 01 · SYSTEMS ARCHITECTURE',
    title: '3-Service Event-Driven VOD Pipeline',
    metric: 'S3 → RabbitMQ → FFmpeg → CloudFront',
    summary:
      'Built StreamVault from first principles: presigned browser-to-S3 uploads, async HLS multi-bitrate transcoding (1080p/720p/480p), and independent email notification workers.',
  },
  {
    badge: 'NIGHT 02 · PRODUCTION CAMPUS IMPACT',
    title: 'Zero-Trust QR Outpass & Curfew Engine',
    metric: '4 Role Portals · 256-Bit QR · 9 PM Batch',
    summary:
      'Architected PassNikaal with atomic state transitions, webcam jsQR gate validation, and an autonomous Spring Boot cutoff service managing overdue campus exits.',
  },
  {
    badge: 'NIGHT 03 · MATHEMATICAL PRECISION',
    title: 'Global Top-40 Olympiad & 750+ DSA',
    metric: 'Global #37 · CodeCon 3rd · Pupil',
    summary:
      'Sharpened algorithmic speed under contest pressure — combining mathematical rigor with 750+ LeetCode and Codeforces solutions.',
  },
];

export const LEADERSHIP_EXPERIENCE = {
  event: 'HackOnHills — 36-Hour National Hackathon',
  year: '2024',
  role: 'Team Lead, Public Relations & Executive, App Team',
  institution: 'National Institute of Technology, Hamirpur',
  metrics: [
    { label: 'Participants', value: '1,200+' },
    { label: 'Teams Across India', value: '300+' },
    { label: 'Mentors Coordinated', value: '15+' },
    { label: 'Continuous Sprint', value: '36 Hrs' },
  ],
  highlights: [
    'Spearheaded public relations and nationwide outreach for one of North India’s premier 36-hour student hackathons.',
    'Coordinated end-to-end logistics with 15+ mentors across judging pipelines, technical workshops, and participant operations.',
    'Collaborated within the App Team to support smooth event execution for 300+ competing squads.',
  ],
};
