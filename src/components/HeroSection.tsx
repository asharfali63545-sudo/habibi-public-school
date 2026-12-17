import { useState } from 'react';
import { ArrowRight, MapPin, Phone, School } from 'lucide-react';
import { SchoolContent } from '../data/schoolContent';

interface HeroSectionProps {
  content: SchoolContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const heroSrc =
    content.gallery.heroPhotoSrc ||
    '/src/assets/images/gallery_school_courtyard_1797486137002.jpg';
  const isOfficialHero = Boolean(content.gallery.heroPhotoSrc);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-forest-50/60 via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Welcome & Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-gold-700">
              <span>Welcome to {content.identity.name}</span>
              <span aria-hidden="true">·</span>
              <span>{content.identity.locationShort}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-forest-950 text-balance">
              {content.identity.heroHeadline}
            </h1>

            <div className="mt-5 h-[2px] w-16 bg-gold-500" aria-hidden="true" />

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-600">
              {content.identity.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#admissions"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-forest-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 whitespace-nowrap shrink-0"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition-colors duration-150 hover:border-forest-900/40 hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 whitespace-nowrap shrink-0"
              >
                Explore Our School
              </a>
            </div>
          </div>

          {/* Right Column: Curated Campus Visual Frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-forest-950 shadow-sm min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]">
              {!imgError ? (
                <img
                  src={heroSrc}
                  alt={
                    isOfficialHero
                      ? `${content.identity.name} campus exterior in Dingarpur`
                      : 'Illustrative sunlit school courtyard learning walkway preview'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full flex-1 object-cover"
                />
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-forest-900 via-forest-950 to-forest-900 p-8 text-center text-white">
                  <School className="h-12 w-12 text-gold-400" aria-hidden="true" />
                  <p className="mt-4 font-serif text-xl font-semibold">
                    {content.identity.name}
                  </p>
                  <p className="mt-1 text-sm text-neutral-300">
                    {content.identity.address}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-gold-300">
                  {isOfficialHero
                    ? 'Official Campus Photograph'
                    : 'Illustrative Campus Preview'}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {isOfficialHero
                    ? `${content.identity.name}, Dingarpur`
                    : 'Official Google Maps school photographs can be added in the Gallery section'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Operational Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium text-neutral-500">Campus Location</p>
            <p className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-forest-950">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              <span>Dingarpur, Uttar Pradesh 244301</span>
            </p>
          </div>

          <div className="p-4 sm:p-5 sm:border-t lg:border-t-0 border-neutral-200">
            <p className="text-xs font-medium text-neutral-500">Google Maps Plus Code</p>
            <p className="mt-1 text-sm font-semibold tabular-nums text-forest-950">
              {content.identity.plusCode}
            </p>
          </div>

          <div className="p-4 sm:p-5 border-t lg:border-t-0 border-neutral-200">
            <p className="text-xs font-medium text-neutral-500">Direct Helpline</p>
            <a
              href={content.identity.phoneHref}
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-forest-900 hover:text-gold-700 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
              <span>{content.identity.phoneDisplay}</span>
            </a>
          </div>

          <div className="p-4 sm:p-5 border-t lg:border-t-0 border-neutral-200">
            <p className="text-xs font-medium text-neutral-500">Admissions Desk</p>
            <a
              href="#admissions"
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-gold-700 transition-colors"
            >
              <span>Submit Enquiry Online</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
