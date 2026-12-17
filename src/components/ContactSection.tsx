import { useState } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Navigation,
  Copy,
  Check,
} from 'lucide-react';
import { SchoolContent } from '../data/schoolContent';

interface ContactSectionProps {
  identity: SchoolContent['identity'];
}

export function ContactSection({ identity }: ContactSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${identity.whatsappDigits}?text=${encodeURIComponent(
    `Hello ${identity.name}, I would like to connect with the school office.`
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${identity.name}, ${identity.address}`);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="contact" className="border-t border-neutral-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Contact Information & Direct Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-gold-700">
              Contact Us
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-950 text-balance">
              Visit or Reach {identity.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
              {identity.officeHoursNote}
            </p>

            <dl className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-semibold text-neutral-500">School Name</dt>
                <dd className="mt-1 text-sm font-semibold text-forest-950 sm:col-span-2 sm:mt-0">
                  {identity.name}
                </dd>
              </div>

              <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-semibold text-neutral-500">Phone Number</dt>
                <dd className="mt-1 sm:col-span-2 sm:mt-0">
                  <a
                    href={identity.phoneHref}
                    className="text-sm font-semibold tabular-nums text-forest-900 hover:text-gold-700 transition-colors"
                  >
                    {identity.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-semibold text-neutral-500">Campus Address</dt>
                <dd className="mt-1 text-sm text-neutral-800 sm:col-span-2 sm:mt-0">
                  {identity.address}
                </dd>
              </div>
            </dl>

            {/* Primary Contact Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={identity.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-forest-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-gold-500 bg-gold-50 px-5 py-2.5 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-4 w-4 text-forest-900" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={identity.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 whitespace-nowrap shrink-0"
              >
                <Navigation className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>
            </div>
          </div>

          {/* Architectural Campus Location Card */}
          <div className="lg:col-span-6 flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-neutral-200 bg-forest-950 p-6 sm:p-8 text-white">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/40 bg-forest-900 text-gold-400">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gold-300">
                        Campus Location Pin
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-white">
                        Dingarpur, Uttar Pradesh
                      </h3>
                    </div>
                  </div>

                  <span className="text-xs font-semibold tabular-nums text-gold-300">
                    PIN 244301
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-xs text-neutral-400">Full Postal Address</p>
                    <p className="mt-1 text-base font-medium leading-relaxed text-white">
                      {identity.name}
                      <br />
                      {identity.address}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-forest-900/70 p-4">
                    <div>
                      <p className="text-xs text-neutral-400">Plus Code</p>
                      <p className="mt-1 text-sm font-semibold tabular-nums text-gold-300">
                        {identity.plusCode}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">State &amp; Country</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Uttar Pradesh, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
                <a
                  href={identity.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-xs font-semibold text-forest-950 transition-colors hover:bg-gold-400 whitespace-nowrap"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Directions in Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-forest-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-800 whitespace-nowrap shrink-0"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
