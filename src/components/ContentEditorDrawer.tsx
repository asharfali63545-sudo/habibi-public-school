import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  Upload,
  RotateCcw,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import {
  SchoolContent,
  GalleryCategory,
  AcademicStage,
  FacilityItem,
  GalleryPhoto,
} from '../data/schoolContent';

export type EditorTab = 'general' | 'academics' | 'facilities' | 'gallery';

interface ContentEditorDrawerProps {
  isOpen: boolean;
  initialTab?: EditorTab;
  content: SchoolContent;
  onClose: () => void;
  onSave: (updated: SchoolContent) => void;
  onReset: () => void;
}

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
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function ContentEditorDrawer({
  isOpen,
  initialTab = 'general',
  content,
  onClose,
  onSave,
  onReset,
}: ContentEditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>(initialTab);
  const [draft, setDraft] = useState<SchoolContent>(content);
  const [uploadError, setUploadError] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(content);
      setActiveTab(initialTab);
      setUploadError('');
      setSavedNotice(false);
    }
  }, [isOpen, initialTab, content]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleAddStage = () => {
    const newStage: AcademicStage = {
      id: `stage-${Date.now()}`,
      stageName: 'New Class Wing',
      classRange: 'Classes to be confirmed',
      description: 'Add confirmed subjects and learning focus for this class level.',
      confirmed: false,
    };
    setDraft((prev) => ({
      ...prev,
      academics: {
        ...prev.academics,
        stages: [...prev.academics.stages, newStage],
      },
    }));
  };

  const handleAddFacility = () => {
    const newFacility: FacilityItem = {
      id: `fac-${Date.now()}`,
      title: 'New Campus Facility',
      category: 'Campus Space',
      description: 'Describe this verified school facility for parents and visitors.',
      confirmed: false,
    };
    setDraft((prev) => ({
      ...prev,
      facilities: {
        ...prev.facilities,
        items: [...prev.facilities.items, newFacility],
      },
    }));
  };

  const handlePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    asHero = false
  ) => {
    setUploadError('');
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      const uploadedPhotos: GalleryPhoto[] = [];
      for (const file of Array.from(files)) {
        if (!file.type.startsWith('image/')) {
          setUploadError('Please select valid image files (JPG, PNG, or WebP).');
          continue;
        }
        const dataUrl = await resizeImageToDataUrl(file);
        if (asHero) {
          setDraft((prev) => ({
            ...prev,
            gallery: {
              ...prev.gallery,
              heroPhotoSrc: dataUrl,
            },
          }));
        } else {
          const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
          uploadedPhotos.push({
            id: `official-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            src: dataUrl,
            title: cleanTitle || 'Habibi Public School Campus',
            caption: 'Official photograph of Habibi Public School, Dingarpur.',
            category: 'Campus',
            isIllustrative: false,
          });
        }
      }

      if (uploadedPhotos.length > 0) {
        setDraft((prev) => ({
          ...prev,
          gallery: {
            ...prev.gallery,
            photos: [...uploadedPhotos, ...prev.gallery.photos],
          },
        }));
      }
    } catch {
      setUploadError('Unable to process the selected image. Please try another file.');
    }
    e.target.value = '';
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'general', label: 'School & About' },
    { id: 'academics', label: 'Academics' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Campus Photos' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
    >
      <div className="relative flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-serif text-xl font-semibold text-forest-900"
            >
              School Content Editor
            </h2>
            <p className="text-xs text-neutral-500">
              Update official school details, classes, facilities, and campus photos locally.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
            aria-label="Close editor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-neutral-200 bg-neutral-50 px-6 py-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-forest-900 text-white'
                  : 'text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'general' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={draft.identity.heroHeadline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      identity: { ...p.identity, heroHeadline: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Hero Introduction
                </label>
                <textarea
                  rows={3}
                  value={draft.identity.heroIntro}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      identity: { ...p.identity, heroIntro: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  About Us Introduction
                </label>
                <textarea
                  rows={3}
                  value={draft.about.introduction}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      about: { ...p.about, introduction: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Vision Statement
                  </label>
                  <textarea
                    rows={3}
                    value={draft.about.vision}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        about: { ...p.about, vision: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Mission Statement
                  </label>
                  <textarea
                    rows={3}
                    value={draft.about.mission}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        about: { ...p.about, mission: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="border-t border-neutral-200 pt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Google Maps Directions Link
                  </label>
                  <input
                    type="url"
                    value={draft.identity.googleMapsUrl}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        identity: { ...p.identity, googleMapsUrl: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    School Office Enquiry Hours Note
                  </label>
                  <input
                    type="text"
                    value={draft.identity.officeHoursNote}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        identity: { ...p.identity, officeHoursNote: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'academics' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Medium of Instruction / Board Status Note
                </label>
                <input
                  type="text"
                  value={draft.academics.mediumNote}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      academics: { ...p.academics, mediumNote: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Curriculum Approach
                </label>
                <textarea
                  rows={3}
                  value={draft.academics.curriculumNote}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      academics: { ...p.academics, curriculumNote: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <h3 className="font-serif text-base font-semibold text-forest-900">
                  Classes & Wings
                </h3>
                <button
                  type="button"
                  onClick={handleAddStage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-forest-900 px-3 py-1.5 text-xs font-medium text-forest-900 hover:bg-forest-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Class Level
                </button>
              </div>

              <div className="space-y-4">
                {draft.academics.stages.map((stage, idx) => (
                  <div
                    key={stage.id}
                    className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-neutral-500">
                        Wing {idx + 1}
                      </span>
                      <div className="flex items-center gap-3">
                        <label className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={stage.confirmed}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                academics: {
                                  ...p.academics,
                                  stages: p.academics.stages.map((item) =>
                                    item.id === stage.id
                                      ? { ...item, confirmed: e.target.checked }
                                      : item
                                  ),
                                },
                              }))
                            }
                            className="h-4 w-4 accent-forest-900 rounded"
                          />
                          Confirmed by Management
                        </label>
                        {draft.academics.stages.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((p) => ({
                                ...p,
                                academics: {
                                  ...p.academics,
                                  stages: p.academics.stages.filter(
                                    (item) => item.id !== stage.id
                                  ),
                                },
                              }))
                            }
                            className="text-neutral-400 hover:text-red-600 transition-colors"
                            aria-label={`Remove ${stage.stageName}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={stage.stageName}
                        placeholder="Wing Name (e.g., Primary Wing)"
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            academics: {
                              ...p.academics,
                              stages: p.academics.stages.map((item) =>
                                item.id === stage.id
                                  ? { ...item, stageName: e.target.value }
                                  : item
                              ),
                            },
                          }))
                        }
                        className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={stage.classRange}
                        placeholder="Classes (e.g., Class I to Class V)"
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            academics: {
                              ...p.academics,
                              stages: p.academics.stages.map((item) =>
                                item.id === stage.id
                                  ? { ...item, classRange: e.target.value }
                                  : item
                              ),
                            },
                          }))
                        }
                        className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={stage.description}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          academics: {
                            ...p.academics,
                            stages: p.academics.stages.map((item) =>
                              item.id === stage.id
                                ? { ...item, description: e.target.value }
                                : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'facilities' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-semibold text-forest-900">
                  Verified Campus Facilities
                </h3>
                <button
                  type="button"
                  onClick={handleAddFacility}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-forest-900 px-3 py-1.5 text-xs font-medium text-forest-900 hover:bg-forest-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Facility
                </button>
              </div>

              <div className="space-y-4">
                {draft.facilities.items.map((fac) => (
                  <div
                    key={fac.id}
                    className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={fac.confirmed}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              facilities: {
                                ...p.facilities,
                                items: p.facilities.items.map((item) =>
                                  item.id === fac.id
                                    ? { ...item, confirmed: e.target.checked }
                                    : item
                                ),
                              },
                            }))
                          }
                          className="h-4 w-4 accent-forest-900 rounded"
                        />
                        Confirmed Facility
                      </label>
                      {draft.facilities.items.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              facilities: {
                                ...p.facilities,
                                items: p.facilities.items.filter(
                                  (item) => item.id !== fac.id
                                ),
                              },
                            }))
                          }
                          className="text-neutral-400 hover:text-red-600 transition-colors"
                          aria-label={`Remove ${fac.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={fac.title}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            facilities: {
                              ...p.facilities,
                              items: p.facilities.items.map((item) =>
                                item.id === fac.id
                                  ? { ...item, title: e.target.value }
                                  : item
                              ),
                            },
                          }))
                        }
                        className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={fac.category}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            facilities: {
                              ...p.facilities,
                              items: p.facilities.items.map((item) =>
                                item.id === fac.id
                                  ? { ...item, category: e.target.value }
                                  : item
                              ),
                            },
                          }))
                        }
                        className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={fac.description}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          facilities: {
                            ...p.facilities,
                            items: p.facilities.items.map((item) =>
                              item.id === fac.id
                                ? { ...item, description: e.target.value }
                                : item
                            ),
                          },
                        }))
                      }
                      className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="space-y-6">
              {uploadError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                  {uploadError}
                </div>
              )}

              {/* Hero photo uploader */}
              <div className="rounded-xl border border-neutral-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-forest-900">
                      Official Hero Campus Photograph
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Upload a real exterior photo of Habibi Public School from Google Maps or device.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-forest-900 px-3 py-2 text-xs font-medium text-white hover:bg-forest-800 transition-colors whitespace-nowrap shrink-0">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Hero
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, true)}
                      className="sr-only"
                    />
                  </label>
                </div>
                {draft.gallery.heroPhotoSrc && (
                  <div className="flex items-center justify-between gap-3 rounded-lg bg-neutral-50 p-2.5 border border-neutral-200">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={draft.gallery.heroPhotoSrc}
                        alt="Uploaded hero preview"
                        className="h-12 w-16 rounded object-cover shrink-0"
                      />
                      <span className="text-xs text-neutral-700 truncate">
                        Official hero campus photo active
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          gallery: { ...p.gallery, heroPhotoSrc: null },
                        }))
                      }
                      className="text-xs font-medium text-red-600 hover:text-red-700 whitespace-nowrap shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Gallery photos uploader */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-forest-900">
                      Gallery Photographs
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Upload multiple school photographs and remove illustrative previews anytime.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-forest-900 px-3 py-2 text-xs font-medium text-forest-900 hover:bg-forest-50 transition-colors whitespace-nowrap shrink-0">
                    <ImageIcon className="h-3.5 w-3.5" />
                    Add Photos
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handlePhotoUpload(e, false)}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="space-y-3">
                  {draft.gallery.photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="flex flex-col sm:flex-row gap-3 rounded-xl border border-neutral-200 p-3 bg-neutral-50/70"
                    >
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="h-24 w-full sm:w-32 rounded-lg object-cover shrink-0 bg-neutral-200"
                      />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="text"
                            value={photo.title}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                gallery: {
                                  ...p.gallery,
                                  photos: p.gallery.photos.map((item) =>
                                    item.id === photo.id
                                      ? { ...item, title: e.target.value }
                                      : item
                                  ),
                                },
                              }))
                            }
                            className="w-full rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-semibold text-neutral-900"
                          />
                          <select
                            value={photo.category}
                            onChange={(e) =>
                              setDraft((p) => ({
                                ...p,
                                gallery: {
                                  ...p.gallery,
                                  photos: p.gallery.photos.map((item) =>
                                    item.id === photo.id
                                      ? {
                                          ...item,
                                          category: e.target.value as GalleryCategory,
                                        }
                                      : item
                                  ),
                                },
                              }))
                            }
                            className="rounded border border-neutral-300 bg-white px-2 py-1 text-xs text-neutral-700"
                          >
                            <option value="Campus">Campus</option>
                            <option value="Classrooms">Classrooms</option>
                            <option value="Grounds">Grounds</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((p) => ({
                                ...p,
                                gallery: {
                                  ...p.gallery,
                                  photos: p.gallery.photos.filter(
                                    (item) => item.id !== photo.id
                                  ),
                                },
                              }))
                            }
                            className="text-neutral-400 hover:text-red-600 p-1"
                            aria-label={`Delete ${photo.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={photo.caption}
                          onChange={(e) =>
                            setDraft((p) => ({
                              ...p,
                              gallery: {
                                ...p.gallery,
                                photos: p.gallery.photos.map((item) =>
                                  item.id === photo.id
                                    ? { ...item, caption: e.target.value }
                                    : item
                                ),
                              },
                            }))
                          }
                          className="w-full rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs text-neutral-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to Defaults
          </button>

          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-forest-800">
                <Check className="h-3.5 w-3.5" />
                Saved locally
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-forest-900 px-4 py-2 text-xs font-medium text-white hover:bg-forest-800 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
