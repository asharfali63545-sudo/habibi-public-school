import { useState } from 'react';
import { Edit3, School } from 'lucide-react';
import { SchoolContent } from '../data/schoolContent';

interface FacilitiesSectionProps {
  facilities: SchoolContent['facilities'];
  onEditClick: () => void;
}

export function FacilitiesSection({
  facilities,
  onEditClick,
}: FacilitiesSectionProps) {
  const [classroomImgError, setClassroomImgError] = useState(false);

  return (
    <section id="facilities" className="border-b border-neutral-200/80 bg-neutral-50/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-gold-700">
              Campus Facilities
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-950 text-balance">
              Spaces Designed for Focused Daily Study
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
              {facilities.managementNote}
            </p>
          </div>

          <button
            type="button"
            onClick={onEditClick}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 transition-colors hover:bg-forest-50 whitespace-nowrap shrink-0"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Facilities</span>
          </button>
        </div>

        {/* Asymmetric Layout: Featured Classroom Visual + Facility Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Representative Classroom Frame */}
          <div className="lg:col-span-5 flex">
            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white min-h-[260px]">
              {!classroomImgError ? (
                <img
                  src="/src/assets/images/gallery_classroom_interior_1797486135549.jpg"
                  alt="Illustrative bright classroom interior with student desks and chalkboard"
                  referrerPolicy="no-referrer"
                  onError={() => setClassroomImgError(true)}
                  className="h-64 w-full flex-1 object-cover lg:h-full"
                />
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center bg-forest-50 p-8 text-center">
                  <School className="h-10 w-10 text-forest-800" aria-hidden="true" />
                  <p className="mt-3 font-serif text-lg font-semibold text-forest-950">
                    Classrooms &amp; Study Spaces
                  </p>
                </div>
              )}

              <div className="border-t border-neutral-200 bg-white px-5 py-4">
                <p className="text-xs font-medium text-neutral-500">
                  Learning Environment · Illustrative Preview
                </p>
                <p className="mt-1 text-sm font-semibold text-forest-950">
                  Clean, attentive classroom spaces prepared for daily lessons
                </p>
              </div>
            </div>
          </div>

          {/* Facilities List */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {facilities.items.map((item, index) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 ${
                  index === 0 && facilities.items.length % 2 === 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                    <span className="font-semibold text-gold-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {item.confirmed
                        ? 'Core Campus Space'
                        : 'Details Editable by Management'}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-forest-950">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
