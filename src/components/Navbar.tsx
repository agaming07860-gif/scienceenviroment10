import React from 'react';
import { Search, Upload, Bookmark, GraduationCap, ChevronDown, Check, Sparkles } from 'lucide-react';
import { BoardType, SubjectId } from '../types';

interface NavbarProps {
  currentBoard: BoardType;
  onSelectBoard: (board: BoardType) => void;
  onOpenSearch: () => void;
  onOpenUpload: () => void;
  onOpenRevisionHub: () => void;
  onOpenBookmarks: () => void;
  onSelectSubject: (subject: SubjectId) => void;
  onGoHome: () => void;
  bookmarkedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentBoard,
  onSelectBoard,
  onOpenSearch,
  onOpenUpload,
  onOpenRevisionHub,
  onOpenBookmarks,
  onSelectSubject,
  onGoHome,
  bookmarkedCount,
}) => {
  const [boardDropdownOpen, setBoardDropdownOpen] = React.useState(false);

  const boardNames: Record<BoardType, { name: string; tag: string }> = {
    cbse: { name: 'CBSE Board (NCERT)', tag: '2025–26 Syllabus' },
    icse: { name: 'ICSE Board', tag: 'Class 10' },
    state: { name: 'State Boards', tag: 'Class 10 Science' },
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-18 gap-3 sm:gap-6">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3.5 cursor-pointer group" onClick={onGoHome}>
            <div className="w-10 h-10 bg-sky-600 text-white flex items-center justify-center font-bold text-xl rounded-xl shrink-0 shadow-sm group-hover:bg-sky-700 transition-colors">
              🔬
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-slate-900">
                  Class 10 <span className="text-sky-600">Science</span>
                </h1>
              </div>
              <p className="text-[10px] text-sky-800 font-bold uppercase tracking-widest hidden md:block">
                NCERT Notes • Formulas • Board Prep
              </p>
            </div>
          </div>

          {/* Quick Subject Quicklinks (Light Blue Tabs) */}
          <div className="hidden lg:flex items-center gap-1 border-l border-r border-sky-100 px-3 h-10">
            <button
              onClick={() => onSelectSubject('physics')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors"
            >
              <span>⚛️</span> Physics
            </button>
            <button
              onClick={() => onSelectSubject('chemistry')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
            >
              <span>🧪</span> Chemistry
            </button>
            <button
              onClick={() => onSelectSubject('biology')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
            >
              <span>🧬</span> Biology
            </button>
          </div>

          {/* Search Trigger Bar */}
          <button
            id="global-search-btn"
            onClick={onOpenSearch}
            className="flex-1 max-w-xs md:max-w-sm flex items-center justify-between px-3.5 py-2 text-xs text-slate-500 bg-sky-50/70 hover:bg-sky-100/70 border border-sky-200 rounded-xl transition-colors"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="truncate">Search Light, Electricity, Carbon...</span>
            </span>
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white text-sky-800 border border-sky-200 rounded-md shadow-2xs">
              Ctrl+K
            </kbd>
          </button>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Board Selector Tag / Dropdown */}
            <div className="relative">
              <button
                id="board-selector-btn"
                onClick={() => setBoardDropdownOpen(!boardDropdownOpen)}
                className="bg-sky-100 hover:bg-sky-200/80 text-sky-900 text-[11px] font-bold px-2.5 sm:px-3 py-1.5 uppercase tracking-wider border border-sky-200 rounded-xl flex items-center gap-1.5 transition-colors shadow-2xs"
                title="Select Exam Board Syllabus"
              >
                <GraduationCap className="w-3.5 h-3.5 text-sky-700" />
                <span className="hidden sm:inline">{boardNames[currentBoard].name.split(' ')[0]}</span>
                <span className="sm:hidden">{currentBoard.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 text-sky-700" />
              </button>

              {boardDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setBoardDropdownOpen(false)} />
                  <div className="absolute right-0 mt-1 w-64 bg-white shadow-xl border border-sky-200 py-1 z-50 rounded-2xl overflow-hidden">
                    <div className="px-3 py-1.5 border-b border-sky-100 bg-sky-50/50">
                      <p className="text-[10px] font-bold text-sky-800 uppercase tracking-widest">Syllabus Standard</p>
                    </div>
                    {(['cbse', 'icse', 'state'] as BoardType[]).map((board) => (
                      <button
                        key={board}
                        onClick={() => {
                          onSelectBoard(board);
                          setBoardDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-left text-xs transition-colors ${
                          currentBoard === board ? 'bg-sky-600 text-white font-bold' : 'text-slate-800 hover:bg-sky-50'
                        }`}
                      >
                        <div>
                          <p className="uppercase tracking-tight">{boardNames[board].name}</p>
                          <p className={`text-[10px] font-normal ${currentBoard === board ? 'text-sky-100' : 'text-slate-500'}`}>
                            {boardNames[board].tag}
                          </p>
                        </div>
                        {currentBoard === board && <Check className="w-4 h-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Quick Revision Hub button */}
            <button
              id="quick-revision-nav-btn"
              onClick={onOpenRevisionHub}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors shadow-2xs"
              title="Quick Revision Sheets"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Revision</span>
            </button>

            {/* Bookmarks */}
            <button
              id="bookmarks-nav-btn"
              onClick={onOpenBookmarks}
              className="relative p-2 text-slate-700 hover:text-sky-700 hover:bg-sky-50 border border-transparent hover:border-sky-200 rounded-xl transition-colors"
              title="Saved Notes & Library"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarkedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-sky-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {bookmarkedCount}
                </span>
              )}
            </button>

            {/* Main Upload Notes Button */}
            <button
              id="upload-notes-nav-btn"
              onClick={onOpenUpload}
              className="bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white px-3.5 sm:px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shrink-0 shadow-sm hover:shadow"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Notes</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

