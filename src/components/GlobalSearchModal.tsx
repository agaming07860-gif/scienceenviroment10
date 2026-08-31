import React, { useState, useEffect, useRef } from 'react';
import { allChapters, subjectMetadata } from '../data/allChapters';
import { Search, X, ArrowRight } from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectChapter,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Search Results
  const matchingChapters = trimmed
    ? allChapters.filter(
        (c) =>
          c.title.toLowerCase().includes(trimmed) ||
          c.summary.toLowerCase().includes(trimmed) ||
          c.subtopics.some((s) => s.toLowerCase().includes(trimmed))
      )
    : [];

  const matchingFormulas = trimmed
    ? allChapters
        .filter((c) => c.subject === 'physics')
        .flatMap((c) => (c.formulas || []).map((f) => ({ ...f, chapter: c })))
        .filter(
          (f) =>
            f.name.toLowerCase().includes(trimmed) ||
            f.formula.toLowerCase().includes(trimmed)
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
            r.observations.toLowerCase().includes(trimmed)
        )
    : [];

  const matchingQuestions = trimmed
    ? allChapters
        .flatMap((c) => c.questions.map((q) => ({ ...q, chapter: c })))
        .filter(
          (q) =>
            q.question.toLowerCase().includes(trimmed) ||
            q.answer.toLowerCase().includes(trimmed) ||
            q.keyConcept.toLowerCase().includes(trimmed)
        )
    : [];

  const totalResults =
    matchingChapters.length + matchingFormulas.length + matchingReactions.length + matchingQuestions.length;

  const popularSearches = [
    'Ohm’s law',
    'Human Heart diagram',
    'Refraction of light',
    'Saponification reaction',
    'Nephron structure',
    'Series and Parallel combination',
    'Acids Bases and Salts pH',
    'Mendel dihybrid cross',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl border border-sky-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="p-4 border-b border-sky-200 flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-sky-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Class 10 Science concept, formula, reaction..."
            className="w-full text-sm sm:text-base font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd
            onClick={onClose}
            className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-mono font-bold bg-sky-50 text-sky-900 border border-sky-200 rounded-md cursor-pointer hover:bg-sky-100"
          >
            ESC
          </kbd>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 bg-white">
          {!trimmed && (
            <div>
              <p className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2.5">
                Popular Class 10 Searches:
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-sky-50/60 hover:bg-sky-600 hover:text-white border border-sky-200 text-xs font-medium text-slate-800 rounded-xl transition-all text-left shadow-2xs"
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
              <h4 className="text-sm font-bold text-slate-900 mt-2">No matching science concepts found</h4>
              <p className="text-xs text-slate-500 mt-1">Try searching for keywords like "electricity", "heart", "respiration", or "carbon".</p>
            </div>
          )}

          {/* Chapter Matches */}
          {matchingChapters.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2">
                Chapters ({matchingChapters.length})
              </p>
              <div className="space-y-1.5">
                {matchingChapters.map((ch) => {
                  const meta = subjectMetadata[ch.subject];
                  return (
                    <button
                      key={ch.id}
                      onClick={() => {
                        onClose();
                        onSelectChapter(ch.id);
                      }}
                      className="w-full flex items-center justify-between p-3 border border-sky-100 hover:border-sky-300 hover:bg-sky-50/50 rounded-2xl transition-all text-left group shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span className="text-base">{meta.icon}</span>
                        <div className="truncate">
                          <p className="text-xs font-bold text-slate-900 group-hover:text-sky-700">
                            {ch.title}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">{ch.summary}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-sky-600 group-hover:translate-x-1 transition-transform shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Formula Matches */}
          {matchingFormulas.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2">
                Physics Formulas ({matchingFormulas.length})
              </p>
              <div className="space-y-2">
                {matchingFormulas.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => {
                      onClose();
                      onSelectChapter(f.chapter.id);
                    }}
                    className="p-3 border border-sky-200 bg-white hover:border-sky-400 rounded-2xl transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">{f.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-sky-700 font-semibold">{f.chapter.title}</span>
                    </div>
                    <code className="text-xs font-mono font-bold text-sky-200 bg-slate-900 px-2.5 py-1 rounded-lg inline-block">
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
              <p className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2">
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
                    className="p-3 border border-teal-200 bg-white hover:border-teal-400 rounded-2xl transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">{r.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-teal-700 font-semibold">{r.chapter.title}</span>
                    </div>
                    <code className="text-xs font-mono font-bold text-teal-900 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-lg block truncate">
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
              <p className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2">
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
                    className="p-3 border border-sky-200 bg-white hover:border-sky-400 rounded-2xl transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center justify-between mb-1 text-[10px] font-bold uppercase tracking-wider text-sky-800">
                      <span>{q.chapter.title}</span>
                      <span className="bg-sky-100 text-sky-900 px-2 py-0.5 rounded-full border border-sky-200 font-semibold">{q.marks} Mark</span>
                    </div>
                    <p className="text-xs font-medium text-slate-900 line-clamp-2">{q.question}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-sky-50/50 border-t border-sky-100 flex items-center justify-between text-[11px] text-slate-600">
          <span>Pro tip: Press <kbd className="font-mono bg-white px-1.5 py-0.5 border border-sky-200 rounded-sm text-sky-900 font-semibold">Ctrl+K</kbd> anytime to open quick search</span>
          <button onClick={onClose} className="font-bold uppercase tracking-wider text-sky-700 hover:text-sky-900 hover:underline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

