export type GalleryCategory = 'Campus' | 'Classrooms' | 'Grounds';

export interface AcademicStage {
  id: string;
  stageName: string;
  classRange: string;
  description: string;
  confirmed: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  confirmed: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  isIllustrative: boolean;
}

export interface EducationalValue {
  id: string;
  title: string;
  description: string;
}

export interface SchoolContent {
  identity: {
    name: string;
    locationShort: string;
    address: string;
    plusCode: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDigits: string;
    googleMapsUrl: string;
    heroHeadline: string;
    heroIntro: string;
    officeHoursNote: string;
  };
  about: {
    introduction: string;
    vision: string;
    mission: string;
    values: EducationalValue[];
  };
  academics: {
    managementNote: string;
    mediumNote: string;
    curriculumNote: string;
    stages: AcademicStage[];
  };
  facilities: {
    managementNote: string;
    items: FacilityItem[];
  };
  gallery: {
    heroPhotoSrc: string | null;
    photos: GalleryPhoto[];
  };
}

export const STORAGE_KEY = 'habibi_public_school_content_v1';

export const DEFAULT_SCHOOL_CONTENT: SchoolContent = {
  identity: {
    name: 'Habibi Public School',
    locationShort: 'Dingarpur, Uttar Pradesh',
    address: 'PPC8+J6P, Dingarpur, Uttar Pradesh 244301',
    plusCode: 'PPC8+J6P',
    phoneDisplay: '+91 9411096317',
    phoneHref: 'tel:+919411096317',
    whatsappDigits: '919411096317',
    googleMapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=PPC8%2BJ6P,+Dingarpur,+Uttar+Pradesh+244301',
    heroHeadline: 'Grounded Education for Curious Young Minds in Dingarpur',
    heroIntro:
      'Habibi Public School welcomes families across Dingarpur and surrounding communities to a calm, disciplined learning environment focused on foundational literacy, character, and steady academic growth.',
    officeHoursNote:
      'Campus enquiry hours are managed by the school office. Call or message via WhatsApp before visiting.',
  },
  about: {
    introduction:
      'Serving students and families in Dingarpur, Uttar Pradesh, Habibi Public School is dedicated to providing steady, respectful, and attentive schooling. We partner closely with parents to nurture foundational knowledge, everyday discipline, and a welcoming atmosphere where every child is known and guided.',
    vision:
      'To cultivate thoughtful, responsible, and confident learners who carry strong academic habits and ethical character into every stage of life.',
    mission:
      'To deliver attentive classroom instruction, uphold respectful school culture, and maintain an approachable, supportive campus for families in Dingarpur and nearby areas.',
    values: [
      {
        id: 'val-1',
        title: 'Foundational Clarity',
        description:
          'Building genuine comprehension in reading, writing, and core reasoning before rushing ahead.',
      },
      {
        id: 'val-2',
        title: 'Disciplined Conduct',
        description:
          'Encouraging punctuality, personal responsibility, and courteous behavior inside and outside the classroom.',
      },
      {
        id: 'val-3',
        title: 'Respect & Inclusion',
        description:
          'Fostering mutual respect among students, teachers, and parents across the local community.',
      },
      {
        id: 'val-4',
        title: 'Steady Growth',
        description:
          'Guiding each student consistently through regular practice, feedback, and parent communication.',
      },
    ],
  },
  academics: {
    managementNote:
      'Class divisions, board affiliation, and detailed syllabus particulars below are editable placeholders pending final confirmation from Habibi Public School management.',
    mediumNote: 'To be confirmed by school management (editable via School Content Editor).',
    curriculumNote:
      'Structured around age-appropriate foundational subjects, language development, and regular classroom assessment. Specific curriculum details and academic calendar dates can be confirmed directly with the school office.',
    stages: [
      {
        id: 'stage-pre-primary',
        stageName: 'Early Years / Pre-Primary',
        classRange: 'Classes to be confirmed',
        description:
          'Gentle introduction to structured schooling, phonics, numeracy basics, and social readiness in an encouraging classroom setting.',
        confirmed: false,
      },
      {
        id: 'stage-primary',
        stageName: 'Primary Section',
        classRange: 'Classes to be confirmed',
        description:
          'Core literacy, mathematics, environmental awareness, and neat study habits with close teacher guidance.',
        confirmed: false,
      },
      {
        id: 'stage-middle',
        stageName: 'Upper Primary / Middle',
        classRange: 'Classes to be confirmed',
        description:
          'Subject-focused instruction strengthening analytical thinking, written expression, and independent study discipline.',
        confirmed: false,
      },
    ],
  },
  facilities: {
    managementNote:
      'Facility descriptions are kept conservative and editable until specific campus amenities are verified by school management.',
    items: [
      {
        id: 'fac-classrooms',
        title: 'Classrooms',
        category: 'Academic Spaces',
        description:
          'Dedicated classroom spaces arranged for attentive instruction, clear sightlines, and orderly daily learning.',
        confirmed: true,
      },
      {
        id: 'fac-environment',
        title: 'Learning Environment',
        category: 'Campus Atmosphere',
        description:
          'A calm, supervised school atmosphere designed to help students focus, participate, and build daily study routines.',
        confirmed: true,
      },
      {
        id: 'fac-playground',
        title: 'Playground & Outdoor Space',
        category: 'Student Activity',
        description:
          'Open outdoor space within the campus setting for physical movement, recess recreation, and morning assembly.',
        confirmed: false,
      },
    ],
  },
  gallery: {
    heroPhotoSrc: null,
    photos: [
      {
        id: 'gal-courtyard-preview',
        src: '/src/assets/images/gallery_school_courtyard_1797486137002.jpg',
        title: 'Campus Walkway & Shade Courtyard',
        caption:
          'Illustrative architectural preview — upload official Google Maps campus photographs to replace.',
        category: 'Campus',
        isIllustrative: true,
      },
      {
        id: 'gal-classroom-preview',
        src: '/src/assets/images/gallery_classroom_interior_1797486135549.jpg',
        title: 'Bright Classroom Study Setting',
        caption:
          'Illustrative classroom environment preview — upload official school photographs to replace.',
        category: 'Classrooms',
        isIllustrative: true,
      },
    ],
  },
};

