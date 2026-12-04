import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { schoolConfig } from '../config/schoolConfig';
import { SchoolCrest } from './SchoolCrest';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#08265C] border-b border-white/15 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-6 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] rounded-md"
        >
          <span className="shrink-0">
            <SchoolCrest size={36} />
          </span>
          <span className="font-display text-base sm:text-xl font-bold tracking-tight text-white truncate">
            {schoolConfig.identity.name}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/90"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FFC928] transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#FFC928] after:transition-all after:duration-150 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#FFC928] px-5 py-2.5 text-sm font-semibold text-[#08265C] hover:bg-[#F2B705] transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm"
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/20 p-2.5 min-h-[44px] min-w-[44px] text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-white/15 bg-[#05193E] px-4 py-4 sm:px-6 max-h-[calc(100dvh-68px)] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center min-h-[44px] rounded-lg px-3 py-2 text-base font-medium text-white/90 hover:bg-white/10 hover:text-[#FFC928] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="flex w-full items-center justify-center min-h-[44px] rounded-lg bg-[#FFC928] px-5 py-2.5 text-sm font-semibold text-[#08265C] hover:bg-[#F2B705] transition-colors"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
