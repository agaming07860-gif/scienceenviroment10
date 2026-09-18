import React, { useState } from 'react';
import { allChapters } from '../data/allChapters';
import { Sparkles, X, Copy, Check, Search, ExternalLink, Printer } from 'lucide-react';
import { InteractiveDiagramViewer } from './InteractiveDiagramViewer';

interface QuickRevisionHubProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
  initialTab?: 'physics' | 'chemistry' | 'biology';
}

export const QuickRevisionHub: React.FC<QuickRevisionHubProps> = ({
  isOpen,
  onClose,
  onSelectChapter,
  initialTab = 'physics',
}) => {
  const [activeTab, setActiveTab] = useState<'physics' | 'chemistry' | 'biology'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  // Gather all formulas across physics chapters
  const allFormulas = allChapters
    .filter((c) => c.subject === 'physics')
    .flatMap((c) => (c.formulas || []).map((f) => ({ ...f, chapterTitle: c.title, chapterId: c.id })));

  // Gather all reactions across chemistry chapters
  const allReactions = allChapters
    .filter((c) => c.subject === 'chemistry')
    .flatMap((c) => (c.reactions || []).map((r) => ({ ...r, chapterTitle: c.title, chapterId: c.id })));

  // Gather all diagrams across biology (and physics) chapters
  const allDiagrams = allChapters
    .filter((c) => c.diagrams && c.diagrams.length > 0)
    .flatMap((c) => (c.diagrams || []).map((d) => ({ ...d, chapterTitle: c.title, chapterId: c.id, subject: c.subject })));

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Filter based on search query
  const filteredFormulas = allFormulas.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.formula.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredReactions = allReactions.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.equation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDiagrams = allDiagrams.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-150">
      <div className="bg-[#090E17] w-full max-w-5xl border-2 border-[#273852] rounded-none shadow-2xl flex flex-col max-h-[96vh] sm:max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="p-3.5 sm:p-5 border-b-2 border-[#273852] flex items-center justify-between bg-[#111C2D] gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#3B82F6] text-white flex items-center justify-center text-lg sm:text-xl font-bold shrink-0">
              ⚡
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <h2 className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-[#F8FAFC] truncate">
                  Quick Revision Hub
                </h2>
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest bg-[#F4C542]/20 text-yellow-300 border border-[#F4C542] px-1.5 sm:px-2 py-0.5 shrink-0">
                  Board Master Sheet
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#94A3B8] font-medium mt-0.5 truncate">
                Formulas, chemical reactions, and high-yield diagrams for instant recall.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="p-2 text-[#F8FAFC] hover:bg-[#19263E] bg-[#111C2D] border border-[#273852] rounded-none transition-colors hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              title="Print Revision Sheet"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 text-[#F8FAFC] hover:bg-[#19263E] bg-[#111C2D] border border-[#273852] rounded-none transition-colors flex items-center justify-center"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selector & Filter Bar (Optimized for all mobiles) */}
        <div className="p-2.5 sm:p-4 border-b border-[#273852] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3 bg-[#19263E]">
          {/* Tab Selector Buttons: Equal 3-column grid on mobile, inline-flex on desktop */}
          <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:items-center gap-1 sm:gap-1.5">
            {/* FORMULAS */}
            <button
              onClick={() => setActiveTab('physics')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-4 py-2 sm:py-2.5 min-h-[44px] text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-wide transition-all border select-none whitespace-nowrap ${
                activeTab === 'physics'
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow-xs'
                  : 'bg-[#111C2D] text-[#F8FAFC] hover:bg-[#19263E] border-[#273852]'
              }`}
            >
              <span className="text-xs sm:text-sm shrink-0">⚛️</span>
              <span className="truncate">Formulas</span>
              <span className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ${
                activeTab === 'physics' ? 'bg-blue-900/60 text-white' : 'bg-[#19263E] text-slate-300'
              }`}>
                ({allFormulas.length})
              </span>
            </button>

            {/* REACTIONS */}
            <button
              onClick={() => setActiveTab('chemistry')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-4 py-2 sm:py-2.5 min-h-[44px] text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-wide transition-all border select-none whitespace-nowrap ${
                activeTab === 'chemistry'
                  ? 'bg-[#10B981] text-white border-[#10B981] shadow-xs'
                  : 'bg-[#111C2D] text-[#F8FAFC] hover:bg-[#19263E] border-[#273852]'
              }`}
            >
              <span className="text-xs sm:text-sm shrink-0">🧪</span>
              <span className="truncate">Reactions</span>
              <span className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ${
                activeTab === 'chemistry' ? 'bg-emerald-900/60 text-white' : 'bg-[#19263E] text-slate-300'
              }`}>
                ({allReactions.length})
              </span>
            </button>

            {/* DIAGRAMS */}
            <button
              onClick={() => setActiveTab('biology')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-1.5 sm:px-4 py-2 sm:py-2.5 min-h-[44px] text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-wide transition-all border select-none whitespace-nowrap ${
                activeTab === 'biology'
                  ? 'bg-[#F43F5E] text-white border-[#F43F5E] shadow-xs'
                  : 'bg-[#111C2D] text-[#F8FAFC] hover:bg-[#19263E] border-[#273852]'
              }`}
            >
              <span className="text-xs sm:text-sm shrink-0">🧬</span>
              <span className="truncate">Diagrams</span>
              <span className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded font-mono font-bold shrink-0 ${
                activeTab === 'biology' ? 'bg-rose-900/60 text-white' : 'bg-[#19263E] text-slate-300'
              }`}>
                ({allDiagrams.length})
              </span>
            </button>
          </div>

          {/* Local Search Input */}
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab === 'physics' ? 'formulas' : activeTab === 'chemistry' ? 'reactions' : 'diagrams'}...`}
              className="w-full pl-8 sm:pl-9 pr-3 py-2 min-h-[40px] text-xs bg-[#111C2D] border border-[#273852] rounded-none focus:outline-none focus:border-[#38BDF8] transition-all text-[#F8FAFC]"
            />
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 bg-[#090E17]">
          {/* FORMULAS TAB */}
          {activeTab === 'physics' && (
            <div className="space-y-4">
              <div className="bg-[#111C2D] border border-[#273852] p-3.5 flex items-center justify-between text-xs text-[#F8FAFC]">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0" />
                  All Essential Class 10 Formulas with sign conventions & units.
                </span>
                <span className="text-[#F8FAFC] font-bold uppercase tracking-wider text-[10px]">{filteredFormulas.length} Items</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFormulas.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 border border-[#273852] bg-[#111C2D] hover:border-[#273852] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-sm font-serif italic text-[#F8FAFC]">{f.name}</span>
                        <button
                          onClick={() => {
                            onClose();
                            onSelectChapter(f.chapterId);
                          }}
                          className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] hover:text-[#F8FAFC] flex items-center gap-1 shrink-0 hover:underline"
                        >
                          <span>{f.chapterTitle.split('–')[0].split('and')[0]}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      {/* Formula Box */}
                      <div className="bg-[#0B132B] text-[#38BDF8] font-mono text-base font-bold p-3.5 flex items-center justify-between border border-[#38BDF8]/40 shadow-inner">
                        <span className="tracking-wide select-all">{f.formula}</span>
                        <button
                          onClick={() => handleCopy(f.formula, f.id)}
                          className="p-1 text-slate-400 hover:text-white transition-colors"
                          title="Copy formula"
                        >
                          {copiedId === f.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Variables & Units */}
                      <div className="mt-3 text-xs text-[#F8FAFC] space-y-1">
                        <p className="font-bold text-[#F8FAFC] uppercase tracking-wider text-[10px]">Variables:</p>
                        <ul className="list-disc list-inside space-y-0.5 text-[#94A3B8] pl-1">
                          {f.variables.map((v, i) => (
                            <li key={i} className="text-[11px]">{v}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {f.keyTip && (
                      <div className="mt-3 pt-2.5 border-t border-[#273852] text-[11px] text-yellow-300 bg-[#F4C542]/15 p-2 border border-[#F4C542]">
                        <span className="font-bold uppercase tracking-tight text-[10px]">Exam Tip: </span>
                        {f.keyTip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REACTIONS TAB */}
          {activeTab === 'chemistry' && (
            <div className="space-y-4">
              <div className="bg-[#111C2D] border border-[#273852] p-3.5 flex items-center justify-between text-xs text-[#F8FAFC]">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#059669] shrink-0" />
                  Top Class 10 NCERT Reactions, Equations, and Observations.
                </span>
                <span className="text-[#F8FAFC] font-bold uppercase tracking-wider text-[10px]">{filteredReactions.length} Items</span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {filteredReactions.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 border border-[#273852] bg-[#111C2D] hover:border-[#273852] transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-serif italic text-[#F8FAFC]">{r.name}</span>
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-950/40 text-[#059669] border border-emerald-600/50">
                          {r.type}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectChapter(r.chapterId);
                        }}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] hover:text-[#F8FAFC] flex items-center gap-1 hover:underline self-start sm:self-auto"
                      >
                        <span>{r.chapterTitle}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    </div>

                    {/* Equation Bar */}
                    <div className="bg-[#062419] text-[#34D399] font-mono text-sm sm:text-base font-bold p-3.5 flex items-center justify-between border border-[#10B981]/40 shadow-inner">
                      <span className="tracking-wide select-all overflow-x-auto">{r.equation}</span>
                      <button
                        onClick={() => handleCopy(r.equation, r.id)}
                        className="p-1 text-slate-400 hover:text-white transition-colors shrink-0 ml-2"
                        title="Copy equation"
                      >
                        {copiedId === r.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Observations & Tips */}
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#090E17] p-2.5 border border-[#273852]">
                        <span className="font-bold text-[#F8FAFC] uppercase tracking-wider text-[10px] block mb-0.5">👁️ Observations & Color:</span>
                        <span className="text-[#94A3B8] leading-relaxed text-[11px]">{r.observations}</span>
                      </div>
                      {r.boardPYQNote && (
                        <div className="bg-[#F4C542]/15 p-2.5 border border-[#F4C542]">
                          <span className="font-bold text-yellow-300 uppercase tracking-wider text-[10px] block mb-0.5">🏆 Board PYQ Alert:</span>
                          <span className="text-yellow-300 leading-relaxed text-[11px]">{r.boardPYQNote}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BIOLOGY DIAGRAMS TAB */}
          {activeTab === 'biology' && (
            <div className="space-y-4">
              <div className="bg-[#111C2D] border border-[#273852] p-3.5 flex items-center justify-between text-xs text-[#F8FAFC]">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#E11D48] shrink-0" />
                  Essential High-Yield Board Diagrams with Labeling & Drawing Tips.
                </span>
                <span className="text-[#F8FAFC] font-bold uppercase tracking-wider text-[10px]">{filteredDiagrams.length} Diagrams</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredDiagrams.map((d) => (
                  <div
                    key={d.id}
                    className="p-4 border border-[#273852] bg-[#111C2D] hover:border-[#273852] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-base font-serif italic text-[#F8FAFC]">{d.title}</span>
                        <button
                          onClick={() => {
                            onClose();
                            onSelectChapter(d.chapterId);
                          }}
                          className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] hover:text-[#F8FAFC] flex items-center gap-1 hover:underline"
                        >
                          <span>{d.chapterTitle}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[#94A3B8] mb-3">{d.description}</p>

                      {/* Interactive Diagram Canvas / Visual */}
                      <div className="my-2 p-2 bg-[#090E17] border border-[#273852] flex items-center justify-center">
                        <InteractiveDiagramViewer svgType={d.svgType} title={d.title} />
                      </div>

                      {/* Key Labels List */}
                      <div className="mt-3 space-y-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#F8FAFC]">Must-Label Parts:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {d.keyLabels.map((lbl, idx) => (
                            <div key={idx} className="bg-[#090E17] p-1.5 border border-[#273852] text-[11px]">
                              <span className="font-bold text-[#F8FAFC]">{lbl.label}: </span>
                              <span className="text-[#94A3B8]">{lbl.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {d.drawingTips && d.drawingTips.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#273852] text-[11px] text-yellow-300 bg-[#F4C542]/15 p-2.5 border border-[#F4C542]">
                        <span className="font-bold uppercase tracking-tight text-[10px]">Drawing & Scoring Tip: </span>
                        {d.drawingTips.join(' ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t-2 border-[#273852] bg-[#111C2D] flex items-center justify-between text-xs text-[#94A3B8]">
          <span className="font-bold uppercase tracking-wider text-[10px] text-[#F8FAFC]">CBSE Class 10 Science Standard Quick Revision Sheet</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-none transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