export function loadSchoolContent(): SchoolContent {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SCHOOL_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SchoolContent>;
    return {
      identity: { ...DEFAULT_SCHOOL_CONTENT.identity, ...parsed.identity },
      about: {
        ...DEFAULT_SCHOOL_CONTENT.about,
        ...parsed.about,
        values: parsed.about?.values?.length
          ? parsed.about.values
          : DEFAULT_SCHOOL_CONTENT.about.values,
      },
      academics: {
        ...DEFAULT_SCHOOL_CONTENT.academics,
        ...parsed.academics,
        stages: parsed.academics?.stages?.length
          ? parsed.academics.stages
          : DEFAULT_SCHOOL_CONTENT.academics.stages,
      },
      facilities: {
        ...DEFAULT_SCHOOL_CONTENT.facilities,
        ...parsed.facilities,
        items: parsed.facilities?.items?.length
          ? parsed.facilities.items
          : DEFAULT_SCHOOL_CONTENT.facilities.items,
      },
      gallery: {
        heroPhotoSrc:
          parsed.gallery?.heroPhotoSrc !== undefined
            ? parsed.gallery.heroPhotoSrc
            : DEFAULT_SCHOOL_CONTENT.gallery.heroPhotoSrc,
        photos: parsed.gallery?.photos
          ? parsed.gallery.photos
          : DEFAULT_SCHOOL_CONTENT.gallery.photos,
      },
    };
  } catch {
    return DEFAULT_SCHOOL_CONTENT;
  }
}

export function saveSchoolContent(content: SchoolContent): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetSchoolContent(): SchoolContent {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_SCHOOL_CONTENT;
}
