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
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F8FAFC] hover:bg-[#19263E] bg-[#111C2D] px-3 py-1.5 border border-[#273852] transition-all mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Class 10 Hub</span>
      </button>

      {/* Subject Header Banner */}
      <div className="bg-[#111C2D] border-2 border-[#273852] p-6 sm:p-8 mb-8 relative shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-[#090E17] border border-[#273852] flex items-center justify-center text-4xl shrink-0">
              {meta.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-[#F4C542]/20 text-yellow-300 border border-[#F4C542]">
                  {currentBoard.toUpperCase()} • Class 10 Science
                </span>
                <span className="text-xs text-[#94A3B8] font-bold uppercase tracking-wider">{subjectChapters.length} Total Chapters</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#F8FAFC]">
                {meta.name} Notes & Revision
              </h1>
              <p className="text-xs sm:text-sm text-[#94A3B8] mt-2 max-w-2xl leading-relaxed">
                {meta.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onOpenRevisionHub(subject)}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#3B82F6] hover:bg-blue-600 text-white transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#F4C542]" />
              <span>
                {subject === 'physics'
                  ? 'Formulas'
                  : subject === 'chemistry'
                  ? 'Reactions'
                  : 'Diagrams'}
              </span>
            </button>

            <button
              onClick={() => onOpenUploadForSubject(subject)}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#111C2D] hover:bg-[#090E17] text-[#F8FAFC] border border-[#273852] transition-all"
            >
              <span>+ Upload {meta.name} Notes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC] mb-4">
          All Chapters in Class 10 {meta.name}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {subjectChapters.map((ch, idx) => (
            <div
              key={ch.id}
              onClick={() => onSelectChapter(ch.id)}
              className="group bg-[#111C2D] border-2 border-[#273852] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 p-6 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="w-7 h-7 bg-[#F8FAFC] text-white font-mono font-bold text-xs flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#F4C542]/20 text-yellow-300 border border-[#F4C542]">
                    Weightage: {ch.boardWeightage}
                  </span>
                </div>

                <h3 className="text-lg font-serif italic text-[#F8FAFC] group-hover:underline leading-snug">
                  {ch.title}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-2 line-clamp-2 leading-relaxed">
                  {ch.summary}
                </p>

                {/* Subtopic Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ch.subtopics.slice(0, 3).map((sub, sI) => (
                    <span key={sI} className="text-[10px] font-medium bg-[#090E17] text-[#F8FAFC] px-2 py-0.5 border border-[#273852]">
                      {sub}
                    </span>
                  ))}
                  {ch.subtopics.length > 3 && (
                    <span className="text-[10px] font-bold text-[#94A3B8] self-center">
                      +{ch.subtopics.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Quick Feature Summary */}
              <div className="mt-6 pt-4 border-t border-[#273852] flex items-center justify-between text-xs text-[#94A3B8]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-bold text-[11px] uppercase tracking-wider text-[#F8FAFC]">
                    <BookOpen className="w-3.5 h-3.5 text-[#F8FAFC]" />
                    <span>{ch.notes.length} Sections</span>
                  </span>
                  <span className="flex items-center gap-1 font-bold text-[11px] uppercase tracking-wider text-[#F8FAFC]">
                    <HelpCircle className="w-3.5 h-3.5 text-[#F8FAFC]" />
                    <span>{ch.questions.length} PYQs</span>
                  </span>
                </div>

                <span className="flex items-center gap-1 font-bold uppercase tracking-wider text-[11px] text-[#F8FAFC] group-hover:translate-x-1 transition-transform">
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

