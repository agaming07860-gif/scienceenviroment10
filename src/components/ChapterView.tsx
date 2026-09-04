import React, { useState } from 'react';
import { Chapter, ResourceType, SubjectId, UploadedResource } from '../types';
import { subjectMetadata } from '../data/allChapters';
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Edit3,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  Upload,
  Bookmark,
  Printer,
  Download,
  Share2,
  Check,
  Copy,
  Eye,
  AlertTriangle,
  Award,
  RotateCcw,
  FolderOpen,
  FlaskConical,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { InteractiveDiagramViewer } from './InteractiveDiagramViewer';
import { downloadResource } from '../utils/downloadHelper';
import { copyWholeChapterToClipboard } from '../utils/chapterCopy';
import { BookPrintActivityCard } from './BookPrintActivityCard';
import { ActivityFullScreenModal } from './ActivityFullScreenModal';

interface ChapterViewProps {
  chapter: Chapter;
  onBack: () => void;
  onOpenUploadForChapter: (subject: SubjectId, chapterId: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  uploadedResources?: UploadedResource[];
  onOpenResource?: (resource: UploadedResource) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onBack,
  onOpenUploadForChapter,
  isBookmarked,
  onToggleBookmark,
  uploadedResources = [],
  onOpenResource,
}) => {
  const [activeTab, setActiveTab] = useState<ResourceType | 'uploads'>('notes');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedWholeChapter, setCopiedWholeChapter] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [expandedActivitiesViva, setExpandedActivitiesViva] = useState<Record<string, boolean>>({});
  const [copiedActivityId, setCopiedActivityId] = useState<string | null>(null);
  const [fullScreenActivity, setFullScreenActivity] = useState<import('../types').NCERTActivity | null>(null);

  // Full Screen Activity Navigation
  const fullScreenIndex = fullScreenActivity && chapter.activities
    ? chapter.activities.findIndex((a) => a.id === fullScreenActivity.id)
    : -1;
  const hasNextFullScreen = chapter.activities ? fullScreenIndex >= 0 && fullScreenIndex < chapter.activities.length - 1 : false;
  const hasPrevFullScreen = fullScreenIndex > 0;

  const handleNextFullScreen = () => {
    if (hasNextFullScreen && chapter.activities) {
      setFullScreenActivity(chapter.activities[fullScreenIndex + 1]);
    }
  };

  const handlePrevFullScreen = () => {
    if (hasPrevFullScreen && chapter.activities) {
      setFullScreenActivity(chapter.activities[fullScreenIndex - 1]);
    }
  };

  const meta = subjectMetadata[chapter.subject];
  const chapterUploads = uploadedResources.filter((r) => r.chapterId === chapter.id);

  // Subject-specific dynamic tab label
  const specialTabLabel =
    chapter.subject === 'physics'
      ? { icon: '🧮', label: 'Formula Sheet', type: 'formulas' as ResourceType }
      : chapter.subject === 'chemistry'
      ? { icon: '🧪', label: 'Important Reactions', type: 'reactions' as ResourceType }
      : { icon: '🧬', label: 'Diagrams', type: 'diagrams' as ResourceType };

  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers({ ...quizAnswers, [questionId]: optionIndex });
  };

  const handleDownloadPdfNotes = () => {
    let docContent = `# ${chapter.pdfMeta.title}\n`;
    docContent += `Subject: ${meta.name} | Chapter ${chapter.chapterNumber}: ${chapter.title}\n`;
    docContent += `Board Weightage: ${chapter.boardWeightage} | Class 10 NCERT Standard\n`;
    docContent += `---------------------------------------------------------\n\n`;
    docContent += `## Chapter Summary\n${chapter.summary}\n\n`;
    docContent += `## Sections Covered\n`;
    chapter.pdfMeta.sectionsCovered.forEach((s) => {
      docContent += `- ${s}\n`;
    });
    docContent += `\n## Comprehensive Concept Notes\n`;
    chapter.notes.forEach((n) => {
      docContent += `### ${n.title}\n${n.content}\n`;
      if (n.keyPoints) {
        docContent += `Key Points:\n` + n.keyPoints.map((p) => `* ${p}`).join('\n') + `\n`;
      }
      if (n.formulaOrReaction) {
        docContent += `Formula / Reaction: ${n.formulaOrReaction}\n`;
      }
      if (n.boardExamTip) {
        docContent += `Board Exam Tip: ${n.boardExamTip}\n`;
      }
      docContent += `\n`;
    });

    if (chapter.formulas) {
      docContent += `## Important Formulas\n`;
      chapter.formulas.forEach((f) => {
        docContent += `### ${f.name}\n${f.formula} (SI Unit: ${f.unit})\nApplication: ${f.examApplication}\n\n`;
      });
    }

    if (chapter.reactions) {
      docContent += `## Balanced Chemical Reactions\n`;
      chapter.reactions.forEach((r) => {
        docContent += `### ${r.name} (${r.type})\n${r.equation}\nObservations: ${r.observations}\n\n`;
      });
    }

    const blob = new Blob([docContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = chapter.pdfMeta.downloadName.replace('.pdf', '_Notes.md');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleOpenInteractiveReader = () => {
    if (onOpenResource) {
      onOpenResource({
        id: `full-ch-${chapter.id}`,
        subject: chapter.subject,
        chapterId: chapter.id,
        type: 'notes',
        title: `${chapter.title} — Full Chapter Master Notes`,
        description: chapter.summary,
        author: 'NCERT & CBSE Board Exam Panel',
        date: '2026 Academic Edition',
        fileName: chapter.pdfMeta.downloadName,
        fileSize: chapter.pdfMeta.size,
        likes: 1540,
        views: 6200,
      });
    }
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    chapter.questions.forEach((q) => {
      if (q.correctOptionIndex !== undefined && quizAnswers[q.id] === q.correctOptionIndex) {
        score += q.marks || 1;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore in iframe
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  const handleToggleReveal = (questionId: string) => {
    setRevealedAnswers({ ...revealedAnswers, [questionId]: !revealedAnswers[questionId] });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyWholeChapter = async () => {
    const success = await copyWholeChapterToClipboard(chapter);
    if (success) {
      setCopiedWholeChapter(true);
      setTimeout(() => setCopiedWholeChapter(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] hover:bg-[#19263E] bg-[#090E17] px-3.5 py-2 border border-[#273852] rounded-none transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Back to All Chapters</span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          {/* Copy Whole Chapter Button */}
          <button
            onClick={handleCopyWholeChapter}
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 sm:px-3.5 py-1.5 border rounded-none transition-all shadow-xs ${
              copiedWholeChapter
                ? 'bg-emerald-600 text-white border-emerald-500'
                : 'bg-[#090E17] text-[#38BDF8] hover:bg-[#38BDF8] hover:text-black border-[#38BDF8]/60'
            }`}
            title="Copy the entire chapter with all concept notes, formulas, reactions, diagrams, and questions to clipboard"
          >
            {copiedWholeChapter ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedWholeChapter ? 'Copied Whole Chapter!' : 'Copy Whole Chapter'}</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] bg-[#090E17] hover:bg-[#19263E] px-2.5 sm:px-3 py-1.5 border border-[#273852] rounded-none transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Copied Link' : 'Share'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] bg-[#090E17] hover:bg-[#19263E] px-2.5 sm:px-3 py-1.5 border border-[#273852] rounded-none transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 sm:px-3.5 py-1.5 border rounded-none transition-all ${
              isBookmarked
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#090E17] text-slate-200 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-white' : ''}`} />
            <span>{isBookmarked ? 'Saved' : 'Save Chapter'}</span>
          </button>
        </div>
      </div>

      {/* Chapter Editorial Header */}
      <div className="bg-[#111C2D] border-2 border-[#273852] p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 rounded-none relative shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#3B82F6] text-white px-2.5 py-0.5 rounded-none">
                {meta.icon} {meta.name}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#19263E] text-[#F8FAFC] px-2.5 py-0.5 border border-[#273852] rounded-none">
                Chapter {chapter.chapterNumber} (NCERT)
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-yellow-100 text-yellow-300 px-2.5 py-0.5 border border-yellow-600/50 rounded-none">
                Weightage: {chapter.boardWeightage}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight">
              {chapter.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 sm:mt-3 max-w-3xl leading-relaxed font-normal">
              {chapter.summary}
            </p>

            {/* Subtopics Chips */}
            <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5">
              {chapter.subtopics.map((sub, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold bg-[#19263E] text-slate-200 border border-[#273852]"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Action Box */}
          <div className="shrink-0 flex flex-col gap-2 bg-[#19263E] p-3.5 sm:p-4 border border-[#273852] rounded-none">
            <button
              onClick={() => onOpenUploadForChapter(chapter.subject, chapter.id)}
              className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#111C2D] hover:bg-blue-600 text-white rounded-none transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Notes</span>
            </button>
            <p className="text-[10px] text-center text-slate-400 font-medium">Contribute notes for this chapter</p>
          </div>
        </div>
      </div>

      {/* Sticky Resource Type Navigation Bar */}
      <div className="sticky top-14 sm:top-18 z-30 bg-[#090E17]/95 backdrop-blur-md py-2 sm:py-2.5 mb-6 sm:mb-8 border-b-2 border-[#273852]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar touch-pan-x">
          {/* Complete Notes */}
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'notes'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Complete Notes</span>
          </button>

          {/* Uploaded / Community Notes Tab */}
          <button
            onClick={() => setActiveTab('uploads')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'uploads'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : chapterUploads.length > 0
                ? 'bg-yellow-950/40 text-yellow-300 border-yellow-400 font-bold'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Uploaded Notes {chapterUploads.length > 0 && `(${chapterUploads.length})`}</span>
          </button>

          {/* PDF Notes */}
          <button
            onClick={() => setActiveTab('pdf')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'pdf'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF Notes</span>
          </button>

          {/* Handwritten Notes */}
          <button
            onClick={() => setActiveTab('handwritten')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'handwritten'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Handwritten</span>
          </button>

          {/* Special Formulas / Reactions / Diagrams */}
          <button
            onClick={() => setActiveTab(specialTabLabel.type)}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === specialTabLabel.type
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <span>{specialTabLabel.icon}</span>
            <span>{specialTabLabel.label}</span>
          </button>

          {/* NCERT Activities Tab */}
          <button
            onClick={() => setActiveTab('activities')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'activities'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : chapter.activities && chapter.activities.length > 0
                ? 'bg-[#111C2D] text-yellow-300 hover:bg-[#19263E] border-yellow-500/40'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5 text-yellow-400" />
            <span>
              NCERT Activities
              {chapter.activities && chapter.activities.length > 0
                ? ` (${chapter.activities.length})`
                : ''}
            </span>
          </button>

          {/* Important Questions */}
          <button
            onClick={() => setActiveTab('questions')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'questions'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Exam Questions</span>
          </button>

          {/* Practice Quiz */}
          <button
            onClick={() => setActiveTab('practice')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'practice'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Practice Quiz</span>
          </button>

          {/* Quick Revision */}
          <button
            onClick={() => setActiveTab('revision')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-none border ${
              activeTab === 'revision'
                ? 'bg-[#3B82F6] text-white border-[#273852]'
                : 'bg-[#111C2D] text-slate-300 hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Revision</span>
          </button>
        </div>
      </div>

      {/* ================= TAB: UPLOADED COMMUNITY NOTES ================= */}
      {activeTab === 'uploads' && (
        <div className="space-y-6">
          <div className="bg-[#19263E] border border-[#273852] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#3B82F6] text-white px-2 py-0.5">
                Chapter Repository
              </span>
              <h3 className="text-xl font-serif italic text-[#F8FAFC] mt-1.5">
                Uploaded Study Material & Handouts for {chapter.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {chapterUploads.length} community notes and study documents uploaded for this chapter.
              </p>
            </div>

            <button
              onClick={() => onOpenUploadForChapter(chapter.subject, chapter.id)}
              className="px-5 py-2.5 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shrink-0"
            >
              <Upload className="w-4 h-4" />
              <span>Upload New Note</span>
            </button>
          </div>

          {chapterUploads.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapterUploads.map((res) => (
                <div
                  key={res.id}
                  className="bg-[#111C2D] border border-[#273852] p-5 flex flex-col justify-between hover:border-[#273852] transition-all space-y-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#273852] pb-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-300 px-2 py-0.5 border border-yellow-600/50">
                        {res.type.toUpperCase()}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">{res.fileSize}</span>
                    </div>

                    <h4 className="text-base font-serif italic font-bold text-[#F8FAFC] mb-1.5">
                      {res.title}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                      {res.description}
                    </p>

                    <div className="mt-3 text-[11px] text-slate-400 font-medium">
                      By {res.author} • {res.date}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#273852] flex items-center gap-2">
                    <button
                      onClick={() => onOpenResource && onOpenResource(res)}
                      className="flex-1 py-2 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open & Read Note</span>
                    </button>
                    <button
                      onClick={() => downloadResource(res)}
                      className="px-3 py-2 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-[#F8FAFC] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                      title="Download Handout / Attached File"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#111C2D] border border-[#273852] p-8 space-y-3">
              <FolderOpen className="w-10 h-10 text-gray-400 mx-auto" />
              <h4 className="text-base font-serif italic text-[#F8FAFC]">No student notes uploaded for this chapter yet</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Be the first to share your handwritten summary, solved numericals, or diagrams for {chapter.title}!
              </p>
              <button
                onClick={() => onOpenUploadForChapter(chapter.subject, chapter.id)}
                className="mt-2 px-5 py-2.5 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload First Note</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 1: COMPLETE NOTES ================= */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {chapter.notes.map((sec, idx) => (
            <div
              key={sec.id}
              className="bg-[#111C2D] border border-[#273852] p-6 sm:p-8 space-y-4 rounded-none shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#273852] pb-3">
                <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC]">
                  {sec.title}
                </h3>
                {sec.subheading && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {sec.subheading}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line font-normal">
                {sec.content}
              </p>

              {/* Key Concept Points */}
              {sec.keyPoints && sec.keyPoints.length > 0 && (
                <div className="bg-[#19263E] p-4 border-l-4 border-[#273852] space-y-2">
                  <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F8FAFC]" />
                    Key NCERT Highlights
                  </h4>
                  <ul className="space-y-1.5">
                    {sec.keyPoints.map((point, pIdx) => (
                      <li key={pIdx} className="text-xs text-slate-200 flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-[#111C2D] mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Formula or Reaction Highlight */}
              {sec.formulaOrReaction && (
                <div className="bg-[#0B132B] text-[#38BDF8] font-mono text-xs sm:text-sm p-4 border border-[#38BDF8]/40 shadow-inner flex items-center justify-between">
                  <span className="font-bold tracking-wide">{sec.formulaOrReaction}</span>
                  <span className="text-[10px] text-slate-400 font-sans uppercase tracking-widest">Formula / Reaction</span>
                </div>
              )}

              {/* Board Exam Tip */}
              {sec.boardExamTip && (
                <div className="bg-yellow-950/40 border border-yellow-600/50 p-3.5 text-xs text-yellow-300 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-yellow-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-tight text-yellow-300">CBSE Board Exam Tip: </span>
                    <span>{sec.boardExamTip}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ================= TAB 2: PDF NOTES ================= */}
      {activeTab === 'pdf' && (
        <div className="bg-[#111C2D] border border-[#273852] p-6 sm:p-8 space-y-6 rounded-none shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#273852] pb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#3B82F6] text-white flex items-center justify-center font-serif italic text-2xl shrink-0">
                📄
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC]">{chapter.pdfMeta.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1 font-medium">
                  <span>📄 {chapter.pdfMeta.pages} Pages</span>
                  <span>💾 {chapter.pdfMeta.size}</span>
                  <span className="text-[#F8FAFC] font-bold uppercase tracking-wider">✓ Verified CBSE 2026</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleDownloadPdfNotes}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#111C2D] hover:bg-blue-600 text-white rounded-none transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Full Notes ({chapter.pdfMeta.size})</span>
            </button>
          </div>

          {/* Sections Covered in this PDF */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Sections Included in PDF</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {chapter.pdfMeta.sectionsCovered.map((sec, i) => (
                <div key={i} className="flex items-center gap-2 p-3 bg-[#19263E] border border-[#273852] text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#F8FAFC] shrink-0" />
                  <span>{sec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated High-Res PDF Reader Viewer */}
          <div className="border border-[#273852] bg-[#19263E] p-4 sm:p-6 text-center space-y-4">
            <div className="max-w-2xl mx-auto bg-[#111C2D] border-2 border-[#273852] p-8 text-left space-y-4 shadow-sm">
              <div className="border-b border-[#273852] pb-3 flex justify-between items-center text-xs text-slate-400">
                <span className="font-mono">Page 1 of {chapter.pdfMeta.pages}</span>
                <span className="font-bold text-[#F8FAFC] uppercase tracking-widest">{chapter.title}</span>
              </div>
              <h2 className="text-xl font-serif italic text-[#F8FAFC]">{chapter.title} — Comprehensive Study Notes</h2>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                {chapter.summary}
              </p>
              <div className="p-3 bg-[#19263E] text-xs font-mono text-slate-200 border border-[#273852]">
                • Chapter Overview & Key Definitions<br />
                • Step-by-step Ray Diagrams / Chemical Equations / Physiological Pathways<br />
                • 10 Years CBSE Solved Questions with Official Marking Scheme Guidelines
              </div>
              <div className="pt-4 text-center">
                <button
                  onClick={handleOpenInteractiveReader}
                  className="px-5 py-2.5 bg-[#3B82F6] text-white text-xs font-bold uppercase tracking-wider hover:bg-blue-600 transition-colors inline-flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Open Interactive Fullscreen Reader</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: HANDWRITTEN NOTES ================= */}
      {activeTab === 'handwritten' && (
        <div className="space-y-6">
          <div className="bg-yellow-950/40 border border-yellow-600/50 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-300 text-yellow-300 flex items-center justify-center text-xl font-bold">
                ✍️
              </div>
              <div>
                <h3 className="text-lg font-serif italic text-yellow-300">Topper's Handwritten Revision Cards</h3>
                <p className="text-xs text-yellow-800 font-medium">Clear, high-yield summary cards with annotations & memory tricks.</p>
              </div>
            </div>
            <button
              onClick={() => onOpenUploadForChapter(chapter.subject, chapter.id)}
              className="px-4 py-2 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              + Upload Handwritten Notes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chapter.handwrittenHighlights.map((hw, idx) => (
              <div
                key={idx}
                className="bg-[#111C2D] border border-[#273852] p-6 relative flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-[#273852] pb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-300 px-2 py-0.5 border border-yellow-600/50">
                      {hw.visualBadge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">Sheet #{idx + 1}</span>
                  </div>

                  <h4 className="text-lg font-serif italic text-[#F8FAFC] mb-3">{hw.title}</h4>

                  <ul className="space-y-2 mb-4">
                    {hw.points.map((pt, pI) => (
                      <li key={pI} className="text-xs text-slate-200 flex items-start gap-2 leading-relaxed font-medium">
                        <span className="font-bold text-[#F8FAFC]">👉</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-[#273852] text-xs bg-[#19263E] p-3 border border-[#273852] text-slate-200">
                  <p className="font-bold text-[10px] uppercase tracking-wider text-[#F8FAFC] mb-0.5">💡 Topper's Board Exam Tip:</p>
                  <p className="text-[11px] leading-relaxed">{hw.topperNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: FORMULAS / REACTIONS / DIAGRAMS ================= */}
      {activeTab === specialTabLabel.type && (
        <div className="space-y-6">
          {/* PHYSICS FORMULAS */}
          {chapter.subject === 'physics' && chapter.formulas && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapter.formulas.map((f) => (
                <div
                  key={f.id}
                  className="bg-[#111C2D] border border-[#273852] p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <h4 className="text-base font-serif italic text-[#F8FAFC] mb-2">{f.name}</h4>
                    <div className="bg-[#0B132B] text-[#38BDF8] font-mono text-sm sm:text-base font-bold p-3.5 mb-3 select-all border border-[#38BDF8]/40 shadow-inner">
                      {f.formula}
                    </div>
                    <div className="space-y-1 text-xs text-slate-400">
                      <p className="font-bold text-[#F8FAFC] uppercase tracking-wider text-[10px]">Variables:</p>
                      <ul className="list-disc list-inside space-y-0.5 pl-1 text-[11px]">
                        {f.variables.map((v, vI) => (
                          <li key={vI}>{v}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {f.keyTip && (
                    <div className="mt-4 pt-3 border-t border-[#273852] text-xs text-[#F8FAFC] bg-[#19263E] p-2.5 border border-[#273852]">
                      <span className="font-bold uppercase tracking-tight text-[10px]">Exam Tip: </span>
                      {f.keyTip}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* CHEMISTRY REACTIONS */}
          {chapter.subject === 'chemistry' && chapter.reactions && (
            <div className="space-y-4">
              {chapter.reactions.map((r) => (
                <div
                  key={r.id}
                  className="bg-[#111C2D] border border-[#273852] p-6 space-y-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-serif italic text-[#F8FAFC]">{r.name}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-300 border border-emerald-600/50 px-2 py-0.5">
                      {r.type}
                    </span>
                  </div>

                  <div className="bg-[#062419] text-[#34D399] font-mono text-sm sm:text-base font-bold p-3.5 select-all overflow-x-auto border border-[#10B981]/40 shadow-inner">
                    {r.equation}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-[#19263E] p-3 border border-[#273852]">
                      <span className="font-bold text-[#F8FAFC] uppercase tracking-wider text-[10px] block mb-1">
                        👁️ Observations:
                      </span>
                      <p className="text-slate-300 leading-relaxed text-[11px]">{r.observations}</p>
                    </div>
                    {r.boardPYQNote && (
                      <div className="bg-yellow-950/40 p-3 border border-yellow-600/50">
                        <span className="font-bold text-yellow-300 uppercase tracking-wider text-[10px] block mb-1">
                          🏆 Board Alert:
                        </span>
                        <p className="text-yellow-300 leading-relaxed text-[11px]">{r.boardPYQNote}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* BIOLOGY DIAGRAMS */}
          {chapter.subject === 'biology' && chapter.diagrams && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {chapter.diagrams.map((d) => (
                <div
                  key={d.id}
                  className="bg-[#111C2D] border border-[#273852] p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <h4 className="text-xl font-serif italic text-[#F8FAFC] mb-1">{d.title}</h4>
                    <p className="text-xs text-slate-400 mb-3">{d.description}</p>

                    <div className="my-2 p-2 bg-[#19263E] border border-[#273852] flex items-center justify-center">
                      <InteractiveDiagramViewer svgType={d.svgType} title={d.title} />
                    </div>

                    <div className="mt-4 space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#F8FAFC]">Crucial Labels:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {d.keyLabels.map((lbl, idx) => (
                          <div key={idx} className="bg-[#19263E] p-2 border border-[#273852] text-[11px]">
                            <span className="font-bold text-[#F8FAFC]">{lbl.label}: </span>
                            <span className="text-slate-400">{lbl.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {d.drawingTips && d.drawingTips.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#273852] text-xs text-[#F8FAFC] bg-yellow-950/40 p-2.5 border border-yellow-600/50">
                      <span className="font-bold uppercase tracking-tight text-[10px]">Drawing Tip: </span>
                      {d.drawingTips.join(' ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB: NCERT PRACTICAL ACTIVITIES ================= */}
      {activeTab === 'activities' && (
        <div className="space-y-6">
          <div className="bg-[#111C2D] border-2 border-[#273852] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="p-1.5 bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                  <FlaskConical className="w-4 h-4" />
                </span>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-[#F8FAFC]">
                  NCERT Practical Activities
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-[#3B82F6] text-white">
                  Chapter {chapter.chapterNumber} Sequence
                </span>
              </div>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Step-by-step procedures, apparatus setup, observed color changes/readings, balanced reactions, and high-frequency board viva voce questions.
              </p>
            </div>

            {chapter.activities && chapter.activities.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto no-print">
                <button
                  onClick={async () => {
                    let txt = `# NCERT Activities - Chapter ${chapter.chapterNumber}: ${chapter.title}\n\n`;
                    chapter.activities?.forEach((a) => {
                      txt += `--- ${a.activityNumber}: ${a.title} ---\n`;
                      txt += `Aim: ${a.objective}\n`;
                      txt += `Materials: ${a.materialsRequired.join(', ')}\n`;
                      txt += `Procedure:\n${a.procedure.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n`;
                      txt += `Observation: ${a.observation}\n`;
                      if (a.chemicalEquationOrFormula) {
                        txt += `Equation/Formula:\n${a.chemicalEquationOrFormula}\n`;
                      }
                      txt += `Inference: ${a.conclusionAndInference}\n`;
                      if (a.boardQuestionsAndViva?.length) {
                        txt += `Board Viva Questions:\n`;
                        a.boardQuestionsAndViva.forEach((v) => {
                          txt += `Q: ${v.question}\nA: ${v.answer}\n`;
                        });
                      }
                      txt += `\n`;
                    });
                    if (navigator.clipboard) {
                      await navigator.clipboard.writeText(txt);
                    }
                    setCopiedActivityId('all-ch');
                    setTimeout(() => setCopiedActivityId(null), 2500);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-xs font-bold uppercase tracking-wider text-[#F8FAFC] transition-colors"
                >
                  {copiedActivityId === 'all-ch' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">All Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#3B82F6]" />
                      <span>Copy All Activities</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3 py-2 bg-amber-500 hover:bg-amber-600 border border-amber-600 text-xs font-bold uppercase tracking-wider text-slate-950 transition-colors shadow-xs"
                  title="Print All Chapter Activities in Book Print Layout"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-950" />
                  <span className="font-black">Print Chapter Book Pages</span>
                </button>
                <a
                  href="/downloads/class_10_science_diagrams_and_figures.zip"
                  download="class_10_science_diagrams_and_figures.zip"
                  className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 border border-emerald-500 text-xs font-bold uppercase tracking-wider text-white transition-colors shadow-xs"
                  title="Download complete Class 10 Science Activity Diagrams & Figures Pack (.ZIP in PNG)"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="font-black">Figures ZIP (PNG)</span>
                </a>
              </div>
            )}
          </div>

          {!chapter.activities || chapter.activities.length === 0 ? (
            <div className="bg-[#111C2D] border-2 border-[#273852] p-8 text-center space-y-3">
              <FlaskConical className="w-10 h-10 text-slate-500 mx-auto" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#F8FAFC]">
                No Practical Activities Prescribed for this Chapter
              </h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                This chapter is conceptual & theoretical in the NCERT syllabus. Check other chapters (such as Chemical Reactions, Acids & Bases, Life Processes, Light, Electricity) for official lab activities.
              </p>
              <button
                onClick={() => setActiveTab('notes')}
                className="px-4 py-2 bg-[#3B82F6] text-white text-xs font-bold uppercase tracking-wider"
              >
                View Chapter Notes
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {chapter.activities.map((act) => (
                <BookPrintActivityCard
                  key={act.id}
                  activity={act}
                  chapterTitle={chapter.title}
                  chapterNumber={chapter.chapterNumber}
                  subject={subjectMetadata[chapter.subject]?.name}
                  onOpenFullScreen={(selectedAct) => setFullScreenActivity(selectedAct)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 5: IMPORTANT QUESTIONS ================= */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="bg-[#3B82F6] text-white p-4 sm:p-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-serif italic">NCERT & Board Exam Question Bank</h3>
              <p className="text-xs text-gray-400 font-medium">1-Mark MCQs, 2-Mark, 3-Mark & 5-Mark long answer questions with official marking scheme.</p>
            </div>
            <span className="px-3 py-1 bg-[#090E17] text-[#F8FAFC] font-bold text-xs uppercase tracking-wider">
              {chapter.questions.length} Solved
            </span>
          </div>

          <div className="space-y-4">
            {chapter.questions.map((q, idx) => {
              const isRevealed = revealedAnswers[q.id];

              return (
                <div
                  key={q.id}
                  className="bg-[#111C2D] border border-[#273852] p-6 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#273852] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 bg-[#3B82F6] text-white font-mono text-[10px] font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#19263E] text-[#F8FAFC] px-2 py-0.5 border border-[#273852]">
                        {q.type.replace('_', ' ')} • {q.marks} Mark{q.marks > 1 ? 's' : ''}
                      </span>
                    </div>

                    {q.pyqBadge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-300 border border-yellow-600/50 px-2 py-0.5">
                        ⭐ {q.pyqBadge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-[#F8FAFC] leading-relaxed whitespace-pre-line">
                    {q.question}
                  </p>

                  {/* Options for MCQ if applicable */}
                  {q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {q.options.map((opt, oI) => (
                        <div
                          key={oI}
                          className="p-2.5 text-xs bg-[#19263E] border border-[#273852] text-slate-200 font-medium"
                        >
                          <span className="font-bold mr-1.5">{String.fromCharCode(65 + oI)}.</span>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Toggle Answer Button */}
                  <div className="pt-2 border-t border-[#273852] flex items-center justify-between">
                    <button
                      onClick={() => handleToggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] hover:underline py-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isRevealed ? 'Hide Model Answer' : 'View Model Answer & Marking Scheme'}</span>
                    </button>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Concept: {q.keyConcept}</span>
                  </div>

                  {/* Revealed Solution & Step-by-Step Marking */}
                  {isRevealed && (
                    <div className="bg-[#19263E] p-4 border border-[#273852] space-y-3 animate-in fade-in duration-150">
                      <div>
                        <span className="text-[10px] font-bold text-[#F8FAFC] uppercase tracking-wider block mb-1">
                          ✓ Correct Model Answer:
                        </span>
                        <p className="text-xs font-semibold text-[#F8FAFC] leading-relaxed">{q.answer}</p>
                      </div>

                      {q.markingSchemeSteps && q.markingSchemeSteps.length > 0 && (
                        <div className="pt-2 border-t border-[#273852]">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            CBSE Official Marking Scheme Breakdown:
                          </span>
                          <ul className="space-y-1">
                            {q.markingSchemeSteps.map((step, sI) => (
                              <li key={sI} className="text-xs text-slate-200 flex items-start gap-1.5">
                                <span className="text-[#F8FAFC] font-bold">•</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= TAB 6: PRACTICE QUIZ ================= */}
      {activeTab === 'practice' && (
        <div className="bg-[#111C2D] border border-[#273852] p-6 sm:p-8 space-y-6 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#273852] pb-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC]">Interactive Chapter Test: {chapter.title}</h3>
              <p className="text-xs text-slate-400 font-medium">Test your conceptual clarity with instant scoring and explanations.</p>
            </div>
            {quizSubmitted && (
              <div className="flex items-center gap-3">
                <span className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#3B82F6] text-white">
                  Score: {quizScore} / {chapter.questions.length}
                </span>
                <button
                  onClick={handleResetQuiz}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] bg-[#19263E] hover:bg-[#273852] border border-[#273852] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake
                </button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {chapter.questions.map((q, idx) => {
              const selectedOpt = quizAnswers[q.id];
              const isCorrect = selectedOpt === q.correctOptionIndex;

              return (
                <div
                  key={q.id}
                  className="p-5 border border-[#273852] bg-[#19263E] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Question {idx + 1}</span>
                    <span className="text-xs font-semibold text-[#F8FAFC]">{q.marks} Mark</span>
                  </div>

                  <p className="text-sm font-bold text-[#F8FAFC] leading-relaxed whitespace-pre-line">
                    {q.question}
                  </p>

                  {q.options && (
                    <div className="grid grid-cols-1 gap-2 pt-2">
                      {q.options.map((opt, oI) => {
                        let optStyle = 'bg-[#111C2D] hover:bg-[#19263E] text-slate-200 border-[#273852]';
                        if (selectedOpt === oI) {
                          optStyle = 'bg-[#3B82F6] text-white border-[#273852] font-bold';
                        }
                        if (quizSubmitted) {
                          if (oI === q.correctOptionIndex) {
                            optStyle = 'bg-emerald-600 text-white border-emerald-700 font-bold';
                          } else if (selectedOpt === oI && !isCorrect) {
                            optStyle = 'bg-rose-600 text-white border-rose-700 font-bold';
                          }
                        }

                        return (
                          <button
                            key={oI}
                            onClick={() => handleSelectQuizOption(q.id, oI)}
                            disabled={quizSubmitted}
                            className={`w-full flex items-center justify-between p-3 border text-xs text-left transition-all ${optStyle}`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="w-5 h-5 bg-[#E2DAC9] text-[#F8FAFC] text-[10px] font-bold flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + oI)}
                              </span>
                              <span>{opt}</span>
                            </span>
                            {quizSubmitted && oI === q.correctOptionIndex && (
                              <Check className="w-4 h-4 text-white shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Post-submit explanation */}
                  {quizSubmitted && (
                    <div className="mt-3 p-3 bg-[#111C2D] border border-[#273852] text-xs space-y-1">
                      <p className="font-bold text-[#F8FAFC] uppercase tracking-wider text-[10px]">Explanation & Marking Scheme:</p>
                      <p className="text-slate-300">{q.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted && (
            <div className="pt-4 text-center">
              <button
                onClick={handleSubmitQuiz}
                className="px-8 py-3 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Submit Chapter Test & View Results
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 7: QUICK REVISION ================= */}
      {activeTab === 'revision' && (
        <div className="space-y-6">
          {/* Key Takeaways */}
          <div className="bg-[#111C2D] border border-[#273852] p-6 sm:p-8 space-y-4 shadow-2xs">
            <h3 className="text-xl font-serif italic text-[#F8FAFC] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-600" />
              <span>One-Shot Key Takeaways</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {chapter.revisionOneShot.keyTakeaways.map((takeaway, i) => (
                <div key={i} className="p-3.5 bg-[#19263E] border border-[#273852] text-xs font-semibold text-slate-200 flex items-start gap-2">
                  <span className="text-[#F8FAFC] font-bold">⚡</span>
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Formulas or Rules */}
          {chapter.revisionOneShot.quickFormulasOrRules.length > 0 && (
            <div className="bg-[#3B82F6] text-white p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-serif italic text-white flex items-center gap-2">
                🧮 Fast Rules & Formulae Master Box
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs text-gray-200">
                {chapter.revisionOneShot.quickFormulasOrRules.map((rule, i) => (
                  <div key={i} className="p-3 bg-neutral-900 border border-neutral-700">
                    {rule}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common Mistakes to Avoid & High Yield Triggers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-rose-950/40 border border-rose-300 p-6 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-700" />
                <span>Common Mistakes to Avoid in Boards</span>
              </h4>
              <ul className="space-y-2">
                {chapter.revisionOneShot.commonMistakesToAvoid.map((mistake, i) => (
                  <li key={i} className="text-xs text-rose-900 flex items-start gap-2">
                    <span className="font-bold text-rose-700">✗</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-950/40 border border-emerald-600/50 p-6 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700" />
                <span>High-Yield Board Question Triggers</span>
              </h4>
              <ul className="space-y-2">
                {chapter.revisionOneShot.highYieldExamTriggers.map((trig, i) => (
                  <li key={i} className="text-xs text-emerald-300 flex items-start gap-2">
                    <span className="font-bold text-emerald-700">✓</span>
                    <span>{trig}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Activity Reader Modal */}
      {fullScreenActivity && (
        <ActivityFullScreenModal
          activity={fullScreenActivity}
          onClose={() => setFullScreenActivity(null)}
          onNext={handleNextFullScreen}
          onPrev={handlePrevFullScreen}
          hasNext={hasNextFullScreen}
          hasPrev={hasPrevFullScreen}
          currentIndex={fullScreenIndex}
          totalCount={chapter.activities?.length || 0}
          chapterTitle={chapter.title}
          chapterNumber={chapter.chapterNumber}
          subject={subjectMetadata[chapter.subject]?.name}
        />
      )}
    </div>
  );
};

