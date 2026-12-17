import { SchoolContent } from '../data/schoolContent';

interface AboutSectionProps {
  about: SchoolContent['about'];
  schoolName: string;
  onEditClick: () => void;
}

export function AboutSection({ about, schoolName, onEditClick }: AboutSectionProps) {
  return (
    <section id="about" className="border-t border-neutral-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Intro Block */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-gold-700">
              About Our School
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-950 text-balance">
              Grounded Values &amp; Attentive Learning
            </h2>
            <button
              type="button"
              onClick={onEditClick}
              className="mt-4 text-xs font-medium text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-forest-900 hover:decoration-forest-900"
            >
              Edit school profile
            </button>
          </div>

          <div className="lg:col-span-8">
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-700">
              {about.introduction}
            </p>

            {/* Vision & Mission */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-200 bg-forest-50/50 p-6 sm:p-7">
                <div className="h-[2px] w-10 bg-gold-500" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-forest-950">
                  Our Vision
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-700">
                  {about.vision}
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-forest-50/50 p-6 sm:p-7">
                <div className="h-[2px] w-10 bg-forest-800" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-forest-950">
                  Our Mission
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-700">
                  {about.mission}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Educational Values */}
        <div className="mt-14 border-t border-neutral-200 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-700">
                Educational Principles
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
                Core Values at {schoolName}
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((val, index) => (
              <div
                key={val.id}
                className="rounded-xl border border-neutral-200 bg-white p-6 transition-shadow duration-200 hover:shadow-sm"
              >
                <span className="font-serif text-sm font-semibold tabular-nums text-gold-700">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <h4 className="mt-3 font-serif text-lg font-semibold text-forest-950">
                  {val.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
