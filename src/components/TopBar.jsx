import { useEffect, useState } from 'react';

export function TopBar({ profile, navLinks }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 motion-reduce:transition-none ${
        scrolled || menuOpen
          ? 'bg-[#121316]/95 border-b border-[#2a2c32] backdrop-blur-sm'
          : 'bg-gradient-to-b from-[#0d0e11]/85 to-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="brand-wordmark text-base text-[#f5f5f5] hover:text-white"
        >
          {profile.brandMark.slice(0, 1)}
          <span className="text-[#d90b0b]">{profile.brandMark.slice(1, 2)}</span>
          {profile.brandMark.slice(2)}
          <span className="text-[#d90b0b]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium tracking-[0.08em] text-[#d0d3d9] transition-colors duration-200 hover:text-[#f04242]"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[2px] border border-[#d90b0b] px-3 py-1.5 text-xs font-medium tracking-[0.08em] text-[#f5f5f5] transition-colors duration-200 hover:bg-[#d90b0b] hover:text-white"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger toggle with animated bars-to-X icon */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[3px] text-[#f5f5f5] transition-colors duration-200 hover:text-[#f04242] motion-reduce:transition-none md:hidden"
        >
          <span aria-hidden="true" className="relative block h-5 w-5">
            <span
              className={`absolute left-0 top-[3px] block h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                menuOpen ? 'translate-y-[6px] rotate-45' : 'translate-y-0 rotate-0'
              }`}
            />
            <span
              className={`absolute left-0 top-[9px] block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                menuOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 top-[15px] block h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                menuOpen ? '-translate-y-[6px] -rotate-45' : 'translate-y-0 rotate-0'
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu drawer kept mounted for smooth expand/collapse transition */}
      <div
        id="mobile-nav"
        aria-hidden={!menuOpen}
        className={`grid overflow-hidden border-[#2a2c32] bg-[#121316] transition-[grid-template-rows,opacity,visibility,border-color] duration-300 ease-in-out motion-reduce:transition-none md:hidden ${
          menuOpen
            ? 'visible grid-rows-[1fr] border-t opacity-100 pointer-events-auto'
            : 'invisible grid-rows-[0fr] border-t-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  tabIndex={menuOpen ? undefined : -1}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-[3px] px-3 py-2.5 text-sm font-medium text-[#d0d3d9] transition-colors hover:bg-[#1b1c20] hover:text-[#f04242]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={profile.resumeUrl}
                tabIndex={menuOpen ? undefined : -1}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-red w-full"
              >
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
