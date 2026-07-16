"use client";

import { useState } from "react";

const LISTEN_URL = "https://www.youtube.com/@ConversationsWithElders";

const NAV_LINKS = [
  { label: "The Elders", href: "#the-elders" },
  { label: "The Vision", href: "#the-vision" },
  { label: "Support", href: "#support" },
  { label: "Nominate", href: "#nominate" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-forest border-b border-moss/40">
      <nav className="max-w-[90rem] mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a
          href="#"
          className="font-heading italic text-cream text-xl md:text-2xl tracking-wide"
        >
          Conversations with Elders
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream/85 hover:text-cream font-body text-sm tracking-wide transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href={LISTEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold hover:bg-gold/85 text-cream font-body font-medium text-sm tracking-wide px-5 py-2.5 rounded-sm transition-colors duration-200"
          >
            Listen Now
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden text-cream p-2"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-forest border-t border-moss/40 px-6 pb-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-cream/85 hover:text-cream font-body text-base py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href={LISTEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="bg-gold hover:bg-gold/85 text-cream font-body font-medium text-sm tracking-wide px-5 py-3 rounded-sm text-center transition-colors duration-200"
          >
            Listen Now
          </a>
        </div>
      )}
    </header>
  );
}
