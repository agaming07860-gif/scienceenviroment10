import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Bookmark,
  GraduationCap,
  ChevronDown,
  Check,
  Sparkles,
  BookOpen,
  ArrowRight,
  FlaskConical,
  Menu,
  X,
  Home,
  FileArchive,
  Search,
} from 'lucide-react';
import { BoardType, SubjectId } from '../types';
import { allChapters, subjectMetadata } from '../data/allChapters';

interface NavbarProps {
  currentBoard: BoardType;
  onSelectBoard: (board: BoardType) => void;
  onOpenSearch: () => void;
  onOpenUpload: () => void;
  onOpenRevisionHub: () => void;
  onOpenActivitiesHub: () => void;
  onOpenDiagramsPack?: () => void;
  onOpenBookmarks: () => void;
  onSelectSubject: (subject: SubjectId) => void;
  onSelectChapter?: (chapterId: string) => void;
  onGoHome: () => void;
  bookmarkedCount: number;
  activeSubject?: SubjectId | null;
  isActivitiesHubOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentBoard,
  onSelectBoard,
  onOpenSearch,
  onOpenUpload,
  onOpenRevisionHub,
  onOpenActivitiesHub,
  onOpenDiagramsPack,
  onOpenBookmarks,
  onSelectSubject,
  onSelectChapter,
  onGoHome,
  bookmarkedCount,
  activeSubject = null,
  isActivitiesHubOpen = false,
}) => {
  const [boardDropdownOpen, setBoardDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubjectTab, setActiveSubjectTab] = useState<SubjectId | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveSubjectTab(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setBoardDropdownOpen(false);
        setActiveSubjectTab(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const boardNames: Record<BoardType, { name: string; tag: string }> = {
    cbse: { name: 'CBSE Board (NCERT)', tag: '2025–26 Syllabus' },
    icse: { name: 'ICSE Board', tag: 'Class 10' },
    state: { name: 'State Boards', tag: 'Class 10 Science' },
  };

  const subjectsList: { id: SubjectId; name: string; icon: string; color: string; hoverBg: string }[] = [
    { id: 'physics', name: 'Physics', icon: '⚛️', color: 'text-[#2563EB]', hoverBg: 'hover:bg-blue-950/40' },
    { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'text-[#059669]', hoverBg: 'hover:bg-emerald-950/40' },
    { id: 'biology', name: 'Biology', icon: '🧬', color: 'text-[#E11D48]', hoverBg: 'hover:bg-rose-950/40' },
  ];

  const handleTabClick = (subjectId: SubjectId) => {
    setActiveSubjectTab((prev) => (prev === subjectId ? null : subjectId));
  };

  const handleChapterClick = (chapterId: string) => {
    setActiveSubjectTab(null);
    setMobileMenuOpen(false);
    if (onSelectChapter) {
      onSelectChapter(chapterId);
    }
  };

  const handleSubjectPortalClick = (subjectId: SubjectId) => {
    setActiveSubjectTab(null);
    setMobileMenuOpen(false);
    onSelectSubject(subjectId);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#090E17]/95 backdrop-blur-md border-b border-[#273852]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-18 gap-1.5 sm:gap-3 md:gap-4 lg:gap-6">
            {/* Logo & Brand: Kendriya Vidyalaya Andrews Ganj with Top-Left Quick Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 shrink-0 min-w-0">
              <div
                id="header-kvs-brand"
                className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 cursor-pointer group shrink-0 min-w-0"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGoHome();
                }}
                title="Kendriya Vidyalaya Andrews Ganj - Class 10 Science Portal"
              >
                {/* Kendriya Vidyalaya Logo - Transparent Background */}
                <div className="relative shrink-0 flex items-center justify-center">
                  <img
                    src="/kvs_andrews_ganj_logo.svg"
                    alt="Kendriya Vidyalaya Andrews Ganj"
                    className="w-7 h-6 sm:w-8 sm:h-7 md:w-9 md:h-8 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* At the photo right side: School Name & Subtitle */}
                <div className="flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-1.5">
                    {/* Mobile: concise name to prevent clipping */}
                    <span className="inline-block sm:hidden text-[9px] font-bold tracking-tight text-[#F8FAFC] uppercase group-hover:text-[#38BDF8] transition-colors leading-tight truncate max-w-[130px]">
                      KV ANDREWS GANJ
                    </span>
                    {/* Tablet, Laptop & Desktop: full title in small, compact typography */}
                    <span className="hidden sm:inline-block text-[10px] md:text-[10.5px] lg:text-[11px] font-bold tracking-tight text-[#E2E8F0] uppercase group-hover:text-[#38BDF8] transition-colors leading-tight truncate md:whitespace-nowrap">
                      KENDRIYA VIDYALAYA ANDREWS GANJ
                    </span>
                    <span className="hidden md:inline-block text-[8px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-1 py-0.2 rounded shadow-xs">
                      BY ARSHAD
                    </span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-1.5 text-[8.5px] sm:text-[9px] font-medium text-[#94A3B8] leading-tight mt-0.5">
                    <span className="text-[#38BDF8] font-semibold">Class 10 Science</span>
                    <span className="text-slate-600 hidden xs:inline">•</span>
                    <span className="hidden xs:inline text-slate-300">Notes &amp; NCERT Lab</span>
                    <span className="hidden xl:inline-block text-[7.5px] font-bold uppercase tracking-wider bg-[#19263E] text-slate-300 px-1 py-0.2 border border-[#273852]">
                      CBSE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop & Desktop Subject Tabs with Accessible Dropdowns */}
            <div ref={dropdownRef} className="hidden lg:flex items-center border-l border-r border-[#273852] px-1 lg:px-2 h-10 relative shrink-0">
              {subjectsList.map((sub) => {
                const isOpen = activeSubjectTab === sub.id;
                const subChapters = allChapters.filter((c) => c.subject === sub.id);

                return (
                  <div key={sub.id} className="relative">
                    <button
                      id={`nav-tab-${sub.id}`}
                      onClick={() => handleTabClick(sub.id)}
                      className={`flex items-center gap-1 lg:gap-1.5 px-2 lg:px-2.5 py-1.5 text-[11px] lg:text-xs font-bold uppercase tracking-wider transition-colors ${
                        isOpen
                          ? 'bg-[#3B82F6] text-white'
                          : `text-[#F8FAFC] hover:bg-[#19263E] hover:${sub.color}`
                      }`}
                      title={`Click to view all ${sub.name} chapters`}
                    >
                      <span>{sub.icon}</span>
                      <span className="hidden xl:inline">{sub.name}</span>
                      <span className="inline xl:hidden">{sub.name.slice(0, 4)}</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180 text-white' : 'text-[#94A3B8]'}`} />
                    </button>

                    {/* Accessible Chapter List Dropdown */}
                    {isOpen && (
                      <div className="absolute left-0 top-full mt-1 w-80 bg-[#111C2D] border-2 border-[#273852] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                        <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-[#273852] bg-[#19263E] mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#F8FAFC]">
                            {sub.icon} {sub.name} Chapters ({subChapters.length})
                          </span>
                          <span className="text-[9px] font-semibold text-[#94A3B8] uppercase">
                            Select to Open
                          </span>
                        </div>

                        <div className="max-h-80 overflow-y-auto space-y-1">
                          {subChapters.map((ch) => (
                            <button
                              key={ch.id}
                              id={`nav-ch-${ch.id}`}
                              onClick={() => handleChapterClick(ch.id)}
                              className="w-full text-left p-2 hover:bg-[#19263E] hover:border-[#273852] border border-transparent transition-all group/item flex items-start justify-between gap-2"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <span className="text-[9px] font-bold uppercase bg-[#3B82F6] text-white px-1.5 py-0.2">
                                    Ch {ch.chapterNumber}
                                  </span>
                                  <span className="text-[9px] text-[#94A3B8] font-semibold uppercase">
                                    {ch.boardWeightage}
                                  </span>
                                </div>
                                <p className="text-xs font-bold text-[#F8FAFC] group-hover/item:text-[#3B82F6] line-clamp-1">
                                  {ch.title}
                                </p>
                                <p className="text-[10px] text-[#94A3B8] truncate">
                                  {ch.notes.length} Sections • {ch.formulas?.length || ch.reactions?.length || ch.diagrams?.length || 0} Key Concepts
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover/item:text-[#3B82F6] group-hover/item:translate-x-0.5 transition-all shrink-0 mt-2" />
                            </button>
                          ))}
                        </div>

                        <div className="pt-2 mt-1 border-t border-[#273852]">
                          <button
                            onClick={() => handleSubjectPortalClick(sub.id)}
                            className="w-full py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>Open Complete {sub.name} Hub</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop, Tablet & Mobile Actions */}
            <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0">
              {/* Global Search Button (Visible on sm: and up) */}
              <button
                id="desktop-search-btn"
                onClick={onOpenSearch}
                className="hidden sm:flex items-center gap-1.5 px-2 md:px-2.5 py-1.5 bg-[#090E17] hover:bg-[#19263E] border border-[#273852] text-xs font-semibold text-[#94A3B8] hover:text-white transition-colors"
                title="Search chapters, topics, notes (Ctrl+K)"
              >
                <Search className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden xl:inline text-[9px] font-mono bg-[#19263E] px-1 py-0.2 text-slate-400 border border-[#273852]">
                  ⌘K
                </kbd>
              </button>

              {/* Direct Search Button for Mobile Phones */}
              <button
                id="mobile-header-search-btn"
                onClick={onOpenSearch}
                className="sm:hidden p-1.5 text-slate-300 bg-[#111C2D] hover:bg-[#19263E] border border-[#273852] transition-colors"
                aria-label="Search Chapters and Notes"
                title="Search (Ctrl+K)"
              >
                <Search className="w-4 h-4 text-[#3B82F6]" />
              </button>

              {/* Mobile / Tablet Menu Toggle (Visible below lg:) */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 sm:p-2 text-[#F8FAFC] bg-[#111C2D] hover:bg-[#19263E] border border-[#273852] transition-colors"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Quick Action Strip: Immediate 1-tap top access on phones (sm:hidden) */}
        <div
          id="mobile-top-action-strip"
          className="flex sm:hidden items-center justify-between px-3 py-1.5 bg-[#080E18]/90 backdrop-blur-md border-t border-[#1C283E] gap-2 select-none"
        >
          <button
            id="mobile-strip-activities-btn"
            onClick={onOpenActivitiesHub}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 border font-bold tracking-wider uppercase text-[10px] transition-colors ${
              isActivitiesHubOpen
                ? 'bg-yellow-500 text-slate-950 border-yellow-400'
                : 'bg-[#111C2D] active:bg-[#19263E] border-[#273852] text-yellow-300'
            }`}
          >
            <FlaskConical className={`w-3.5 h-3.5 shrink-0 ${isActivitiesHubOpen ? 'text-slate-950' : 'text-yellow-400'}`} />
            <span>Activities Lab</span>
          </button>

          <button
            id="mobile-strip-upload-btn"
            onClick={onOpenUpload}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 bg-[#3B82F6] active:bg-blue-600 text-white font-bold tracking-wider uppercase text-[10px] transition-colors shadow-xs"
          >
            <Upload className="w-3.5 h-3.5 shrink-0" />
            <span>Upload</span>
          </button>
        </div>

        {/* Mobile & Tablet Slide-down Drawer / Navigation Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-[#111C2D] border-b-2 border-[#273852] p-4 space-y-4 animate-in slide-in-from-top-2 duration-150 shadow-2xl select-none max-h-[80vh] overflow-y-auto"
          >
            {/* School Branding in Mobile Drawer */}
            <div className="flex items-center gap-2.5 p-2.5 bg-[#090E17] border border-[#273852]">
              <div className="shrink-0 flex items-center justify-center">
                <img
                  src="/kvs_andrews_ganj_logo.svg"
                  alt="Kendriya Vidyalaya Andrews Ganj"
                  className="w-7 h-6 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase text-[#E2E8F0] tracking-tight truncate">
                  KENDRIYA VIDYALAYA ANDREWS GANJ
                </p>
                <p className="text-[9px] text-[#38BDF8] font-medium">
                  Class 10 Science Portal
                </p>
              </div>
            </div>

            {/* Board Selector in Mobile Menu */}
            <div className="bg-[#090E17] border border-[#273852] p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-yellow-400" />
                  Target Exam Board
                </span>
                <span className="text-[11px] font-bold text-white bg-[#19263E] px-2 py-0.5 border border-[#273852] uppercase">
                  {boardNames[currentBoard].name.split(' ')[0]}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['cbse', 'icse', 'state'] as BoardType[]).map((b) => (
                  <button
                    key={b}
                    onClick={() => onSelectBoard(b)}
                    className={`py-2 px-2 text-xs font-bold uppercase tracking-wider border text-center transition-colors select-none ${
                      currentBoard === b
                        ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow-sm'
                        : 'bg-[#19263E] text-white border-[#273852] hover:bg-[#273852]'
                    }`}
                  >
                    {b.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Search in Mobile Menu */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="w-full flex items-center justify-between p-2.5 bg-[#090E17] hover:bg-[#19263E] border border-[#273852] text-slate-300 hover:text-white text-xs font-bold transition-colors select-none"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#3B82F6]" />
                <span>Search Chapters, Activities &amp; Topics</span>
              </div>
              <kbd className="text-[10px] font-mono bg-[#19263E] px-1.5 py-0.5 border border-[#273852] text-slate-400">
                Ctrl+K
              </kbd>
            </button>

            {/* Quick Action Buttons in Mobile Menu */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenActivitiesHub();
                }}
                className="flex items-center justify-center gap-2 p-3 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-white text-xs font-bold uppercase tracking-wider transition-colors select-none"
              >
                <FlaskConical className="w-4 h-4 text-yellow-400" />
                <span className="text-white">Activities Lab</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRevisionHub();
                }}
                className="flex items-center justify-center gap-2 p-3 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-white text-xs font-bold uppercase tracking-wider transition-colors select-none"
              >
                <Sparkles className="w-4 h-4 text-[#F4C542]" />
                <span className="text-white">Revision Hub</span>
              </button>
            </div>

            {/* Download Figures ZIP for Mobile */}
            {onOpenDiagramsPack && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDiagramsPack();
                }}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors select-none shadow-sm"
              >
                <FileArchive className="w-4 h-4" />
                <span>Class 10 Figures &amp; Diagrams (.ZIP)</span>
              </button>
            )}

            {/* Upload Notes Button for Mobile */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenUpload();
              }}
              className="w-full py-2.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors select-none"
            >
              <Upload className="w-4 h-4" />
              <span className="text-white">Upload & Share Study Material</span>
            </button>

            {/* Saved Bookmarks Button for Mobile Drawer */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookmarks();
              }}
              className="w-full py-2 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors select-none"
            >
              <Bookmark className="w-4 h-4 text-[#3B82F6]" />
              <span>Saved Bookmarks {bookmarkedCount > 0 ? `(${bookmarkedCount})` : ''}</span>
            </button>


            {/* Subject Shortcuts in Mobile Menu */}
            <div className="pt-2 border-t border-[#273852]">
              <span className="text-[11px] font-bold text-white uppercase tracking-widest block mb-2">
                Browse By Subject
              </span>
              <div className="grid grid-cols-3 gap-2">
                {subjectsList.map((sub) => {
                  const count = allChapters.filter((c) => c.subject === sub.id).length;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => handleSubjectPortalClick(sub.id)}
                      className="p-2.5 bg-[#090E17] hover:bg-[#19263E] border border-[#273852] text-left transition-colors select-none"
                    >
                      <div className="text-xl mb-1">{sub.icon}</div>
                      <div className="text-xs font-bold text-white">{sub.name}</div>
                      <div className="text-[10px] text-slate-300">{count} Chs</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Sleek Mobile Bottom Navigation Bar (Phone & Tablet) */}
      <nav
        id="mobile-bottom-nav"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090E17]/95 backdrop-blur-lg border-t-2 border-[#273852] py-1 px-2 no-print safe-area-bottom"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 items-center max-w-md mx-auto">
          {/* Home */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onGoHome();
            }}
            className={`flex flex-col items-center justify-center py-1.5 px-1 transition-colors ${
              !activeSubject && !isActivitiesHubOpen
                ? 'text-[#3B82F6] font-bold'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <Home className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] uppercase tracking-tight">Home</span>
          </button>

          {/* Physics */}
          <button
            onClick={() => handleSubjectPortalClick('physics')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 transition-colors ${
              activeSubject === 'physics'
                ? 'text-[#3B82F6] font-bold'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <span className="text-xs leading-none mb-0.5">⚛️</span>
            <span className="text-[10px] uppercase tracking-tight">Physics</span>
          </button>

          {/* Chemistry */}
          <button
            onClick={() => handleSubjectPortalClick('chemistry')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 transition-colors ${
              activeSubject === 'chemistry'
                ? 'text-[#10B981] font-bold'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <span className="text-xs leading-none mb-0.5">🧪</span>
            <span className="text-[10px] uppercase tracking-tight">Chem</span>
          </button>

          {/* Biology */}
          <button
            onClick={() => handleSubjectPortalClick('biology')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 transition-colors ${
              activeSubject === 'biology'
                ? 'text-[#F43F5E] font-bold'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <span className="text-xs leading-none mb-0.5">🧬</span>
            <span className="text-[10px] uppercase tracking-tight">Bio</span>
          </button>

          {/* NCERT Activities */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenActivitiesHub();
            }}
            className={`flex flex-col items-center justify-center py-1.5 px-1 transition-colors ${
              isActivitiesHubOpen
                ? 'text-yellow-300 font-bold'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <FlaskConical className="w-4 h-4 mb-0.5 text-yellow-400" />
            <span className="text-[10px] uppercase tracking-tight">Activities</span>
          </button>
        </div>
      </nav>
    </>
  );
};

