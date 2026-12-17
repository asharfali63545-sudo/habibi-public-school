import { useState } from 'react';
import {
  DEFAULT_SCHOOL_CONTENT,
  GalleryPhoto,
  SchoolContent,
  loadSchoolContent,
  resetSchoolContent,
  saveSchoolContent,
} from './data/schoolContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AcademicsSection } from './components/AcademicsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { GallerySection } from './components/GallerySection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  ContentEditorDrawer,
  EditorTab,
} from './components/ContentEditorDrawer';

export default function App() {
  const [content, setContent] = useState<SchoolContent>(() => loadSchoolContent());
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('general');

  const openEditor = (tab: EditorTab) => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const handleSaveContent = (updated: SchoolContent) => {
    setContent(updated);
    saveSchoolContent(updated);
  };

  const handleResetContent = () => {
    const fresh = resetSchoolContent();
    setContent(fresh);
  };

  const handleAddGalleryPhotos = (newPhotos: GalleryPhoto[]) => {
    setContent((prev) => {
      const updated: SchoolContent = {
        ...prev,
        gallery: {
          ...prev.gallery,
          heroPhotoSrc: prev.gallery.heroPhotoSrc ?? newPhotos[0]?.src ?? null,
          photos: [...newPhotos, ...prev.gallery.photos],
        },
      };
      saveSchoolContent(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar
        schoolName={content.identity.name || DEFAULT_SCHOOL_CONTENT.identity.name}
        phoneDisplay={content.identity.phoneDisplay}
        phoneHref={content.identity.phoneHref}
        whatsappDigits={content.identity.whatsappDigits}
      />

      <main>
        <HeroSection content={content} />

        <AboutSection
          about={content.about}
          schoolName={content.identity.name}
          onEditClick={() => openEditor('general')}
        />

        <AcademicsSection
          academics={content.academics}
          onEditClick={() => openEditor('academics')}
        />

        <FacilitiesSection
          facilities={content.facilities}
          onEditClick={() => openEditor('facilities')}
        />

        <GallerySection
          gallery={content.gallery}
          schoolName={content.identity.name}
          onAddPhotos={handleAddGalleryPhotos}
          onOpenGalleryEditor={() => openEditor('gallery')}
        />

        <AdmissionsSection content={content} />

        <ContactSection identity={content.identity} />
      </main>

      <Footer
        identity={content.identity}
        onOpenEditor={() => openEditor('general')}
      />

      <ContentEditorDrawer
        isOpen={editorOpen}
        initialTab={editorTab}
        content={content}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveContent}
        onReset={handleResetContent}
      />
    </div>
  );
}
