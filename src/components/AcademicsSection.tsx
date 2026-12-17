import { Edit3 } from 'lucide-react';
import { SchoolContent } from '../data/schoolContent';

interface AcademicsSectionProps {
  academics: SchoolContent['academics'];
  onEditClick: () => void;
}

export function AcademicsSection({ academics, onEditClick }: AcademicsSectionProps) {
  return (
    <section id="academics" className="bg-forest-950 py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-gold-400">
              Academics &amp; Curriculum
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Structured Learning Across School Stages
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-300">
              {academics.managementNote}
            </p>
          </div>

          <button
            type="button"
            onClick={onEditClick}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-gold-400/50 bg-forest-900 px-4 py-2 text-xs font-semibold text-gold-300 transition-colors hover:border-gold-400 hover:bg-forest-800 whitespace-nowrap shrink-0"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Update Classes &amp; Curriculum</span>
          </button>
        </div>

        {/* Academic Stages */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {academics.stages.map((stage, idx) => (
            <div
              key={stage.id}
              className="flex flex-col justify-between rounded-xl border border-white/15 bg-forest-900/70 p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-neutral-300">
                  <span className="font-serif text-sm font-semibold tabular-nums text-gold-400">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="text-right text-neutral-300">
                    {stage.confirmed ? 'Confirmed by Management' : 'Pending Confirmation'}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                  {stage.stageName}
                </h3>

                <p className="mt-1 text-sm font-medium text-gold-300">
                  {stage.classRange}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Curriculum & Medium Summary */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-forest-900/40 p-6">
            <h3 className="font-serif text-lg font-semibold text-white">
              Curriculum Framework
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-200">
              {academics.curriculumNote}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-forest-900/40 p-6">
            <h3 className="font-serif text-lg font-semibold text-white">
              Medium &amp; Board Particulars
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-200">
              {academics.mediumNote}
            </p>
            <p className="mt-3 text-xs text-neutral-300">
              For verified admission eligibility and class availability, contact{' '}
              <a
                href="tel:+919411096317"
                className="font-semibold text-gold-300 underline decoration-gold-400/50 underline-offset-4 hover:text-gold-200"
              >
                +91 9411096317
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
