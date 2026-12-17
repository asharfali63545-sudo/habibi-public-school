import React, { useState, useEffect } from 'react';
import {
  Upload,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Edit3,
} from 'lucide-react';
import {
  GalleryCategory,
  GalleryPhoto,
  SchoolContent,
} from '../data/schoolContent';

interface GallerySectionProps {
  gallery: SchoolContent['gallery'];
  schoolName: string;
  onAddPhotos: (newPhotos: GalleryPhoto[]) => void;
  onOpenGalleryEditor: () => void;
}

type FilterOption = 'All' | GalleryCategory;

function resizeImageToDataUrl(file: File, maxWidth = 1280): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Read error'));
    reader.readAsDataURL(file);
  });
}

export function GallerySection({
  gallery,
  schoolName,
  onAddPhotos,
  onOpenGalleryEditor,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const [uploadStatus, setUploadStatus] = useState<string>('');

  const filteredPhotos =
    filter === 'All'
      ? gallery.photos
      : gallery.photos.filter((photo) => photo.category === filter);

  const officialCount = gallery.photos.filter((p) => !p.isIllustrative).length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleQuickUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadStatus('');
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: GalleryPhoto[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const dataUrl = await resizeImageToDataUrl(file);
        const title =
          file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ') ||
          `${schoolName} Campus`;
        added.push({
          id: `official-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          src: dataUrl,
          title,
          caption: `Official campus photograph of ${schoolName}, Dingarpur.`,
          category: 'Campus',
          isIllustrative: false,
        });
      } catch {
        // Ignore single broken file
      }
    }

    if (added.length > 0) {
      onAddPhotos(added);
      setFilter('All');
      setUploadStatus(
        `${added.length} official school ${added.length === 1 ? 'photograph' : 'photographs'} added.`
      );
    } else {
      setUploadStatus('Please select valid JPG, PNG, or WebP photographs.');
    }
    e.target.value = '';
  };

  const filterTabs: FilterOption[] = ['All', 'Campus', 'Classrooms', 'Grounds'];
  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-gold-700">
              Campus Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-950 text-balance">
              Inside {schoolName}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
              {officialCount > 0
                ? 'Official photographs of our campus and learning spaces in Dingarpur.'
                : 'To uphold factual accuracy, unrelated school images are never presented as actual campus photos. Upload your official Google Maps school photographs below to populate the live gallery.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-forest-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-800 whitespace-nowrap shrink-0">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload Official Photos</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleQuickUpload}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={onOpenGalleryEditor}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 transition-colors hover:bg-forest-50 whitespace-nowrap shrink-0"
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Manage Gallery</span>
            </button>
          </div>
        </div>

        {uploadStatus && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-forest-900/20 bg-forest-50 px-4 py-2.5 text-xs font-medium text-forest-900"
          >
            {uploadStatus}
          </div>
        )}

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div
            className="inline-flex items-center gap-1 rounded-lg bg-neutral-100 p-1"
            role="tablist"
            aria-label="Gallery category filter"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => {
                  setFilter(tab);
                  setLightboxIndex(null);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-white text-forest-950 shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {tab === 'All' ? 'All Views' : tab}
              </button>
            ))}
          </div>

          <p className="text-xs text-neutral-500 tabular-nums">
            Showing {filteredPhotos.length}{' '}
            {filteredPhotos.length === 1 ? 'view' : 'views'}
          </p>
        </div>

        {/* Gallery Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 px-6 py-14 text-center">
            <ImageIcon className="h-10 w-10 text-neutral-400" aria-hidden="true" />
            <p className="mt-3 font-serif text-lg font-semibold text-forest-950">
              No photographs in {filter} yet
            </p>
            <p className="mt-1 max-w-md text-sm text-neutral-600">
              Upload official Google Maps photographs of {schoolName} or switch back to All Views.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, idx) => (
              <figure
                key={photo.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-forest-50 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
                >
                  {!brokenIds[photo.id] ? (
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-forest-50 to-neutral-100 p-6 text-center">
                      <ImageIcon
                        className="h-8 w-8 text-forest-800"
                        aria-hidden="true"
                      />
                      <span className="mt-2 text-xs font-medium text-forest-900">
                        {photo.title}
                      </span>
                    </div>
                  )}
                </button>

                <figcaption className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-medium text-gold-700">
                        {photo.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {photo.isIllustrative
                          ? 'Illustrative Preview'
                          : 'Official Campus Photo'}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold text-forest-950">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                      {photo.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}

            {/* Dedicated Official Photo Upload Card */}
            <label className="flex aspect-[4/3] sm:aspect-auto min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-forest-800/35 bg-forest-50/40 p-6 text-center transition-colors hover:border-forest-900 hover:bg-forest-50">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/20 bg-white text-forest-900">
                <Upload className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-lg font-semibold text-forest-950">
                Add Official Google Maps Photos
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-neutral-600">
                Select campus entrance, building, or classroom photos from your device to display here.
              </p>
              <span className="mt-4 inline-flex items-center rounded-lg border border-forest-900 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest-900">
                Choose Images
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleQuickUpload}
                className="sr-only"
              />
            </label>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
              <div>
                <p className="text-xs font-medium text-gold-700">
                  {activeLightboxPhoto.category} ·{' '}
                  {activeLightboxPhoto.isIllustrative
                    ? 'Illustrative Preview'
                    : 'Official Campus Photo'}
                </p>
                <h3 className="font-serif text-lg font-semibold text-forest-950">
                  {activeLightboxPhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                aria-label="Close photo view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-neutral-950 flex items-center justify-center max-h-[70vh]">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest-950 shadow hover:bg-white"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest-950 shadow hover:bg-white"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 text-sm text-neutral-600">
              {activeLightboxPhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
