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
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frameId: number | null = null;

    const computeActiveHref = () => {
      frameId = null;

      const sections = NAV_SECTION_IDS.map((id) =>
        document.getElementById(id)
      ).filter((el): el is HTMLElement => el !== null);

      if (sections.length === 0) {
        return;
      }

      const navHeight = headerRef.current?.getBoundingClientRect().height ?? 64;
      const spyLine = navHeight + 32;

      // At the top of the page (Hero), no linked section is active
      if (sections[0].getBoundingClientRect().top > spyLine) {
        setActiveHref((prev) => (prev === '' ? prev : ''));
        return;
      }

      // At the bottom of the page, ensure the final section is active
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const lastHref = `#${sections[sections.length - 1].id}`;
        setActiveHref((prev) => (prev === lastHref ? prev : lastHref));
        return;
      }

      // Pick the last section in document order whose top has crossed the spy line
      let currentId = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= spyLine) {
          currentId = section.id;
        }
      }

      const nextHref = currentId ? `#${currentId}` : '';
      setActiveHref((prev) => (prev === nextHref ? prev : nextHref));
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(computeActiveHref);
      }
    };

    // Run once on mount for browser scroll restoration and direct hash links
    computeActiveHref();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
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
    <header ref={headerRef} className="navbar">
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
