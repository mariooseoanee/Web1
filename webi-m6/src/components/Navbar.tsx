import Link from 'next/link';
import { NavbarShell } from '@/components/NavbarShell';
import { NavLinks } from '@/components/NavLinks';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Navbar() {
  return (
    <NavbarShell>
      <Link
        href="/"
        className="group order-2 flex shrink-0 items-center gap-2.5 whitespace-nowrap font-sans text-base font-bold tracking-tight text-studio-ink md:order-1 dark:text-stealth-ink"
      >
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-[4px] border border-studio-line bg-studio-surface transition-colors duration-150 group-hover:border-signal dark:border-stealth-line dark:bg-stealth-surface dark:group-hover:border-stealth-signal"
        >
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none">
            <rect
              x="2.5"
              y="2.5"
              width="15"
              height="15"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="5.5"
              y="5.5"
              width="4"
              height="4"
              rx="0.75"
              className="fill-signal dark:fill-stealth-signal"
            />
            <rect
              x="11"
              y="6"
              width="3.5"
              height="8"
              rx="0.75"
              fill="currentColor"
              opacity="0.45"
            />
            <line
              x1="5.5"
              y1="13"
              x2="9.5"
              y2="13"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span>CHASSIS</span>
      </Link>

      <NavLinks />

      <div className="order-3 shrink-0">
        <ThemeToggle />
      </div>
    </NavbarShell>
  );
}
