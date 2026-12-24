import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PLAYER_PROFILE } from '../data/profile';

const SOCIAL_LINKS = [
  {
    name: 'GitHub (Primary)',
    handle: '@the-curious-lad',
    url: PLAYER_PROFILE.links.githubPrimary,
  },
  {
    name: 'GitHub (Archive)',
    handle: '@iam-akshat01',
    url: PLAYER_PROFILE.links.githubSecondary,
  },
  {
    name: 'LinkedIn',
    handle: 'Akshat Mani Tripathi',
    url: PLAYER_PROFILE.links.linkedin,
  },
  {
    name: 'LeetCode',
    handle: '@iamakshat2407',
    url: PLAYER_PROFILE.links.leetcode,
  },
  {
    name: 'Codeforces',
    handle: '@iam_akshat__',
    url: PLAYER_PROFILE.links.codeforces,
  },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PLAYER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PLAYER_PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative bg-[#080C16] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-[#C8A96A]/45 bg-[#101A30] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.8)] sm:p-12"
        >
          {/* Real CR7 Action Backdrop layered cleanly */}
          <img
            src="/images/ronaldo/cr7-madrid-action.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-18"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080C16] via-[#101A30]/92 to-[#080C16]/95" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-[var(--font-mono)] text-xs tracking-[0.26em] text-[#C8A96A] uppercase">
                06 // Transfer Desk &amp; Direct Line
              </p>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold leading-tight text-[#F8F7F2] sm:text-5xl">
                Have an interesting engineering problem? Let&apos;s build something.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Open to backend engineering, distributed systems, and AI engineering roles —
                internships, full-time SDE opportunities, and challenging remote collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PLAYER_PROFILE.email}?subject=Engineering%20Opportunity%20%E2%80%94%20Akshat%20Mani%20Tripathi`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A96A] to-[#DFC48D] px-6 py-3.5 text-sm font-bold text-[#0B0E14] shadow-[0_12px_32px_rgba(200,169,106,0.28)] transition hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PLAYER_PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F8F7F2]/25 bg-white/[0.06] px-5 py-3.5 font-[var(--font-mono)] text-xs text-[#F8F7F2] transition hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2FB47E]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spotlight-card group flex items-center justify-between rounded-xl border border-white/15 bg-[#080C16]/80 px-4 py-3.5 backdrop-blur-sm transition hover:border-[#C8A96A]/65 hover:bg-[#101A30]/90"
                >
                  <div>
                    <span className="block font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#C8A96A] uppercase">
                      {link.name}
                    </span>
                    <span className="text-sm font-semibold text-[#F8F7F2]">{link.handle}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#A8ADB7] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8A96A]" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
