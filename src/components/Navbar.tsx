import { useEffect, useRef, useState } from 'react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Live Demo', href: '#demo' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#changelog' },
];

const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.href.slice(1));

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const visibleEntries = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleEntries.set(entry.target.id, entry);
          } else {
            visibleEntries.delete(entry.target.id);
          }
        }

        if (visibleEntries.size === 0) {
          setActiveHref('');
          return;
        }

        // Pick the intersecting section closest to the sticky navbar bottom (~64px)
        let bestId = '';
        let bestDistance = Number.POSITIVE_INFINITY;

        for (const [id, entry] of visibleEntries) {
          const distance = Math.abs(entry.boundingClientRect.top - 64);
          if (distance < bestDistance) {
            bestDistance = distance;
            bestId = id;
          }
        }

        setActiveHref(bestId ? `#${bestId}` : '');
      },
      {
        rootMargin: '-64px 0px -35% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href === '#top' ? '' : href);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand-link"
          aria-label="PulseNote home"
          onClick={() => handleNavClick('#top')}
        >
          <BrandMark size="md" />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link${
                activeHref === item.href ? ' nav-link--active' : ''
              }`}
              onClick={() => setActiveHref(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#pricing" className="btn btn-primary nav-cta">
            Get PulseNote
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
                    className={`nav-mobile-link${
                      activeHref === item.href ? ' nav-mobile-link--active' : ''
                    }`}
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav-mobile-cta-item">
                <a
                  href="#pricing"
                  className="btn btn-primary nav-mobile-cta"
                  onClick={() => handleNavClick('#pricing')}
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
