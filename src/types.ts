export type SubjectId = 'physics' | 'chemistry' | 'biology';

export type ResourceType =
  | 'notes'
  | 'pdf'
  | 'handwritten'
  | 'formulas'
  | 'reactions'
  | 'diagrams'
  | 'questions'
  | 'practice'
  | 'revision';

export type BoardType = 'cbse' | 'icse' | 'state';

export interface NoteSection {
  id: string;
  title: string;
  subheading?: string;
  content: string;
  keyPoints?: string[];
  boardExamTip?: string;
  formulaOrReaction?: string;
  diagramRef?: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  formula: string;
  variables: string[];
  unit: string;
  examApplication: string;
  keyTip?: string;
}

export interface ReactionItem {
  id: string;
  name: string;
  type: string;
  equation: string;
  observations: string;
  balancingNote?: string;
  boardPYQNote?: string;
}

export interface DiagramItem {
  id: string;
  title: string;
  description: string;
  svgType: 'heart' | 'nephron' | 'brain' | 'prism' | 'circuit' | 'neuron' | 'stomata' | 'flower' | 'carbon_allotropes' | 'ray_diagram';
  keyLabels: { label: string; description: string }[];
  drawingTips: string[];
}

export interface QuestionItem {
  id: string;
  type: 'mcq' | 'assertion_reason' | 'short_2m' | 'short_3m' | 'long_5m' | 'case_based';
  marks: number;
  question: string;
  options?: string[];
  correctOptionIndex?: number;
  assertionText?: string;
  reasonText?: string;
  answer: string;
  markingSchemeSteps?: string[];
  pyqBadge?: string;
  keyConcept: string;
}

export interface Chapter {
  id: string;
  subject: SubjectId;
  chapterNumber: number;
  title: string;
  tagline: string;
  boardWeightage: string;
  subtopics: string[];
  summary: string;
  notes: NoteSection[];
  formulas?: FormulaItem[];
  reactions?: ReactionItem[];
  diagrams?: DiagramItem[];
  questions: QuestionItem[];
  revisionOneShot: {
    keyTakeaways: string[];
    quickFormulasOrRules: string[];
    commonMistakesToAvoid: string[];
    highYieldExamTriggers: string[];
  };
  handwrittenHighlights: {
    title: string;
    points: string[];
    visualBadge: string;
    topperNote: string;
  }[];
  pdfMeta: {
    title: string;
    pages: number;
    size: string;
    downloadName: string;
    sectionsCovered: string[];
  };
}

export interface UploadedResource {
  id: string;
  subject: SubjectId;
  chapterId: string;
  type: ResourceType;
  title: string;
  description: string;
  author: string;
  date: string;
  fileData?: string; // base64 or text notes
  fileName?: string;
  fileSize?: string;
  likes: number;
  views: number;
}
