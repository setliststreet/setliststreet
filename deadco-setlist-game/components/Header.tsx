import React, { useRef, useState } from 'react';
import Link from 'next/link';

const links = [
  ['/rules', 'How to Play'],
  ['/faq', 'FAQ'],
  ['/setlist-hints', 'Setlist Hints'],
  ['/login', 'Sign In'],
  ['/register', 'Sign Up'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="bg-white border-gray-200 sticky top-0 z-[999] w-full shadow-md"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="countdown-inner" />
      <div className="bar">
        <Link href="/" className="logo-button" onClick={() => setOpen(false)}>
          SETLIST STREET
        </Link>
        <button
          ref={toggle}
          type="button"
          className="custom-button toggle"
          aria-expanded={open}
          aria-controls="primary-links"
          onClick={() => setOpen(value => !value)}
        >
          Menu
        </button>
        <nav id="primary-links" aria-label="Main" className={open ? 'open' : ''}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="custom-button" onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <style jsx>{`
        .bar, nav { display: flex; align-items: center; gap: 1rem; }
        .bar {
          justify-content: space-between;
          max-width: 80rem;
          min-height: 4rem;
          margin: 0 auto 1rem;
          padding: 0 2rem;
        }
        .toggle { display: none; }
        @media (max-width: 63.99rem) {
          .bar { flex-wrap: wrap; padding: 0 1rem; }
          .bar :global(.logo-button) { font-size: clamp(1rem, 5vw, 1.75rem); padding: 0; }
          .bar :global(.custom-button) {
            min-height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .toggle { cursor: pointer; border: 0; }
          nav { display: none; }
          nav.open {
            display: grid;
            width: 100%;
            gap: 0.5rem;
            max-height: 55vh;
            overflow-y: auto;
            padding: 4px;
          }
        }
      `}</style>
    </header>
  );
}
