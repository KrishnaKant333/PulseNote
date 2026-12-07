import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Live Demo', href: '#demo' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#changelog' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-link" aria-label="PulseNote home">
          <span className="brand-mark" aria-hidden="true">
            PN
          </span>
          <span>PulseNote</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#demo" className="btn btn-secondary">
            Try Live Demo
          </a>
          <a href="#pricing" className="btn btn-primary">
            Get PulseNote
          </a>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="nav-mobile-drawer">
          <div className="container">
            <ul className="nav-mobile-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-mobile-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#pricing"
                  className="btn btn-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  Get PulseNote
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
