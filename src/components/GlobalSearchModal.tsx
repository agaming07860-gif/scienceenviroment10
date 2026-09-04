import React, { useState, useEffect, useRef } from 'react';
import { allChapters, subjectMetadata } from '../data/allChapters';
import { Chapter } from '../types';
import { Search, X, ArrowRight, Copy, Check, Sparkles, BookOpen } from 'lucide-react';
import { matchChapter, copyWholeChapterToClipboard } from '../utils/chapterCopy';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
  initialQuery?: string;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectChapter,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [copiedChapterId, setCopiedChapterId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery || '');
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setCopiedChapterId(null);
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Robust Search Results using matchChapter
  const matchingChapters = trimmed
    ? allChapters.filter((c) => matchChapter(c, trimmed))
    : [];

  const matchingFormulas = trimmed
    ? allChapters
        .filter((c) => c.subject === 'physics')
        .flatMap((c) => (c.formulas || []).map((f) => ({ ...f, chapter: c })))
        .filter(
          (f) =>
            f.name.toLowerCase().includes(trimmed) ||
            f.formula.toLowerCase().includes(trimmed) ||
            f.chapter.title.toLowerCase().includes(trimmed)
        )
    : [];

  const matchingReactions = trimmed
    ? allChapters
        .filter((c) => c.subject === 'chemistry')
        .flatMap((c) => (c.reactions || []).map((r) => ({ ...r, chapter: c })))
        .filter(
          (r) =>
            r.name.toLowerCase().includes(trimmed) ||
            r.equation.toLowerCase().includes(trimmed) ||
            r.observations.toLowerCase().includes(trimmed) ||
            r.chapter.title.toLowerCase().includes(trimmed)
        )
    : [];

  const matchingQuestions = trimmed
    ? allChapters
        .flatMap((c) => c.questions.map((q) => ({ ...q, chapter: c })))
        .filter(
          (q) =>
            q.question.toLowerCase().includes(trimmed) ||
            q.answer.toLowerCase().includes(trimmed) ||
            q.keyConcept.toLowerCase().includes(trimmed) ||
            q.chapter.title.toLowerCase().includes(trimmed)
        )
    : [];

  const totalResults =
    matchingChapters.length + matchingFormulas.length + matchingReactions.length + matchingQuestions.length;

  const handleCopyChapter = async (e: React.MouseEvent, chapter: Chapter) => {
    e.stopPropagation();
    const success = await copyWholeChapterToClipboard(chapter);
    if (success) {
      setCopiedChapterId(chapter.id);
      setTimeout(() => setCopiedChapterId(null), 2500);
    }
  };

  const popularSearches = [
    'Light',
    'Electricity',
    'Chemical Reactions',
    'Life Processes',
    'Carbon and its Compounds',
    'Acids Bases and Salts',
    'Metals and Non-metals',
    'Human Eye',
    'Chapter 1',
    'Chapter 10',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-150">
      <div className="bg-[#090E17] w-full max-w-2xl border-2 border-[#273852] rounded-none shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="p-4 border-b-2 border-[#273852] flex items-center gap-3 bg-[#111C2D]">
          <Search className="w-5 h-5 text-[#F8FAFC] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (matchingChapters.length > 0) {
                  onClose();
                  onSelectChapter(matchingChapters[0].id);
                } else if (matchingFormulas.length > 0) {
                  onClose();
                  onSelectChapter(matchingFormulas[0].chapter.id);
                } else if (matchingReactions.length > 0) {
                  onClose();
                  onSelectChapter(matchingReactions[0].chapter.id);
                }
              }
            }}
            placeholder="Search any chapter name (e.g. Electricity, Chemical Reactions, Chapter 1)..."
            className="w-full text-sm sm:text-base font-medium text-[#F8FAFC] focus:outline-none placeholder:text-gray-400 bg-transparent"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-gray-400 hover:text-[#F8FAFC]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd
            onClick={onClose}
            className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-mono font-bold bg-[#090E17] text-[#F8FAFC] border border-[#273852] cursor-pointer hover:bg-[#19263E]"
          >
            ESC
          </kbd>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 bg-[#090E17]">
          {!trimmed && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
                Popular Class 10 Searches:
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-[#111C2D] hover:bg-black hover:text-white border border-[#273852] hover:border-[#273852] text-xs font-medium text-slate-200 transition-colors text-left"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {trimmed && totalResults === 0 && (
            <div className="text-center py-10">
              <span className="text-3xl">🔍</span>
              <h4 className="text-sm font-semibold text-[#F8FAFC] mt-2">No matching science concepts found</h4>
              <p className="text-xs text-slate-400 mt-1">Try searching for keywords like "electricity", "heart", "respiration", or "carbon".</p>
            </div>
          )}

          {/* Chapter Matches */}
          {matchingChapters.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Matching Chapters ({matchingChapters.length})
                </p>
                <span className="text-[10px] text-slate-400">Click to open • Use copy button for full notes</span>
              </div>
              <div className="space-y-2">
                {matchingChapters.map((ch) => {
                  const meta = subjectMetadata[ch.subject];
                  const isCopied = copiedChapterId === ch.id;

                  return (
                    <div
                      key={ch.id}
                      onClick={() => {
                        onClose();
                        onSelectChapter(ch.id);
                      }}
                      className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-3.5 border border-[#273852] bg-[#111C2D] hover:border-[#38BDF8]/60 hover:bg-[#19263E] transition-all text-left cursor-pointer group"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <span className="text-xl sm:text-2xl mt-0.5 shrink-0">{meta.icon}</span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="px-2 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#090E17] text-[#38BDF8] border border-[#273852]">
                              Chapter {ch.chapterNumber}
                            </span>
                            <span className="px-2 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#090E17] text-slate-300 border border-[#273852]">
                              {meta.name}
                            </span>
                            <span className="px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-yellow-950/40 text-yellow-300 border border-yellow-600/40">
                              {ch.boardWeightage}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-serif italic text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-snug">
                            {ch.title}
                          </p>
                          <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{ch.summary}</p>
                        </div>
                      </div>

                      {/* Action Buttons: Copy Whole Chapter & Open */}
                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleCopyChapter(e, ch)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider border rounded-none transition-all ${
                            isCopied
                              ? 'bg-emerald-600 text-white border-emerald-500'
                              : 'bg-[#090E17] text-[#38BDF8] hover:bg-[#38BDF8] hover:text-black border-[#38BDF8]/50'
                          }`}
                          title="Copy the entire chapter with notes, formulas, reactions & PYQs to clipboard"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{isCopied ? 'Copied Whole Chapter!' : 'Copy Whole Chapter'}</span>
                        </button>

                        <span className="hidden sm:inline-flex items-center justify-center p-1.5 text-[#F8FAFC] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Formula Matches */}
          {matchingFormulas.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Formulas ({matchingFormulas.length})
              </p>
              <div className="space-y-2">
                {matchingFormulas.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => {
                      onClose();
                      onSelectChapter(f.chapter.id);
                    }}
                    className="p-3 border border-[#273852] bg-[#111C2D] hover:border-[#273852] transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-serif italic text-[#F8FAFC]">{f.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{f.chapter.title}</span>
                    </div>
                    <code className="text-xs font-mono font-bold text-[#38BDF8] bg-[#0B132B] border border-[#38BDF8]/40 px-2 py-0.5 inline-block">
                      {f.formula}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reaction Matches */}
          {matchingReactions.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Chemistry Equations ({matchingReactions.length})
              </p>
              <div className="space-y-2">
                {matchingReactions.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => {
                      onClose();
                      onSelectChapter(r.chapter.id);
                    }}
                    className="p-3 border border-[#273852] bg-[#111C2D] hover:border-[#273852] transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-serif italic text-[#F8FAFC]">{r.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{r.chapter.title}</span>
                    </div>
                    <code className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950/40 border border-emerald-600/50 px-2 py-0.5 block truncate">
                      {r.equation}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Question Matches */}
          {matchingQuestions.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Exam Questions ({matchingQuestions.length})
              </p>
              <div className="space-y-2">
                {matchingQuestions.slice(0, 5).map((q) => (
                  <div
                    key={q.id}
                    onClick={() => {
                      onClose();
                      onSelectChapter(q.chapter.id);
                    }}
                    className="p-3 border border-[#273852] bg-[#111C2D] hover:border-[#273852] transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <span>{q.chapter.title}</span>
                      <span className="bg-yellow-100 text-yellow-300 px-1.5 py-0.5 border border-yellow-600/50">{q.marks} Mark</span>
                    </div>
                    <p className="text-xs font-medium text-[#F8FAFC] line-clamp-2">{q.question}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#19263E] border-t border-[#273852] flex items-center justify-between text-[11px] text-slate-300">
          <span>Pro tip: Press <kbd className="font-mono bg-[#111C2D] px-1.5 py-0.5 border border-[#273852] text-[#F8FAFC]">Ctrl+K</kbd> anytime to open quick search</span>
          <button onClick={onClose} className="font-bold uppercase tracking-wider text-[#F8FAFC] hover:underline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

