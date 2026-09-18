import React, { useState, useRef, useEffect } from 'react';
import { SubjectId, Chapter, BoardType } from '../types';
import { subjectMetadata } from '../data/allChapters';
import {
  ArrowRight,
  BookOpen,
  Sigma,
  Calculator,
  Box,
  FileText,
  FlaskConical,
  Microscope,
  HelpCircle,
  Star,
  Target,
  Trophy,
  Zap,
  Sprout,
  Search,
  X,
  Copy,
  Check,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { matchChapter, copyWholeChapterToClipboard } from '../utils/chapterCopy';

interface HeroSubjectCardsProps {
  chapters: Chapter[];
  onSelectSubject: (subject: SubjectId) => void;
  onSelectChapter: (chapterId: string) => void;
  currentBoard: BoardType;
  onOpenSearch?: (initialQuery?: string) => void;
  onSearchFocus?: () => void;
  onOpenRevisionHub?: (initialTab?: 'physics' | 'chemistry' | 'biology') => void;
  onOpenDiagramsPack?: () => void;
}

export const HeroSubjectCards: React.FC<HeroSubjectCardsProps> = ({
  chapters,
  onSelectSubject,
  onSelectChapter,
  currentBoard,
  onOpenSearch,
  onSearchFocus,
  onOpenRevisionHub,
  onOpenDiagramsPack,
}) => {
  const [localSearch, setLocalSearch] = useState('');
  const [copiedChapterId, setCopiedChapterId] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [expandedSubject, setExpandedSubject] = useState<SubjectId | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const chapterSectionRef = useRef<HTMLDivElement>(null);

  // Close search dropdown when clicking outside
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

  const handleToggleChapters = (subject: SubjectId) => {
    if (expandedSubject === subject) {
      setExpandedSubject(null);
    } else {
      setExpandedSubject(subject);
      setTimeout(() => {
        chapterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background Cosmic Atmosphere matching the image */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* Dark blueprint background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-screen"
          style={{ backgroundImage: "url('/science-hero-backdrop.jpg')" }}
        />
        {/* Subtle radial cosmic glow accents */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Top Header Section (Exact replica of photo) */}
        <header className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          {/* • CLASS 10 • */}
          <div className="inline-flex items-center justify-center gap-2 mb-2 text-[#38BDF8] font-bold text-xs sm:text-sm uppercase tracking-[0.25em]">
            <span>•</span>
            <span>CLASS 10</span>
            <span>•</span>
          </div>

          {/* SCIENCE WALLAH */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase leading-none mb-2">
            SCIENCE{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] via-[#2DD4BF] to-[#4ADE80] bg-clip-text text-transparent">
              WALLAH
            </span>
          </h1>

          {/* by ARSHAD */}
          <div className="inline-flex items-center justify-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-[#0B132B]/90 border border-amber-400/40 shadow-md">
            <span className="text-xs sm:text-sm font-medium text-slate-300">by</span>
            <span className="text-xs sm:text-sm font-black tracking-widest text-amber-400 uppercase">
              ARSHAD
            </span>
          </div>

          {/* Learn • Understand • Practice • Succeed */}
          <p className="text-slate-300 text-sm sm:text-base font-normal tracking-wide flex items-center justify-center flex-wrap gap-2 sm:gap-3">
            <span>Learn</span>
            <span className="text-[#38BDF8]">•</span>
            <span>Understand</span>
            <span className="text-[#2DD4BF]">•</span>
            <span>Practice</span>
            <span className="text-[#4ADE80]">•</span>
            <span>Succeed</span>
          </p>

          {/* Sleek Integrated Search Bar */}
          <div ref={searchContainerRef} className="relative max-w-xl mx-auto mt-6">
            <div className="relative flex items-center">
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
                placeholder="Search formulas, reactions, ray diagrams, chapters..."
                className="w-full bg-[#0B132B]/90 backdrop-blur-md border border-[#273852] focus:border-[#38BDF8] p-3 pl-11 pr-24 rounded-full text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none shadow-lg shadow-black/40 transition-colors"
              />
              <Search className="w-4 h-4 text-[#38BDF8] absolute left-4 pointer-events-none" />

              {localSearch && (
                <button
                  onClick={() => {
                    setLocalSearch('');
                    setIsDropdownOpen(false);
                  }}
                  className="absolute right-20 p-1 text-slate-400 hover:text-white"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                onClick={handleTriggerSearch}
                className="absolute right-1.5 px-4 py-1.5 bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
              >
                Search
              </button>
            </div>

            {/* Instant Chapter Search Dropdown */}
            {isDropdownOpen && trimmed && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#090E17]/95 backdrop-blur-xl border border-[#38BDF8]/50 shadow-2xl rounded-2xl z-40 max-h-96 overflow-y-auto text-left">
                <div className="p-3 bg-[#0F172A] border-b border-[#1E293B] flex items-center justify-between rounded-t-2xl">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#38BDF8]">
                    {matchingChapters.length > 0
                      ? `Found ${matchingChapters.length} Chapter${matchingChapters.length > 1 ? 's' : ''}`
                      : 'No Exact Match'}
                  </span>
                  <span className="text-[10px] font-bold bg-[#1E293B] text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                    {currentBoard.toUpperCase()} 2025-26
                  </span>
                </div>

                {matchingChapters.length > 0 ? (
                  <div className="divide-y divide-[#1E293B]">
                    {matchingChapters.map((ch) => {
                      const isCopied = copiedChapterId === ch.id;
                      return (
                        <div
                          key={ch.id}
                          className="p-3.5 hover:bg-[#1E293B]/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div
                            onClick={() => {
                              onSelectChapter(ch.id);
                              setIsDropdownOpen(false);
                            }}
                            className="flex-1 cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                                {ch.subject.toUpperCase()}
                              </span>
                              <span className="text-xs font-bold text-slate-300">
                                Ch {ch.number}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-white hover:text-[#38BDF8] transition-colors mt-0.5">
                              {ch.title}
                            </h4>
                            <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                              {ch.summary}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => handleCopyChapter(e, ch)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase rounded-lg border transition-all ${
                                isCopied
                                  ? 'bg-emerald-600 text-white border-emerald-500'
                                  : 'bg-[#0B132B] text-[#38BDF8] hover:bg-[#38BDF8] hover:text-black border-[#38BDF8]/40'
                              }`}
                              title="Copy whole chapter notes to clipboard"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-[#38BDF8]" />}
                              <span>{isCopied ? 'Copied' : 'Copy'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onSelectChapter(ch.id);
                                setIsDropdownOpen(false);
                              }}
                              className="px-3 py-1.5 bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-bold uppercase rounded-lg border border-[#334155] flex items-center gap-1"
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
                    <p className="text-sm text-slate-300">No chapter matches "{localSearch}".</p>
                    <button
                      onClick={handleTriggerSearch}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#38BDF8] text-black text-xs font-bold uppercase rounded-full hover:bg-[#7dd3fc]"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Search All Formulas, Reactions & PYQs</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Hub Action Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-5">
            {onOpenRevisionHub && (
              <button
                type="button"
                id="hero-revision-hub-btn"
                onClick={() => onOpenRevisionHub()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B132B]/90 hover:bg-[#1E293B] border border-amber-400/50 hover:border-amber-400 text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm transition-all hover:scale-105"
                title="Open Quick Revision Formulas & Reactions"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Revision Hub</span>
              </button>
            )}

            {onOpenDiagramsPack && (
              <button
                type="button"
                id="hero-diagrams-pack-btn"
                onClick={onOpenDiagramsPack}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B132B]/90 hover:bg-[#1E293B] border border-emerald-400/50 hover:border-emerald-400 text-emerald-300 text-xs font-bold uppercase tracking-wider shadow-sm transition-all hover:scale-105"
                title="Open Printable Diagrams Pack"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Diagrams Pack</span>
              </button>
            )}
          </div>
        </header>

        {/* 3 Subject Cards Bento Grid (Matching photo layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {/* ================= CARD 1: PHYSICS ================= */}
          <div
            id="hero-card-physics"
            className="rounded-[28px] border-2 border-[#1E40AF]/80 bg-[#0B132B]/90 backdrop-blur-md shadow-[0_0_35px_rgba(30,64,175,0.25)] hover:border-[#38BDF8] hover:shadow-[0_0_45px_rgba(56,189,248,0.35)] transition-all duration-300 flex flex-col overflow-hidden group"
          >
            {/* Top Illustration (Glass Prism dispersing Rainbow Spectrum) */}
            <div className="h-52 sm:h-56 w-full relative overflow-hidden bg-[#070B16]">
              <img
                src="/hero-physics-prism.jpg"
                alt="Physics Prism Light Spectrum"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Circular Subject Icon (Electric Blue with Lightning Bolt) */}
            <div className="relative z-10 -mt-7 mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#1D4ED8] ring-4 ring-[#0B132B] flex items-center justify-center text-white shadow-xl">
                <Zap className="w-6 h-6 fill-white text-white" />
              </div>
            </div>

            {/* Card Content Area */}
            <div className="px-5 sm:px-6 pb-6 pt-3 flex flex-col flex-1 text-center">
              <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-white uppercase font-sans">
                PHYSICS
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed min-h-[40px]">
                Explore the laws of nature and understand how the universe works.
              </p>

              {/* 4 Feature Pills: Chapters, Formulas, Numericals, Diagrams */}
              <div className="grid grid-cols-4 gap-2 mt-5">
                {/* Chapters */}
                <button
                  type="button"
                  onClick={() => handleToggleChapters('physics')}
                  className="bg-[#0F1C36] hover:bg-[#1E3A8A] border border-blue-500/30 hover:border-blue-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="View all Class 10 Physics Chapters"
                >
                  <BookOpen className="w-5 h-5 text-[#38BDF8] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Chapters
                  </span>
                </button>

                {/* Formulas */}
                <button
                  type="button"
                  onClick={() => onOpenRevisionHub?.('physics')}
                  className="bg-[#0F1C36] hover:bg-[#1E3A8A] border border-blue-500/30 hover:border-blue-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="Open Physics Formula Sheet"
                >
                  <Sigma className="w-5 h-5 text-[#38BDF8] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Formulas
                  </span>
                </button>

                {/* Numericals */}
                <button
                  type="button"
                  onClick={() => onSelectSubject('physics')}
                  className="bg-[#0F1C36] hover:bg-[#1E3A8A] border border-blue-500/30 hover:border-blue-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="Practice Physics Numericals"
                >
                  <Calculator className="w-5 h-5 text-[#38BDF8] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Numericals
                  </span>
                </button>

                {/* Diagrams */}
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenDiagramsPack) onOpenDiagramsPack();
                    else onOpenRevisionHub?.('physics');
                  }}
                  className="bg-[#0F1C36] hover:bg-[#1E3A8A] border border-blue-500/30 hover:border-blue-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="View Optics & Ray Diagrams"
                >
                  <Box className="w-5 h-5 text-[#38BDF8] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Diagrams
                  </span>
                </button>
              </div>

              {/* Bottom Explore Physics Button */}
              <div className="mt-5 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectSubject('physics')}
                  className="w-full py-3 rounded-full font-bold text-sm bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98"
                >
                  <span>Explore Physics</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ================= CARD 2: CHEMISTRY ================= */}
          <div
            id="hero-card-chemistry"
            className="rounded-[28px] border-2 border-[#7E22CE]/80 bg-[#0B132B]/90 backdrop-blur-md shadow-[0_0_35px_rgba(126,34,206,0.25)] hover:border-[#C084FC] hover:shadow-[0_0_45px_rgba(192,132,252,0.35)] transition-all duration-300 flex flex-col overflow-hidden group"
          >
            {/* Top Illustration (Luminous Violet Flask & Molecules) */}
            <div className="h-52 sm:h-56 w-full relative overflow-hidden bg-[#110A20]">
              <img
                src="/hero-chemistry-flask.jpg"
                alt="Chemistry Laboratory Flask & Molecules"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Circular Subject Icon (Purple with Conical Flask) */}
            <div className="relative z-10 -mt-7 mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#7E22CE] ring-4 ring-[#0B132B] flex items-center justify-center text-white shadow-xl">
                <FlaskConical className="w-6 h-6 fill-white/20 text-white" />
              </div>
            </div>

            {/* Card Content Area */}
            <div className="px-5 sm:px-6 pb-6 pt-3 flex flex-col flex-1 text-center">
              <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-white uppercase font-sans">
                CHEMISTRY
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed min-h-[40px]">
                Discover matter, its properties and the reactions that change it.
              </p>

              {/* 4 Feature Pills: Chapters, Notes, Reactions, Important Questions */}
              <div className="grid grid-cols-4 gap-2 mt-5">
                {/* Chapters */}
                <button
                  type="button"
                  onClick={() => handleToggleChapters('chemistry')}
                  className="bg-[#1E113A] hover:bg-[#581C87] border border-purple-500/30 hover:border-purple-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="View all Class 10 Chemistry Chapters"
                >
                  <BookOpen className="w-5 h-5 text-[#C084FC] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Chapters
                  </span>
                </button>

                {/* Notes */}
                <button
                  type="button"
                  onClick={() => onSelectSubject('chemistry')}
                  className="bg-[#1E113A] hover:bg-[#581C87] border border-purple-500/30 hover:border-purple-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="Explore Chemistry Notes"
                >
                  <FileText className="w-5 h-5 text-[#C084FC] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Notes
                  </span>
                </button>

                {/* Reactions */}
                <button
                  type="button"
                  onClick={() => onOpenRevisionHub?.('chemistry')}
                  className="bg-[#1E113A] hover:bg-[#581C87] border border-purple-500/30 hover:border-purple-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="Open Chemical Reactions & Colors Sheet"
                >
                  <FlaskConical className="w-5 h-5 text-[#C084FC] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Reactions
                  </span>
                </button>

                {/* Important Questions */}
                <button
                  type="button"
                  onClick={() => onOpenRevisionHub?.('chemistry')}
                  className="bg-[#1E113A] hover:bg-[#581C87] border border-purple-500/30 hover:border-purple-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="High-Yield Chemistry Exam Questions"
                >
                  <HelpCircle className="w-5 h-5 text-[#C084FC] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Important Questions
                  </span>
                </button>
              </div>

              {/* Bottom Explore Chemistry Button */}
              <div className="mt-5 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectSubject('chemistry')}
                  className="w-full py-3 rounded-full font-bold text-sm bg-gradient-to-r from-[#9333EA] to-[#7E22CE] hover:from-[#7E22CE] hover:to-[#6B21A8] text-white shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98"
                >
                  <span>Explore Chemistry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ================= CARD 3: BIOLOGY ================= */}
          <div
            id="hero-card-biology"
            className="rounded-[28px] border-2 border-[#059669]/80 bg-[#0B132B]/90 backdrop-blur-md shadow-[0_0_35px_rgba(5,150,105,0.25)] hover:border-[#34D399] hover:shadow-[0_0_45px_rgba(52,211,153,0.35)] transition-all duration-300 flex flex-col overflow-hidden group"
          >
            {/* Top Illustration (Luminous Green DNA Spiral, Leaves & Cell) */}
            <div className="h-52 sm:h-56 w-full relative overflow-hidden bg-[#061B13]">
              <img
                src="/hero-biology-dna.jpg"
                alt="Biology DNA Spiral and Cellular Structure"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Circular Subject Icon (Emerald Green with Plant Sprout) */}
            <div className="relative z-10 -mt-7 mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#059669] ring-4 ring-[#0B132B] flex items-center justify-center text-white shadow-xl">
                <Sprout className="w-6 h-6 fill-white text-white" />
              </div>
            </div>

            {/* Card Content Area */}
            <div className="px-5 sm:px-6 pb-6 pt-3 flex flex-col flex-1 text-center">
              <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-white uppercase font-sans">
                BIOLOGY
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed min-h-[40px]">
                Learn about living organisms and the processes that sustain life.
              </p>

              {/* 4 Feature Pills: Chapters, Notes, Diagrams, Important Questions */}
              <div className="grid grid-cols-4 gap-2 mt-5">
                {/* Chapters */}
                <button
                  type="button"
                  onClick={() => handleToggleChapters('biology')}
                  className="bg-[#0B251D] hover:bg-[#065F46] border border-emerald-500/30 hover:border-emerald-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="View all Class 10 Biology Chapters"
                >
                  <BookOpen className="w-5 h-5 text-[#34D399] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Chapters
                  </span>
                </button>

                {/* Notes */}
                <button
                  type="button"
                  onClick={() => onSelectSubject('biology')}
                  className="bg-[#0B251D] hover:bg-[#065F46] border border-emerald-500/30 hover:border-emerald-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="Explore Biology Notes"
                >
                  <FileText className="w-5 h-5 text-[#34D399] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Notes
                  </span>
                </button>

                {/* Diagrams */}
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenDiagramsPack) onOpenDiagramsPack();
                    else onOpenRevisionHub?.('biology');
                  }}
                  className="bg-[#0B251D] hover:bg-[#065F46] border border-emerald-500/30 hover:border-emerald-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="High-Yield Biology Human Body & Plant Diagrams"
                >
                  <Microscope className="w-5 h-5 text-[#34D399] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Diagrams
                  </span>
                </button>

                {/* Important Questions */}
                <button
                  type="button"
                  onClick={() => onOpenRevisionHub?.('biology')}
                  className="bg-[#0B251D] hover:bg-[#065F46] border border-emerald-500/30 hover:border-emerald-400 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center gap-1 transition-all group/btn"
                  title="High-Yield Biology Exam Questions"
                >
                  <HelpCircle className="w-5 h-5 text-[#34D399] group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 group-hover/btn:text-white">
                    Important Questions
                  </span>
                </button>
              </div>

              {/* Bottom Explore Biology Button */}
              <div className="mt-5 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectSubject('biology')}
                  className="w-full py-3 rounded-full font-bold text-sm bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98"
                >
                  <span>Explore Biology</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM VALUE DOCK (Exact replica of photo) ================= */}
        <div className="max-w-4xl mx-auto rounded-full bg-[#0B132B]/85 backdrop-blur-md border border-[#273852] px-6 sm:px-10 py-3.5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-10">
          {/* Pillar 1: Conceptual Clarity */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 text-[#38BDF8] fill-[#38BDF8]/20" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white text-xs sm:text-sm tracking-wide">Conceptual Clarity</h3>
              <p className="text-[11px] text-slate-400">Build strong foundations</p>
            </div>
          </div>

          <div className="hidden sm:block h-7 w-[1px] bg-[#273852]" />

          {/* Pillar 2: Practice Regularly */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-fuchsia-500/10 flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-[#E879F9]" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white text-xs sm:text-sm tracking-wide">Practice Regularly</h3>
              <p className="text-[11px] text-slate-400">Sharpen your skills</p>
            </div>
          </div>

          <div className="hidden sm:block h-7 w-[1px] bg-[#273852]" />

          {/* Pillar 3: Score Higher */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4 text-[#FBBF24]" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white text-xs sm:text-sm tracking-wide">Score Higher</h3>
              <p className="text-[11px] text-slate-400">Achieve your goals</p>
            </div>
          </div>
        </div>

        {/* ================= INTERACTIVE CHAPTER DRAWER / QUICK VIEW ================= */}
        {expandedSubject && (
          <div
            ref={chapterSectionRef}
            className="max-w-5xl mx-auto mt-10 p-6 bg-[#0B132B]/95 backdrop-blur-md border-2 border-[#273852] rounded-3xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#273852]">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{subjectMetadata[expandedSubject].icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-white capitalize">
                    {subjectMetadata[expandedSubject].name} Chapters
                  </h3>
                  <p className="text-xs text-slate-400">
                    NCERT Class 10 full syllabus chapters with formulas & diagrams
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectSubject(expandedSubject)}
                  className="px-3 py-1.5 bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-bold uppercase rounded-lg border border-[#334155] flex items-center gap-1.5"
                >
                  <span>Open Full Portal</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedSubject(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                  title="Close chapters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {chapters
                .filter((c) => c.subject === expandedSubject)
                .map((ch) => {
                  const isCopied = copiedChapterId === ch.id;
                  return (
                    <div
                      key={ch.id}
                      className="p-4 rounded-2xl bg-[#090E17] hover:bg-[#111C2D] border border-[#273852] hover:border-[#38BDF8]/60 transition-all flex flex-col justify-between group/ch"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-blue-950/80 text-blue-400 border border-blue-800/60">
                            Chapter {ch.number}
                          </span>
                          <span className="text-[10px] text-slate-400">NCERT 2025-26</span>
                        </div>
                        <h4
                          onClick={() => onSelectChapter(ch.id)}
                          className="font-bold text-white text-sm hover:text-[#38BDF8] cursor-pointer transition-colors"
                        >
                          {ch.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{ch.summary}</p>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#1E293B]">
                        <button
                          type="button"
                          onClick={(e) => handleCopyChapter(e, ch)}
                          className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md border transition-all ${
                            isCopied
                              ? 'bg-emerald-600 text-white border-emerald-500'
                              : 'bg-transparent text-slate-300 hover:text-white border-slate-700 hover:border-slate-500'
                          }`}
                        >
                          {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3 text-[#38BDF8]" />}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectChapter(ch.id)}
                          className="flex items-center gap-1 text-xs font-bold text-[#38BDF8] hover:text-white px-2 py-1"
                        >
                          <span>Open Chapter</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/ch:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
