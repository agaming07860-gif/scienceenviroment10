import React, { useState, useRef, useEffect } from 'react';
import { SubjectId, Chapter, BoardType } from '../types';
import { subjectMetadata } from '../data/allChapters';
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  HelpCircle,
  ChevronRight,
  FileText,
  CheckCircle2,
  Copy,
  Check,
  Search,
  X,
} from 'lucide-react';
import { matchChapter, copyWholeChapterToClipboard } from '../utils/chapterCopy';

interface HeroSubjectCardsProps {
  chapters: Chapter[];
  onSelectSubject: (subject: SubjectId) => void;
  onSelectChapter: (chapterId: string) => void;
  currentBoard: BoardType;
  onOpenSearch?: (initialQuery?: string) => void;
  onSearchFocus?: () => void;
}

export const HeroSubjectCards: React.FC<HeroSubjectCardsProps> = ({
  chapters,
  onSelectSubject,
  onSelectChapter,
  currentBoard,
  onOpenSearch,
  onSearchFocus,
}) => {
  const [localSearch, setLocalSearch] = useState('');
  const [copiedChapterId, setCopiedChapterId] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = localSearch.trim().toLowerCase();
  const matchingChapters = trimmed
    ? chapters.filter((c) => matchChapter(c, trimmed))
    : [];

  const handleCopyChapter = async (e: React.MouseEvent, chapter: Chapter) => {
    e.stopPropagation();
    const success = await copyWholeChapterToClipboard(chapter);
    if (success) {
      setCopiedChapterId(chapter.id);
      setTimeout(() => setCopiedChapterId(null), 2500);
    }
  };

  const handleTriggerSearch = () => {
    if (onOpenSearch) {
      onOpenSearch(localSearch);
    } else if (onSearchFocus) {
      onSearchFocus();
    }
  };

  // Active selected subject tab (default to physics or user selected)
  const [activeTab, setActiveTab] = useState<SubjectId>('physics');

  const subjects: {
    id: SubjectId;
    num: string;
    tagline: string;
    accentColor: string;
    bgAccent: string;
    borderActive: string;
    tag1: string;
    tag2: string;
  }[] = [
    {
      id: 'physics',
      num: '01',
      tagline: 'Light, Electricity, Magnetism & Optics',
      accentColor: 'text-[#2563EB]',
      bgAccent: 'bg-blue-950/40/80',
      borderActive: 'border-[#2563EB]',
      tag1: 'Formulas & Ray Diagrams',
      tag2: 'Numerical Solvers',
    },
    {
      id: 'chemistry',
      num: '02',
      tagline: 'Chemical Reactions, Acids, Metals & Carbon',
      accentColor: 'text-[#059669]',
      bgAccent: 'bg-emerald-950/40/80',
      borderActive: 'border-[#059669]',
      tag1: 'Balanced Equations',
      tag2: 'Color Changes & Tests',
    },
    {
      id: 'biology',
      num: '03',
      tagline: 'Life Processes, Control, Reproduction & Heredity',
      accentColor: 'text-[#E11D48]',
      bgAccent: 'bg-rose-950/40/80',
      borderActive: 'border-[#E11D48]',
      tag1: 'High-Yield Diagrams',
      tag2: 'Pathways & PYQs',
    },
  ];

  const activeSubjectMeta = subjectMetadata[activeTab];
  const activeSubjectChapters = chapters.filter((c) => c.subject === activeTab);
  const currentSubjectObj = subjects.find((s) => s.id === activeTab)!;

  return (
    <div>
      {/* Editorial Hero Banner */}
      <section className="px-4 sm:px-8 lg:px-10 py-6 sm:py-10 bg-[#19263E] border-b border-[#273852]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest bg-[#2E2A72] text-[#38BDF8] px-2 py-0.5 border border-[#4840A8] flex items-center gap-1.5 shadow-xs">
              <img src="/kvs_andrews_ganj_logo.svg" className="w-3.5 h-3 object-contain inline" alt="" referrerPolicy="no-referrer" />
              KV Andrews Ganj
            </span>
            <span className="hidden sm:inline-block h-3.5 w-[1px] bg-[#273852]" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]">
              Class 10 Science Portal
            </span>
            <span className="hidden sm:inline-block h-3.5 w-[1px] bg-[#273852]" />
            <span className="text-[10px] font-bold uppercase tracking-widest bg-[#F4C542]/25 text-yellow-300 px-2 py-0.5 border border-[#F4C542]">
              {currentBoard.toUpperCase()} 2025–26 NCERT
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight mb-5 sm:mb-6 max-w-4xl">
            Find every <span className="text-[#38BDF8]">formula</span>, <span className="text-[#38BDF8]">reaction</span>, and <span className="text-[#38BDF8]">diagram</span> in one search.
          </h1>

          <div ref={searchContainerRef} className="relative max-w-2xl">
            <div className="relative">
              <input
                type="text"
                value={localSearch}
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  setIsDropdownOpen(true);
                }}
                onFocus={() => setIsDropdownOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (matchingChapters.length === 1) {
                      onSelectChapter(matchingChapters[0].id);
                      setIsDropdownOpen(false);
                    } else {
                      handleTriggerSearch();
                    }
                  } else if (e.key === 'Escape') {
                    setIsDropdownOpen(false);
                  }
                }}
                placeholder="Search chapter (e.g. Light, Electricity, Ch 1)..."
                className="w-full bg-[#111C2D] border-2 border-[#273852] p-3.5 sm:p-4 pl-10 sm:pl-12 pr-20 sm:pr-28 text-xs sm:text-base font-semibold focus:outline-none focus:border-[#38BDF8] placeholder-[#94A3B8] rounded-none shadow-xs text-[#F8FAFC]"
              />
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#38BDF8] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 shrink-0" />

              {localSearch && (
                <button
                  onClick={() => {
                    setLocalSearch('');
                    setIsDropdownOpen(false);
                  }}
                  className="absolute right-16 sm:right-24 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={handleTriggerSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-[#38BDF8] text-black px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[#7dd3fc] transition-colors"
              >
                Search
              </button>
            </div>

            {/* Instant Chapter Search Dropdown with Copy Whole Chapter Option */}
            {isDropdownOpen && trimmed && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#090E17] border-2 border-[#38BDF8]/60 shadow-2xl z-40 max-h-96 overflow-y-auto">
                <div className="p-3 bg-[#111C2D] border-b border-[#273852] flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#38BDF8]">
                    {matchingChapters.length > 0
                      ? `Matching Chapters (${matchingChapters.length})`
                      : 'No Exact Chapter Found'}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Click to open • Use copy button for full notes
                  </span>
                </div>

                {matchingChapters.length > 0 ? (
                  <div className="divide-y divide-[#273852]">
                    {matchingChapters.map((ch) => {
                      const meta = subjectMetadata[ch.subject];
                      const isCopied = copiedChapterId === ch.id;

                      return (
                        <div
                          key={ch.id}
                          onClick={() => {
                            onSelectChapter(ch.id);
                            setIsDropdownOpen(false);
                          }}
                          className="p-3 sm:p-3.5 hover:bg-[#19263E] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <span className="text-xl sm:text-2xl mt-0.5 shrink-0">{meta.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#111C2D] text-[#38BDF8] border border-[#273852]">
                                  Chapter {ch.chapterNumber}
                                </span>
                                <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#111C2D] text-slate-300 border border-[#273852]">
                                  {meta.name}
                                </span>
                                <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-yellow-950/40 text-yellow-300 border border-yellow-600/40">
                                  {ch.boardWeightage}
                                </span>
                              </div>
                              <h4 className="text-sm font-serif italic text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                                {ch.title}
                              </h4>
                              <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{ch.summary}</p>
                            </div>
                          </div>

                          {/* Action Cluster: Copy Whole Chapter + Open */}
                          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                            <button
                              type="button"
                              onClick={(e) => handleCopyChapter(e, ch)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border rounded-none transition-all shadow-xs ${
                                isCopied
                                  ? 'bg-emerald-600 text-white border-emerald-500'
                                  : 'bg-[#090E17] text-[#38BDF8] hover:bg-[#38BDF8] hover:text-black border-[#38BDF8]/60'
                              }`}
                              title="Copy the entire chapter with all concept notes, formulas, reactions, diagrams, and questions to clipboard"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                              <span>{isCopied ? 'Copied Whole Chapter!' : 'Copy Whole Chapter'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onSelectChapter(ch.id);
                                setIsDropdownOpen(false);
                              }}
                              className="px-2.5 py-1.5 bg-[#19263E] hover:bg-[#273852] text-slate-200 text-xs font-bold uppercase tracking-wider border border-[#273852] flex items-center gap-1"
                            >
                              <span>Open</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-sm text-slate-300">
                      No chapter directly matches "{localSearch}".
                    </p>
                    <button
                      onClick={handleTriggerSearch}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#38BDF8] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#7dd3fc]"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Search All Formulas, Reactions & PYQs for "{localSearch}"</span>
                    </button>
                  </div>
                )}

                <div className="p-2.5 bg-[#111C2D] border-t border-[#273852] flex items-center justify-between text-[11px] text-slate-400">
                  <span>Press <kbd className="font-mono text-white bg-black px-1 border border-[#273852]">Enter</kbd> to search everything</span>
                  <button
                    onClick={handleTriggerSearch}
                    className="text-[#38BDF8] hover:underline font-bold"
                  >
                    Open in Full Search Modal →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Subject Tabs & Accessible Chapters Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]">
                NCERT Class 10 Syllabus
              </span>
              <span className="text-[10px] font-bold bg-[#3B82F6] text-white px-1.5 py-0.2 uppercase tracking-widest">
                Interactive Tabs
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Select Subject to Explore Chapters
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Click on Physics, Chemistry, or Biology tab to view and access all chapter notes, formulas, and diagrams.
            </p>
          </div>

          <button
            onClick={() => onSelectSubject(activeTab)}
            className="self-start sm:self-auto text-xs font-bold uppercase tracking-wider text-[#F8FAFC] hover:underline flex items-center gap-1 bg-[#111C2D] border border-[#273852] px-3 py-1.5"
          >
            <span>Open Complete {activeSubjectMeta.name} Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Prominent Subject Tabs (Only Tab Names shown) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-6">
          {subjects.map((sub) => {
            const meta = subjectMetadata[sub.id];
            const isSelected = activeTab === sub.id;
            const subChapters = chapters.filter((c) => c.subject === sub.id);

            return (
              <button
                key={sub.id}
                id={`hero-tab-${sub.id}`}
                onClick={() => setActiveTab(sub.id)}
                className={`p-4 sm:p-5 text-left border-2 transition-all flex items-center justify-between group ${
                  isSelected
                    ? 'bg-[#1E293B] text-white border-[#3B82F6] shadow-md ring-1 ring-[#3B82F6]'
                    : 'bg-[#111C2D] hover:bg-[#19263E] text-[#F8FAFC] border-[#273852] hover:border-[#334155]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl shrink-0 select-none">
                    {meta.icon}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg sm:text-xl font-bold uppercase tracking-tight font-sans">
                        {meta.name}
                      </h4>
                      <span
                        className={`text-[9px] font-bold uppercase px-1.5 py-0.2 ${
                          isSelected ? 'bg-[#3B82F6] text-white' : 'bg-[#19263E] text-[#94A3B8]'
                        }`}
                      >
                        {subChapters.length} Ch
                      </span>
                    </div>
                    <p
                      className={`text-[11px] font-medium tracking-tight mt-0.5 line-clamp-1 ${
                        isSelected ? 'text-slate-300' : 'text-[#94A3B8]'
                      }`}
                    >
                      {sub.tag1}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-7 h-7 rounded-none border flex items-center justify-center transition-transform shrink-0 ${
                    isSelected
                      ? 'bg-[#3B82F6] text-white border-[#3B82F6] rotate-90'
                      : 'border-[#273852] text-[#94A3B8] group-hover:text-[#F8FAFC] group-hover:border-[#334155]'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Subject's Accessible Chapters Container */}
        <div className="bg-[#111C2D] border-2 border-[#273852] p-5 sm:p-8 shadow-xs animate-in fade-in duration-200">
          {/* Active Tab Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-[#273852] gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 bg-[#090E17] border border-[#273852] flex items-center justify-center text-2xl shrink-0">
                {activeSubjectMeta.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-[#F4C542]/20 text-yellow-300 px-2 py-0.5 border border-[#F4C542]">
                    Active Subject: {activeSubjectMeta.name}
                  </span>
                  <span className="text-xs font-semibold text-[#94A3B8]">
                    {activeSubjectChapters.length} Chapters Available
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC] mt-1">
                  All Chapters in Class 10 {activeSubjectMeta.name}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#94A3B8] font-medium mr-1">Quick Highlights:</span>
              <span className="text-[10px] font-bold uppercase bg-[#090E17] border border-[#273852] px-2.5 py-1 text-[#F8FAFC]">
                {currentSubjectObj.tag1}
              </span>
              <span className="text-[10px] font-bold uppercase bg-[#090E17] border border-[#273852] px-2.5 py-1 text-[#F8FAFC]">
                {currentSubjectObj.tag2}
              </span>
            </div>
          </div>

          {/* Accessible Chapters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {activeSubjectChapters.map((ch) => (
              <div
                key={ch.id}
                id={`chapter-card-${ch.id}`}
                onClick={() => onSelectChapter(ch.id)}
                className="group bg-[#090E17] hover:bg-[#19263E] border border-[#273852] hover:border-[#273852] p-5 cursor-pointer flex flex-col justify-between transition-all hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#3B82F6] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                      Chapter {ch.chapterNumber < 10 ? `0${ch.chapterNumber}` : ch.chapterNumber}
                    </span>
                    <span className="text-[10px] font-bold text-[#94A3B8] bg-[#19263E] border border-[#273852] px-2 py-0.5 uppercase tracking-tight">
                      {ch.boardWeightage}
                    </span>
                  </div>

                  {/* Chapter Title */}
                  <h5 className="text-lg sm:text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] tracking-tight leading-snug mb-2 transition-colors">
                    {ch.title}
                  </h5>

                  {/* Section breakdown count */}
                  <p className="text-xs text-[#94A3B8] line-clamp-2 leading-relaxed mb-4">
                    {ch.notes.map((n) => n.title).slice(0, 3).join(', ')}...
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-[#273852] flex items-center justify-between gap-2 mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] flex items-center gap-1">
                    <FileText className="w-3 h-3 text-[#94A3B8]" />
                    <span>{ch.notes.length} Sections</span>
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectChapter(ch.id);
                    }}
                    className="text-xs font-bold uppercase tracking-wider text-[#3B82F6] group-hover:translate-x-1 transition-transform flex items-center gap-1"
                  >
                    <span>Read Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Subject Action Banner */}
          <div className="mt-8 pt-6 border-t border-[#273852] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#090E17] p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F8FAFC]">
                Looking for all {activeSubjectMeta.name} formulas and practice tests?
              </p>
              <p className="text-xs text-[#94A3B8]">
                Access interactive diagrams, past board questions, and verified toppers revision notes.
              </p>
            </div>

            <button
              onClick={() => onSelectSubject(activeTab)}
              className="w-full sm:w-auto px-5 py-2.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors rounded-none shrink-0"
            >
              <span>Explore Full {activeSubjectMeta.name} Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
