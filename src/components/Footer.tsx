import { PLAYER_PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#C8A96A]/15 bg-[#060911] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C8A96A]/40 bg-[#101A30] font-[var(--font-number)] text-base text-[#F8F7F2]">
            0<span className="text-[#C8A96A]">7</span>
          </span>
          <p className="font-[var(--font-mono)] text-xs text-[#A8ADB7]">
            {PLAYER_PROFILE.name} · NIT Hamirpur CSE
          </p>
        </div>

        <div className="space-y-1 sm:text-right">
          <p className="font-[var(--font-mono)] text-[11px] text-[#A8ADB7]/85">
            Not officially affiliated with any club or player. Stadium &amp; match photography via
            Wikimedia Commons (CC BY / CC BY-SA).
          </p>
          <a
            href="#top"
            className="inline-block font-[var(--font-mono)] text-[11px] text-[#C8A96A] hover:underline"
          >
            Back to Pitch ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
