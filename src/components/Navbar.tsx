import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RoyalCrest } from './RoyalCrest';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C8A96A]/20 bg-[#0B0E14]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-6 px-6 py-4">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[#F8F7F2] transition-colors hover:text-[#C8A96A]"
        >
          <RoyalCrest />
          <span className="font-display text-[16px] font-semibold tracking-wide">
            {PROFILE.shortName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-[#A8ADB7] transition-colors hover:text-[#F8F7F2]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[#C8A96A]/55 px-4 py-2 text-[14px] font-medium text-[#F8F7F2] transition-colors hover:border-[#C8A96A] hover:text-[#C8A96A]"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A96A]/30 text-[#F8F7F2] md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#C8A96A]/20 bg-[#0B0E14] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[#F8F7F2] hover:text-[#C8A96A]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-fit rounded-xl border border-[#C8A96A]/55 px-4 py-2 text-[14px] font-medium text-[#F8F7F2] hover:border-[#C8A96A] hover:text-[#C8A96A]"
            >
              Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
