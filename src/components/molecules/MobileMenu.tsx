import { useState } from 'react';

interface MobileMenuProps {
  links: { label: string; href: string }[];
}

export default function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        className="rounded-button p-2 text-ink"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          setOpen(!open);
        }}
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          {open ? (
            <path strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path strokeWidth="2" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      {open ? (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-border/40 bg-elevated px-4 py-4 shadow-overlay"
        >
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className="block py-1 font-display text-label-lg text-ink uppercase"
                  href={link.href}
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
