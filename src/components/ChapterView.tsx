import React, { useState } from 'react';
import { Chapter, ResourceType, SubjectId } from '../types';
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
  Eye,
  AlertTriangle,
  Award,
  RotateCcw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { InteractiveDiagramViewer } from './InteractiveDiagramViewer';

interface ChapterViewProps {
  chapter: Chapter;
  onBack: () => void;
  onOpenUploadForChapter: (subject: SubjectId, chapterId: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onBack,
  onOpenUploadForChapter,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [activeTab, setActiveTab] = useState<ResourceType>('notes');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const meta = subjectMetadata[chapter.subject];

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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 hover:bg-sky-100/70 bg-white px-3.5 py-2 border border-sky-200 rounded-xl transition-all w-fit shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4 text-sky-600" />
          <span>← Back to All Chapters</span>
        </button>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-white hover:bg-sky-50 px-3.5 py-2 border border-sky-200 rounded-xl transition-all shadow-2xs"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Share2 className="w-3.5 h-3.5 text-sky-600" />}
            <span>{copiedLink ? 'Copied' : 'Share'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-white hover:bg-sky-50 px-3.5 py-2 border border-sky-200 rounded-xl transition-all shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5 text-sky-600" />
            <span>Print</span>
          </button>

          <button
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-4 py-2 border rounded-xl transition-all shadow-2xs ${
              isBookmarked
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-white' : 'text-sky-600'}`} />
            <span>{isBookmarked ? 'Saved' : 'Save Chapter'}</span>
          </button>
        </div>
      </div>

      {/* Chapter Header */}
      <div className="bg-white border border-sky-200 p-6 sm:p-8 mb-8 rounded-3xl relative shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-900 px-2.5 py-0.5 rounded-full border border-sky-200">
                {meta.icon} {meta.name}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-0.5 border border-slate-200 rounded-full">
                Chapter {chapter.chapterNumber} (NCERT)
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-900 px-2.5 py-0.5 border border-teal-200 rounded-full">
                Weightage: {chapter.boardWeightage}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {chapter.title}
            </h1>
            <p className="text-sm text-slate-600 mt-3 max-w-3xl leading-relaxed font-normal">
              {chapter.summary}
            </p>

            {/* Subtopics Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {chapter.subtopics.map((sub, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 text-[11px] font-semibold bg-sky-50 text-sky-900 border border-sky-100 rounded-md"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Action Box */}
          <div className="shrink-0 flex flex-col gap-2 bg-sky-50/60 p-4 border border-sky-200 rounded-2xl">
            <button
              onClick={() => onOpenUploadForChapter(chapter.subject, chapter.id)}
              className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-sky-600 hover:bg-sky-700 text-white rounded-xl transition-all shadow-xs"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Notes</span>
            </button>
            <p className="text-[10px] text-center text-slate-500 font-medium">Contribute notes for this chapter</p>
          </div>
        </div>
      </div>

      {/* Sticky Resource Type Navigation Bar */}
      <div className="sticky top-18 z-30 bg-[#F0F7FF]/95 backdrop-blur-md py-2.5 mb-8 border-b border-sky-200">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {/* Complete Notes */}
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === 'notes'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Complete Notes</span>
          </button>

          {/* PDF Notes */}
          <button
            onClick={() => setActiveTab('pdf')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === 'pdf'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF Notes</span>
          </button>

          {/* Handwritten Notes */}
          <button
            onClick={() => setActiveTab('handwritten')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === 'handwritten'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Handwritten</span>
          </button>

          {/* Special Formulas / Reactions / Diagrams */}
          <button
            onClick={() => setActiveTab(specialTabLabel.type)}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === specialTabLabel.type
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <span>{specialTabLabel.icon}</span>
            <span>{specialTabLabel.label}</span>
          </button>

          {/* Important Questions */}
          <button
            onClick={() => setActiveTab('questions')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === 'questions'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Exam Questions</span>
          </button>

          {/* Practice Quiz */}
          <button
            onClick={() => setActiveTab('practice')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === 'practice'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Practice Quiz</span>
          </button>

          {/* Quick Revision */}
          <button
            onClick={() => setActiveTab('revision')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0 rounded-xl border ${
              activeTab === 'revision'
                ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Revision</span>
          </button>
        </div>
      </div>

      {/* ================= TAB 1: COMPLETE NOTES ================= */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {chapter.notes.map((sec, idx) => (
            <div
              key={sec.id}
              className="bg-white border border-sky-200 p-6 sm:p-8 space-y-4 rounded-3xl shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-sky-100 pb-3">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {sec.title}
                </h3>
                {sec.subheading && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    {sec.subheading}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line font-normal">
                {sec.content}
              </p>

              {/* Key Concept Points */}
              {sec.keyPoints && sec.keyPoints.length > 0 && (
                <div className="bg-sky-50/60 p-4 border-l-4 border-sky-600 rounded-r-2xl space-y-2">
                  <h4 className="text-xs font-bold text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                    Key NCERT Highlights
                  </h4>
                  <ul className="space-y-1.5">
                    {sec.keyPoints.map((point, pIdx) => (
                      <li key={pIdx} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-sky-500 rounded-full mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Formula or Reaction Highlight */}
              {sec.formulaOrReaction && (
                <div className="bg-slate-900 text-sky-300 font-mono text-xs sm:text-sm p-4 rounded-2xl flex items-center justify-between shadow-xs">
                  <span className="font-bold tracking-wide">{sec.formulaOrReaction}</span>
                  <span className="text-[10px] text-sky-400 font-sans uppercase tracking-wider">Formula / Reaction</span>
                </div>
              )}

              {/* Board Exam Tip */}
              {sec.boardExamTip && (
                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 text-xs text-sky-950 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-tight text-sky-900">CBSE Board Exam Tip: </span>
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
        <div className="bg-white border border-sky-200 p-6 sm:p-8 space-y-6 rounded-3xl shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sky-100 pb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-600 text-white rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-2xs">
                📄
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{chapter.pdfMeta.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
                  <span>📄 {chapter.pdfMeta.pages} Pages</span>
                  <span>💾 {chapter.pdfMeta.size}</span>
                  <span className="text-sky-700 font-bold uppercase tracking-wider">✓ Verified CBSE 2026</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                alert(`Downloaded "${chapter.pdfMeta.downloadName}" successfully!`);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-sky-600 hover:bg-sky-700 text-white rounded-xl transition-all shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Download Full PDF ({chapter.pdfMeta.size})</span>
            </button>
          </div>

          {/* Sections Covered in this PDF */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Sections Included in PDF</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {chapter.pdfMeta.sectionsCovered.map((sec, i) => (
                <div key={i} className="flex items-center gap-2 p-3 bg-sky-50/50 border border-sky-100 rounded-xl text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{sec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PDF Reader Viewer */}
          <div className="border border-sky-200 bg-sky-50/30 p-4 sm:p-6 text-center space-y-4 rounded-2xl">
            <div className="max-w-2xl mx-auto bg-white border border-sky-200 rounded-2xl p-8 text-left space-y-4 shadow-sm">
              <div className="border-b border-sky-100 pb-3 flex justify-between items-center text-xs text-slate-400">
                <span className="font-mono">Page 1 of {chapter.pdfMeta.pages}</span>
                <span className="font-bold text-sky-900 uppercase tracking-widest">{chapter.title}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{chapter.title} — Comprehensive Study Notes</h2>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {chapter.summary}
              </p>
              <div className="p-3 bg-sky-50/60 rounded-xl text-xs font-mono text-slate-800 border border-sky-100 leading-relaxed">
                • Chapter Overview & Key Definitions<br />
                • Step-by-step Ray Diagrams / Chemical Equations / Physiological Pathways<br />
                • 10 Years CBSE Solved Questions with Official Marking Scheme Guidelines
              </div>
              <div className="pt-4 text-center">
                <button
                  onClick={() => alert(`Opening interactive document reader for ${chapter.title}...`)}
                  className="px-5 py-2.5 bg-sky-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-sky-700 transition-colors rounded-xl shadow-xs"
                >
                  View Interactive Fullscreen Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: HANDWRITTEN NOTES ================= */}
      {activeTab === 'handwritten' && (
        <div className="space-y-6">
          <div className="bg-sky-50 border border-sky-200 rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-200 text-sky-900 rounded-2xl flex items-center justify-center text-xl font-bold shadow-2xs">
                ✍️
              </div>
              <div>
                <h3 className="text-lg font-bold text-sky-950">Topper's Handwritten Revision Cards</h3>
                <p className="text-xs text-sky-800 font-medium">Clear, high-yield summary cards with annotations & memory tricks.</p>
              </div>
            </div>
            <button
              onClick={() => onOpenUploadForChapter(chapter.subject, chapter.id)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs shrink-0"
            >
              + Upload Handwritten Notes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chapter.handwrittenHighlights.map((hw, idx) => (
              <div
                key={idx}
                className="bg-white border border-sky-200 rounded-3xl p-6 relative flex flex-col justify-between shadow-xs hover:border-sky-400 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-sky-100 pb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-900 px-2.5 py-0.5 rounded-full border border-sky-200">
                      {hw.visualBadge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">Sheet #{idx + 1}</span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 mb-3">{hw.title}</h4>

                  <ul className="space-y-2 mb-4">
                    {hw.points.map((pt, pI) => (
                      <li key={pI} className="text-xs text-slate-800 flex items-start gap-2 leading-relaxed font-medium">
                        <span className="font-bold text-sky-600">👉</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-sky-100 text-xs bg-sky-50/50 p-3 rounded-2xl border border-sky-100 text-slate-800">
                  <p className="font-bold text-[10px] uppercase tracking-wider text-sky-900 mb-0.5">💡 Topper's Board Exam Tip:</p>
                  <p className="text-[11px] leading-relaxed text-slate-700">{hw.topperNote}</p>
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
                  className="bg-white border border-sky-200 rounded-3xl p-6 flex flex-col justify-between shadow-xs hover:border-sky-400 transition-all"
                >
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-2">{f.name}</h4>
                    <div className="bg-slate-900 text-sky-300 font-mono text-sm font-bold p-3.5 mb-3 rounded-2xl select-all shadow-2xs">
                      {f.formula}
                    </div>
                    <div className="space-y-1 text-xs text-slate-600">
                      <p className="font-bold text-slate-900 uppercase tracking-wider text-[10px]">Variables:</p>
                      <ul className="list-disc list-inside space-y-0.5 pl-1 text-[11px]">
                        {f.variables.map((v, vI) => (
                          <li key={vI}>{v}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {f.keyTip && (
                    <div className="mt-4 pt-3 border-t border-sky-100 text-xs text-slate-800 bg-sky-50/50 p-2.5 rounded-xl border border-sky-100">
                      <span className="font-bold uppercase tracking-tight text-[10px] text-sky-900">Exam Tip: </span>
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
                  className="bg-white border border-teal-200 rounded-3xl p-6 space-y-3 shadow-xs hover:border-teal-400 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-slate-900">{r.name}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-900 border border-teal-200 px-2.5 py-0.5 rounded-full">
                      {r.type}
                    </span>
                  </div>

                  <div className="bg-slate-900 text-teal-300 font-mono text-sm font-bold p-3.5 rounded-2xl select-all overflow-x-auto shadow-2xs">
                    {r.equation}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-teal-50/50 p-3 rounded-2xl border border-teal-100">
                      <span className="font-bold text-teal-950 uppercase tracking-wider text-[10px] block mb-1">
                        👁️ Observations:
                      </span>
                      <p className="text-slate-700 leading-relaxed text-[11px]">{r.observations}</p>
                    </div>
                    {r.boardPYQNote && (
                      <div className="bg-sky-50 p-3 rounded-2xl border border-sky-200">
                        <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block mb-1">
                          🏆 Board Alert:
                        </span>
                        <p className="text-sky-950 leading-relaxed text-[11px]">{r.boardPYQNote}</p>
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
                  className="bg-white border border-indigo-200 rounded-3xl p-6 flex flex-col justify-between shadow-xs hover:border-indigo-400 transition-all"
                >
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">{d.title}</h4>
                    <p className="text-xs text-slate-500 mb-3">{d.description}</p>

                    <div className="my-2 p-2 bg-indigo-50/30 rounded-2xl border border-indigo-100 flex items-center justify-center">
                      <InteractiveDiagramViewer svgType={d.svgType} title={d.title} />
                    </div>

                    <div className="mt-4 space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-900">Crucial Labels:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {d.keyLabels.map((lbl, idx) => (
                          <div key={idx} className="bg-indigo-50/50 p-2 rounded-xl border border-indigo-100 text-[11px]">
                            <span className="font-bold text-slate-900">{lbl.label}: </span>
                            <span className="text-slate-600">{lbl.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {d.drawingTips && d.drawingTips.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-indigo-100 text-xs text-slate-800 bg-indigo-50 p-2.5 rounded-xl border border-indigo-200">
                      <span className="font-bold uppercase tracking-tight text-[10px] text-indigo-950">Drawing Tip: </span>
                      {d.drawingTips.join(' ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 5: IMPORTANT QUESTIONS ================= */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-sky-700 to-blue-800 text-white p-6 rounded-3xl flex items-center justify-between shadow-xs">
            <div>
              <h3 className="text-lg font-bold">NCERT & Board Exam Question Bank</h3>
              <p className="text-xs text-sky-200 font-medium mt-0.5">1-Mark MCQs, 2-Mark, 3-Mark & 5-Mark long answer questions with official marking scheme.</p>
            </div>
            <span className="px-3.5 py-1.5 bg-white text-sky-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs">
              {chapter.questions.length} Solved
            </span>
          </div>

          <div className="space-y-4">
            {chapter.questions.map((q, idx) => {
              const isRevealed = revealedAnswers[q.id];

              return (
                <div
                  key={q.id}
                  className="bg-white border border-sky-200 rounded-3xl p-6 space-y-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-sky-600 text-white font-mono text-[10px] font-bold rounded-lg flex items-center justify-center shadow-2xs">
                        {idx + 1}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-50 text-sky-900 px-2.5 py-0.5 rounded-md border border-sky-200">
                        {q.type.replace('_', ' ')} • {q.marks} Mark{q.marks > 1 ? 's' : ''}
                      </span>
                    </div>

                    {q.pyqBadge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded-full">
                        ⭐ {q.pyqBadge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-900 leading-relaxed whitespace-pre-line">
                    {q.question}
                  </p>

                  {/* Options for MCQ if applicable */}
                  {q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {q.options.map((opt, oI) => (
                        <div
                          key={oI}
                          className="p-2.5 text-xs bg-sky-50/50 border border-sky-100 rounded-xl text-slate-800 font-medium"
                        >
                          <span className="font-bold text-sky-700 mr-1.5">{String.fromCharCode(65 + oI)}.</span>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Toggle Answer Button */}
                  <div className="pt-2 border-t border-sky-100 flex items-center justify-between">
                    <button
                      onClick={() => handleToggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 hover:text-sky-900 py-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-600" />
                      <span>{isRevealed ? 'Hide Model Answer' : 'View Model Answer & Marking Scheme'}</span>
                    </button>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Concept: {q.keyConcept}</span>
                  </div>

                  {/* Revealed Solution & Step-by-Step Marking */}
                  {isRevealed && (
                    <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-200 space-y-3 animate-in fade-in duration-150">
                      <div>
                        <span className="text-[10px] font-bold text-sky-900 uppercase tracking-wider block mb-1">
                          ✓ Correct Model Answer:
                        </span>
                        <p className="text-xs font-semibold text-slate-800 leading-relaxed">{q.answer}</p>
                      </div>

                      {q.markingSchemeSteps && q.markingSchemeSteps.length > 0 && (
                        <div className="pt-2 border-t border-sky-200/60">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                            CBSE Official Marking Scheme Breakdown:
                          </span>
                          <ul className="space-y-1">
                            {q.markingSchemeSteps.map((step, sI) => (
                              <li key={sI} className="text-xs text-slate-700 flex items-start gap-1.5">
                                <span className="text-sky-600 font-bold">•</span>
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
        <div className="bg-white border border-sky-200 p-6 sm:p-8 space-y-6 rounded-3xl shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sky-100 pb-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Interactive Chapter Test: {chapter.title}</h3>
              <p className="text-xs text-slate-500 font-medium">Test your conceptual clarity with instant scoring and explanations.</p>
            </div>
            {quizSubmitted && (
              <div className="flex items-center gap-3">
                <span className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-sky-600 text-white rounded-xl shadow-xs">
                  Score: {quizScore} / {chapter.questions.length}
                </span>
                <button
                  onClick={handleResetQuiz}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors"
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
                  className="p-5 border border-sky-200 rounded-2xl bg-sky-50/30 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Question {idx + 1}</span>
                    <span className="text-xs font-semibold text-sky-900 bg-sky-100 px-2 py-0.5 rounded-md">{q.marks} Mark</span>
                  </div>

                  <p className="text-sm font-bold text-slate-900 leading-relaxed whitespace-pre-line">
                    {q.question}
                  </p>

                  {q.options && (
                    <div className="grid grid-cols-1 gap-2 pt-2">
                      {q.options.map((opt, oI) => {
                        let optStyle = 'bg-white hover:bg-sky-50 text-slate-800 border-sky-200';
                        if (selectedOpt === oI) {
                          optStyle = 'bg-sky-600 text-white border-sky-600 font-bold shadow-xs';
                        }
                        if (quizSubmitted) {
                          if (oI === q.correctOptionIndex) {
                            optStyle = 'bg-teal-600 text-white border-teal-700 font-bold';
                          } else if (selectedOpt === oI && !isCorrect) {
                            optStyle = 'bg-rose-600 text-white border-rose-700 font-bold';
                          }
                        }

                        return (
                          <button
                            key={oI}
                            onClick={() => handleSelectQuizOption(q.id, oI)}
                            disabled={quizSubmitted}
                            className={`w-full flex items-center justify-between p-3 border rounded-xl text-xs text-left transition-all ${optStyle}`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="w-5 h-5 bg-sky-100 text-sky-900 text-[10px] font-bold rounded-md flex items-center justify-center shrink-0">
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
                    <div className="mt-3 p-3 bg-white border border-sky-200 rounded-xl text-xs space-y-1">
                      <p className="font-bold text-sky-900 uppercase tracking-wider text-[10px]">Explanation & Marking Scheme:</p>
                      <p className="text-slate-700">{q.answer}</p>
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
                className="px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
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
          <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-600" />
              <span>One-Shot Key Takeaways</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {chapter.revisionOneShot.keyTakeaways.map((takeaway, i) => (
                <div key={i} className="p-3.5 bg-sky-50/50 border border-sky-100 rounded-2xl text-xs font-semibold text-slate-800 flex items-start gap-2">
                  <span className="text-sky-600 font-bold">⚡</span>
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Formulas or Rules */}
          {chapter.revisionOneShot.quickFormulasOrRules.length > 0 && (
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-md">
              <h3 className="text-xl font-bold text-sky-300 flex items-center gap-2">
                🧮 Fast Rules & Formulae Master Box
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs text-sky-100">
                {chapter.revisionOneShot.quickFormulasOrRules.map((rule, i) => (
                  <div key={i} className="p-3 bg-slate-800/90 border border-slate-700 rounded-xl">
                    {rule}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common Mistakes to Avoid & High Yield Triggers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Common Mistakes to Avoid in Boards</span>
              </h4>
              <ul className="space-y-2">
                {chapter.revisionOneShot.commonMistakesToAvoid.map((mistake, i) => (
                  <li key={i} className="text-xs text-rose-900 flex items-start gap-2">
                    <span className="font-bold text-rose-600">✗</span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-3xl p-6 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-teal-950 flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-600" />
                <span>High-Yield Board Question Triggers</span>
              </h4>
              <ul className="space-y-2">
                {chapter.revisionOneShot.highYieldExamTriggers.map((trig, i) => (
                  <li key={i} className="text-xs text-teal-900 flex items-start gap-2">
                    <span className="font-bold text-teal-600">✓</span>
                    <span>{trig}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

