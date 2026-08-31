import React, { useState } from 'react';
import { SubjectId, Chapter, BoardType } from '../types';
import { subjectMetadata } from '../data/allChapters';
import { ArrowRight, BookOpen, Sparkles, HelpCircle, Search } from 'lucide-react';

interface HeroSubjectCardsProps {
  chapters: Chapter[];
  onSelectSubject: (subject: SubjectId) => void;
  onSelectChapter: (chapterId: string) => void;
  currentBoard: BoardType;
  onSearchFocus?: () => void;
}

export const HeroSubjectCards: React.FC<HeroSubjectCardsProps> = ({
  chapters,
  onSelectSubject,
  onSelectChapter,
  currentBoard,
  onSearchFocus,
}) => {
  const [localSearch, setLocalSearch] = useState('');
  const subjects: SubjectId[] = ['physics', 'chemistry', 'biology'];

  const subjectThemes: Record<
    SubjectId,
    {
      num: string;
      accentText: string;
      hoverBg: string;
      pillBg: string;
      pillBorder: string;
      tag1: string;
      tag2: string;
      arrowColor: string;
    }
  > = {
    physics: {
      num: '01',
      accentText: 'text-sky-700',
      hoverBg: 'hover:bg-sky-50/60',
      pillBg: 'bg-sky-100 text-sky-900',
      pillBorder: 'border-sky-200',
      tag1: 'Formulas',
      tag2: 'Ray Diagrams',
      arrowColor: 'text-sky-600',
    },
    chemistry: {
      num: '02',
      accentText: 'text-teal-700',
      hoverBg: 'hover:bg-teal-50/60',
      pillBg: 'bg-teal-100 text-teal-900',
      pillBorder: 'border-teal-200',
      tag1: 'Reactions',
      tag2: 'Equations & Tests',
      arrowColor: 'text-teal-600',
    },
    biology: {
      num: '03',
      accentText: 'text-indigo-700',
      hoverBg: 'hover:bg-indigo-50/60',
      pillBg: 'bg-indigo-100 text-indigo-900',
      pillBorder: 'border-indigo-200',
      tag1: 'Diagrams',
      tag2: 'Pathways & PYQs',
      arrowColor: 'text-indigo-600',
    },
  };

  return (
    <div>
      {/* Light Blue Hero Banner */}
      <section className="px-6 sm:px-10 py-12 bg-gradient-to-b from-sky-100/90 via-sky-50/50 to-[#F0F7FF] border-b border-sky-200/80">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-sky-800">
              Class 10 Science Portal
            </span>
            <span className="h-3.5 w-[1px] bg-sky-300" />
            <span className="text-[10px] font-bold uppercase tracking-wider bg-white/90 text-sky-900 px-2.5 py-0.5 rounded-full border border-sky-300 shadow-2xs">
              {currentBoard.toUpperCase()} 2025–26 NCERT
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-6 text-slate-900 tracking-tight">
            Find every formula, reaction, and diagram in <span className="text-sky-600">one search</span>.
          </h2>

          <div className="relative max-w-2xl">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              onFocus={onSearchFocus}
              onClick={onSearchFocus}
              placeholder="Search Light, Carbon Compounds, Life Processes, Electricity..."
              className="w-full bg-white border-2 border-sky-300 focus:border-sky-500 p-4 pl-12 text-sm sm:text-base font-semibold focus:outline-none placeholder-slate-400 rounded-2xl shadow-sm text-slate-800"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🔎</span>
            <button
              onClick={onSearchFocus}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-sky-600 hover:bg-sky-700 text-white px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-xs"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Light Blue 3-Column Subject Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="border border-sky-200 bg-white rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-sky-100">
          {subjects.map((subjectKey) => {
            const meta = subjectMetadata[subjectKey];
            const theme = subjectThemes[subjectKey];
            const subjectChapters = chapters.filter((c) => c.subject === subjectKey);

            return (
              <div
                key={subjectKey}
                id={`subject-card-${subjectKey}`}
                className={`p-6 sm:p-8 flex flex-col justify-between ${theme.hoverBg} transition-colors group relative`}
              >
                <div>
                  {/* Top Subject Marker */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className={`text-[11px] font-extrabold uppercase tracking-widest ${theme.accentText} mb-1`}>
                        {meta.name}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 flex items-center gap-2">
                        <span>{meta.icon}</span> {meta.name}
                      </h3>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200 rounded-full select-none">
                      {subjectChapters.length} Chapters
                    </span>
                  </div>

                  {/* Chapter List */}
                  <ul className="space-y-3.5 mb-6">
                    {subjectChapters.map((ch) => (
                      <li
                        key={ch.id}
                        onClick={() => onSelectChapter(ch.id)}
                        className="flex justify-between items-center group/item cursor-pointer p-2 rounded-xl border border-transparent hover:border-sky-200 hover:bg-sky-50/50 transition-colors"
                      >
                        <div className="pr-2 truncate">
                          <p className="font-bold text-sm text-slate-900 group-hover/item:text-sky-700 transition-colors truncate">
                            {ch.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[11px] text-slate-500 uppercase tracking-tight font-medium">
                              Ch {ch.chapterNumber} • {ch.notes.length} Sections
                            </span>
                            <span className="text-[10px] text-sky-700 font-bold bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200">
                              {ch.boardWeightage}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`text-sm font-bold ${theme.arrowColor} opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all shrink-0`}
                        >
                          →
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Tags & Subject Portal Button */}
                <div className="pt-4 border-t border-sky-100 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`text-[10px] border ${theme.pillBorder} ${theme.pillBg} px-2.5 py-0.5 font-bold uppercase tracking-wider rounded-lg`}>
                      {theme.tag1}
                    </span>
                    <span className={`text-[10px] border ${theme.pillBorder} ${theme.pillBg} px-2.5 py-0.5 font-bold uppercase tracking-wider rounded-lg`}>
                      {theme.tag2}
                    </span>
                    <span className="text-[10px] border border-sky-200 bg-white px-2.5 py-0.5 font-bold uppercase tracking-wider text-sky-800 rounded-lg">
                      PYQ Bank
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectSubject(subjectKey)}
                    className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all rounded-xl shadow-xs"
                  >
                    <span>Open {meta.name} Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

