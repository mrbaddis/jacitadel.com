import { useState } from 'react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#branches', label: 'Branches' },
  { href: '#staff', label: 'Our Team' },
  { href: '#contact', label: 'Contact' },
];

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => setOpen(false);

  return (
    <nav className={open ? 'nav-open' : ''}>
      <div className="logo-area">
        <img src="/logo.png" alt="Jamaica CITADEL Insurance Brokers Ltd." />
      </div>
      <a href="tel:8766185612" className="nav-phone">
        876-618-5612
      </a>
      <button
        className="nav-toggle"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          {open ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </>
          )}
        </svg>
      </button>
      <div className="nav-links" id="navMenu">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="nav-link" onClick={handleNavClick}>
            {link.label}
          </a>
        ))}
        <button className="btn-quote" onClick={() => { handleNavClick(); scrollToContact(); }}>
          Get a Quote
        </button>
      </div>
    </nav>
  );
}
