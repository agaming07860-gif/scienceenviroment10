import React from 'react';
import { SubjectId, Chapter, BoardType } from '../types';
import { subjectMetadata } from '../data/allChapters';
import { ArrowLeft, BookOpen, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';

interface SubjectPortalProps {
  subject: SubjectId;
  chapters: Chapter[];
  onBack: () => void;
  onSelectChapter: (chapterId: string) => void;
  onOpenRevisionHub: (tab: 'physics' | 'chemistry' | 'biology') => void;
  onOpenUploadForSubject: (subject: SubjectId) => void;
  currentBoard: BoardType;
}

export const SubjectPortal: React.FC<SubjectPortalProps> = ({
  subject,
  chapters,
  onBack,
  onSelectChapter,
  onOpenRevisionHub,
  onOpenUploadForSubject,
  currentBoard,
}) => {
  const meta = subjectMetadata[subject];
  const subjectChapters = chapters.filter((c) => c.subject === subject);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 hover:bg-sky-100/70 bg-white px-3.5 py-2 border border-sky-200 rounded-xl transition-all mb-6 shadow-2xs"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-sky-600" />
        <span>Back to Class 10 Hub</span>
      </button>

      {/* Subject Header Banner */}
      <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-8 mb-8 relative shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-sky-50 border border-sky-200 rounded-2xl flex items-center justify-center text-4xl shrink-0 shadow-2xs">
              {meta.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-sky-100 text-sky-900 border border-sky-200 rounded-full">
                  {currentBoard.toUpperCase()} • Class 10 Science
                </span>
                <span className="text-xs text-sky-700 font-bold uppercase tracking-wider">{subjectChapters.length} Total Chapters</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                {meta.name} Notes & Revision
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed font-normal">
                {meta.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onOpenRevisionHub(subject)}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-all"
            >
              <Sparkles className="w-4 h-4 text-sky-200" />
              <span>
                {subject === 'physics'
                  ? 'Physics Formulas'
                  : subject === 'chemistry'
                  ? 'Chemical Equations'
                  : 'Biology Diagrams'}
              </span>
            </button>

            <button
              onClick={() => onOpenUploadForSubject(subject)}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 rounded-xl transition-all shadow-2xs"
            >
              <span>+ Upload {meta.name} Notes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="mb-8">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-4">
          All Chapters in Class 10 {meta.name}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {subjectChapters.map((ch, idx) => (
            <div
              key={ch.id}
              onClick={() => onSelectChapter(ch.id)}
              className="group bg-white border border-sky-200 hover:border-sky-400 hover:shadow-md transition-all duration-200 p-6 cursor-pointer rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-7 h-7 bg-sky-600 text-white font-mono font-bold text-xs rounded-lg flex items-center justify-center shadow-2xs">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-sky-50 text-sky-900 border border-sky-200 rounded-md">
                    Weightage: {ch.boardWeightage}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                  {ch.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed font-normal">
                  {ch.summary}
                </p>

                {/* Subtopic Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ch.subtopics.slice(0, 3).map((sub, sI) => (
                    <span key={sI} className="text-[10px] font-medium bg-sky-50/70 text-sky-900 px-2.5 py-0.5 border border-sky-100 rounded-md">
                      {sub}
                    </span>
                  ))}
                  {ch.subtopics.length > 3 && (
                    <span className="text-[10px] font-bold text-sky-600 self-center">
                      +{ch.subtopics.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Quick Feature Summary */}
              <div className="mt-6 pt-4 border-t border-sky-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-bold text-[11px] uppercase tracking-wider text-sky-900">
                    <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                    <span>{ch.notes.length} Sections</span>
                  </span>
                  <span className="flex items-center gap-1 font-bold text-[11px] uppercase tracking-wider text-sky-900">
                    <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
                    <span>{ch.questions.length} PYQs</span>
                  </span>
                </div>

                <span className="flex items-center gap-1 font-bold uppercase tracking-wider text-[11px] text-sky-700 group-hover:translate-x-1 transition-transform">
                  <span>Open Chapter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

