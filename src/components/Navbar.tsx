import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';

interface NavbarProps {
  schoolName: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  schoolName,
  phoneDisplay,
  phoneHref,
  whatsappDigits,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-900 rounded"
        >
          <SchoolCrest className="h-8 w-8 shrink-0" />
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-forest-900 whitespace-nowrap shrink-0">
            {schoolName}
          </span>
        </a>

        {/* Zone 2: 5 Single-line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:text-forest-900 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold-500 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-900 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#admissions"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-forest-900 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 whitespace-nowrap shrink-0"
          >
            Apply Now
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-forest-900 transition-colors hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-neutral-200 bg-white px-4 pb-6 pt-4 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-neutral-800 transition-colors hover:bg-forest-50 hover:text-forest-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid gap-2.5 border-t border-neutral-200 pt-4">
            <a
              href="#admissions"
              onClick={handleNavClick}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
            >
              Apply for Admission
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={phoneHref}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-forest-900 transition-colors hover:bg-neutral-50"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  'Hello Habibi Public School, I would like to enquire about admissions.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-gold-500 bg-gold-50 px-3 py-2 text-xs font-semibold text-forest-950 transition-colors hover:bg-gold-100"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
