import { SchoolCrest } from './SchoolCrest';
import { SchoolContent } from '../data/schoolContent';

interface FooterProps {
  identity: SchoolContent['identity'];
  onOpenEditor: () => void;
}

export function Footer({ identity, onOpenEditor }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <SchoolCrest className="h-8 w-8 shrink-0" />
              <span className="font-serif text-lg font-semibold text-forest-950">
                {identity.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-neutral-600">
              {identity.address}
            </p>
            <p className="mt-1 text-xs font-medium tabular-nums text-forest-900">
              <a href={identity.phoneHref} className="hover:underline">
                {identity.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-forest-950">Quick Links</p>
            <nav
              aria-label="Footer navigation"
              className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-neutral-600"
            >
              <a href="#home" className="hover:text-forest-900">
                Home
              </a>
              <a href="#about" className="hover:text-forest-900">
                About Us
              </a>
              <a href="#academics" className="hover:text-forest-900">
                Academics
              </a>
              <a href="#facilities" className="hover:text-forest-900">
                Facilities
              </a>
              <a href="#gallery" className="hover:text-forest-900">
                Gallery
              </a>
              <a href="#admissions" className="hover:text-forest-900">
                Admissions
              </a>
              <a href="#contact" className="hover:text-forest-900">
                Contact Us
              </a>
            </nav>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between">
            <button
              type="button"
              onClick={onOpenEditor}
              className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-medium text-forest-900 transition-colors hover:bg-forest-50"
            >
              School Content Editor
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {identity.name}. All rights reserved.</p>
          <p>Dingarpur, Uttar Pradesh 244301, India</p>
        </div>
      </div>
    </footer>
  );
}
