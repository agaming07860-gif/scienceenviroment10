import { Chapter, SubjectId, UploadedResource } from '../types';
import { physicsChapters } from './physicsChapters';
import { chemistryChapters } from './chemistryChapters';
import { biologyChapters } from './biologyChapters';

export const allChapters: Chapter[] = [
  ...physicsChapters,
  ...chemistryChapters,
  ...biologyChapters,
];

export const subjectMetadata: Record<
  SubjectId,
  {
    name: string;
    icon: string;
    description: string;
    chaptersCount: number;
    colorTheme: {
      primary: string;
      secondary: string;
      border: string;
      badge: string;
      text: string;
      lightBg: string;
      gradient: string;
    };
    keyTopics: string[];
  }
> = {
  physics: {
    name: 'Physics',
    icon: '⚛️',
    description: 'Master ray optics, circuits, electromagnetism, and energy physics with verified formulas & diagrams.',
    chaptersCount: 5,
    colorTheme: {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondary: 'bg-blue-50 text-blue-800 border-blue-200',
      border: 'border-blue-300',
      badge: 'bg-blue-100 text-blue-800 border-blue-200',
      text: 'text-blue-600',
      lightBg: 'bg-blue-50/70',
      gradient: 'from-blue-600 to-indigo-700',
    },
    keyTopics: ['Light & Lenses', 'Human Eye', 'Electricity & Ohm’s Law', 'Magnetic Effects', 'Sources of Energy'],
  },
  chemistry: {
    name: 'Chemistry',
    icon: '🧪',
    description: 'Chemical equations balancing, pH indicators, metals reactivity, carbon compounds & periodic trends.',
    chaptersCount: 5,
    colorTheme: {
      primary: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      secondary: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      border: 'border-emerald-300',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      text: 'text-emerald-600',
      lightBg: 'bg-emerald-50/70',
      gradient: 'from-emerald-600 to-teal-700',
    },
    keyTopics: ['Chemical Reactions', 'Acids, Bases & Salts', 'Metals & Metallurgy', 'Carbon & Compounds', 'Periodic Table'],
  },
  biology: {
    name: 'Biology',
    icon: '🧬',
    description: 'High-yield diagrams of heart & nephron, life processes, reflex action, reproduction & heredity laws.',
    chaptersCount: 6,
    colorTheme: {
      primary: 'bg-amber-600 hover:bg-amber-700 text-white',
      secondary: 'bg-amber-50 text-amber-900 border-amber-200',
      border: 'border-amber-300',
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      text: 'text-amber-600',
      lightBg: 'bg-amber-50/70',
      gradient: 'from-amber-600 to-orange-700',
    },
    keyTopics: ['Life Processes (Heart/Nephron)', 'Control & Brain', 'Reproduction', 'Heredity & Mendel Crosses', 'Environment & 10% Law', 'Natural Resources'],
  },
};

export const sampleUploadedResources: UploadedResource[] = [
  {
    id: 'up-1',
    subject: 'physics',
    chapterId: 'electricity',
    type: 'handwritten',
    title: 'Electricity Master Circuit Sheet & Joule Numericals',
    description: 'Handwritten color-coded notes covering series-parallel derivations, resistance stretching formulas, and 15 solved numericals.',
    author: 'Aarav Sharma (CBSE 98.4%)',
    date: 'August 28, 2026',
    fileName: 'Electricity_Topper_Notes_Color.pdf',
    fileSize: '3.2 MB',
    likes: 1240,
    views: 4520,
  },
  {
    id: 'up-2',
    subject: 'chemistry',
    chapterId: 'chemical-reactions-equations',
    type: 'reactions',
    title: 'Top 35 Balanced Chemical Equations with Color Changes',
    description: 'Complete list of all NCERT activities reactions, observation notes, and precipitate colors for Board Exams.',
    author: 'Dr. Priya Mehta (Senior Science Faculty)',
    date: 'August 29, 2026',
    fileName: 'Chemistry_Reaction_Bank_Class10.pdf',
    fileSize: '1.8 MB',
    likes: 2180,
    views: 8930,
  },
  {
    id: 'up-3',
    subject: 'biology',
    chapterId: 'life-processes',
    type: 'diagrams',
    title: 'Step-by-Step Labeled Diagrams: Heart, Nephron & Stomata',
    description: 'Neat hand-drawn sketches with exam labeling guidelines, common mistakes highlighted, and 5-mark answer template.',
    author: 'Rhea Patel (CBSE Science Topper)',
    date: 'August 26, 2026',
    fileName: 'LifeProcesses_Diagrams_ExamMaster.pdf',
    fileSize: '4.5 MB',
    likes: 3410,
    views: 12600,
  },
  {
    id: 'up-4',
    subject: 'chemistry',
    chapterId: 'carbon-and-its-compounds',
    type: 'notes',
    title: 'Carbon Compounds One-Shot Revision & Micelle Guide',
    description: 'Concise summary of functional groups, homologous series, esterification & saponification step-by-step reactions.',
    author: 'Kunal Verma (Delhi Public School)',
    date: 'August 30, 2026',
    fileName: 'Carbon_Compounds_SuperSummary.pdf',
    fileSize: '2.1 MB',
    likes: 980,
    views: 3120,
  },
  {
    id: 'up-5',
    subject: 'physics',
    chapterId: 'light-reflection-refraction',
    type: 'formulas',
    title: 'Ray Optics Sign Convention Matrix & Lens Formula Sheet',
    description: 'All 6 concave mirror ray diagrams + 6 convex lens ray diagrams with object position vs image properties summary table.',
    author: 'Ananya Roy (Kendriya Vidyalaya)',
    date: 'August 31, 2026',
    fileName: 'Light_Ray_Diagrams_Formula_Sheet.pdf',
    fileSize: '2.6 MB',
    likes: 1850,
    views: 6740,
  },
  {
    id: 'up-6',
    subject: 'biology',
    chapterId: 'heredity',
    type: 'practice',
    title: 'Mendel Crosses & Sex Determination Practice Sheet with Punnett Squares',
    description: '30 high-probability genetics word problems with full step-by-step Punnett square solutions for 2026 Boards.',
    author: 'Vikram Singh (Army Public School)',
    date: 'August 25, 2026',
    fileName: 'Heredity_Punnett_Square_Worksheet.pdf',
    fileSize: '1.5 MB',
    likes: 1420,
    views: 5100,
  },
];

export function getChapterById(id: string): Chapter | undefined {
  return allChapters.find((c) => c.id === id);
}

export function getChaptersBySubject(subject: SubjectId): Chapter[] {
  return allChapters.filter((c) => c.subject === subject);
}
