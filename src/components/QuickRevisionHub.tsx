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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-5xl border border-sky-200 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-sky-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold shadow-2xs">
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Quick Revision Hub
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-900 border border-sky-200 px-2.5 py-0.5 rounded-full">
                  Board Master Sheet
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Physics formulas, Chemistry reactions, and Biology high-yield diagrams for instant recall.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 text-slate-700 hover:bg-sky-50 border border-sky-200 rounded-xl transition-all hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider shadow-2xs"
              title="Print Revision Sheet"
            >
              <Printer className="w-3.5 h-3.5 text-sky-600" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-700 hover:bg-sky-50 border border-sky-200 rounded-xl transition-all shadow-2xs"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Tab Selector & Filter Bar */}
        <div className="p-4 border-b border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-sky-50/40">
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('physics')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border rounded-xl ${
                activeTab === 'physics'
                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
              }`}
            >
              <span>⚛️</span> Physics Formulas ({allFormulas.length})
            </button>
            <button
              onClick={() => setActiveTab('chemistry')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border rounded-xl ${
                activeTab === 'chemistry'
                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
              }`}
            >
              <span>🧪</span> Chemistry Reactions ({allReactions.length})
            </button>
            <button
              onClick={() => setActiveTab('biology')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border rounded-xl ${
                activeTab === 'biology'
                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
              }`}
            >
              <span>🧬</span> Biology Diagrams ({allDiagrams.length})
            </button>
          </div>

          {/* Local Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-sky-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-sky-200 rounded-xl focus:outline-none focus:border-sky-500 transition-all text-slate-800"
            />
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 bg-white">
          {/* PHYSICS FORMULAS TAB */}
          {activeTab === 'physics' && (
            <div className="space-y-4">
              <div className="bg-sky-50 border border-sky-200 p-3.5 rounded-2xl flex items-center justify-between text-xs text-sky-950">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                  All Essential Class 10 Physics Formulas with sign conventions & units.
                </span>
                <span className="text-sky-800 font-bold uppercase tracking-wider text-[10px] bg-sky-100 px-2 py-0.5 rounded-md">{filteredFormulas.length} Items</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFormulas.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 border border-sky-200 bg-white hover:border-sky-400 rounded-2xl transition-all flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-sm font-bold text-slate-900">{f.name}</span>
                        <button
                          onClick={() => {
                            onClose();
                            onSelectChapter(f.chapterId);
                          }}
                          className="text-[10px] font-bold uppercase tracking-wider text-sky-700 hover:text-sky-900 flex items-center gap-1 shrink-0 hover:underline"
                        >
                          <span>{f.chapterTitle.split('–')[0].split('and')[0]}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      {/* Formula Box */}
                      <div className="bg-slate-900 text-sky-300 font-mono text-sm font-bold p-3 flex items-center justify-between rounded-xl shadow-2xs">
                        <span className="tracking-wide select-all">{f.formula}</span>
                        <button
                          onClick={() => handleCopy(f.formula, f.id)}
                          className="p-1 text-slate-400 hover:text-white transition-colors"
                          title="Copy formula"
                        >
                          {copiedId === f.id ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      {/* Variables & Units */}
                      <div className="mt-3 text-xs text-slate-700 space-y-1">
                        <p className="font-bold text-slate-900 uppercase tracking-wider text-[10px]">Variables:</p>
                        <ul className="list-disc list-inside space-y-0.5 text-slate-600 pl-1">
                          {f.variables.map((v, i) => (
                            <li key={i} className="text-[11px]">{v}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {f.keyTip && (
                      <div className="mt-3 pt-2.5 border-t border-sky-100 text-[11px] text-sky-950 bg-sky-50/60 p-2 rounded-xl border border-sky-100">
                        <span className="font-bold uppercase tracking-tight text-[10px] text-sky-900">Exam Tip: </span>
                        {f.keyTip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHEMISTRY REACTIONS TAB */}
          {activeTab === 'chemistry' && (
            <div className="space-y-4">
              <div className="bg-teal-50 border border-teal-200 p-3.5 rounded-2xl flex items-center justify-between text-xs text-teal-950">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
                  Top Class 10 NCERT Chemical Reactions, Equations, and Observations.
                </span>
                <span className="text-teal-800 font-bold uppercase tracking-wider text-[10px] bg-teal-100 px-2 py-0.5 rounded-md">{filteredReactions.length} Items</span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {filteredReactions.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 border border-teal-200 bg-white hover:border-teal-400 rounded-2xl transition-all shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-900">{r.name}</span>
                        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-900 border border-teal-200 rounded-full">
                          {r.type}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectChapter(r.chapterId);
                        }}
                        className="text-[10px] font-bold uppercase tracking-wider text-teal-700 hover:text-teal-900 flex items-center gap-1 hover:underline self-start sm:self-auto"
                      >
                        <span>{r.chapterTitle}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    </div>

                    {/* Equation Bar */}
                    <div className="bg-slate-900 text-teal-300 font-mono text-sm font-bold p-3 flex items-center justify-between rounded-xl shadow-2xs">
                      <span className="tracking-wide select-all overflow-x-auto">{r.equation}</span>
                      <button
                        onClick={() => handleCopy(r.equation, r.id)}
                        className="p-1 text-slate-400 hover:text-white transition-colors shrink-0 ml-2"
                        title="Copy equation"
                      >
                        {copiedId === r.id ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* Observations & Tips */}
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      <div className="bg-teal-50/50 p-2.5 rounded-xl border border-teal-100">
                        <span className="font-bold text-teal-950 uppercase tracking-wider text-[10px] block mb-0.5">👁️ Observations & Color:</span>
                        <span className="text-slate-700 leading-relaxed text-[11px]">{r.observations}</span>
                      </div>
                      {r.boardPYQNote && (
                        <div className="bg-sky-50 p-2.5 rounded-xl border border-sky-200">
                          <span className="font-bold text-sky-900 uppercase tracking-wider text-[10px] block mb-0.5">🏆 Board PYQ Alert:</span>
                          <span className="text-sky-950 leading-relaxed text-[11px]">{r.boardPYQNote}</span>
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
              <div className="bg-indigo-50 border border-indigo-200 p-3.5 rounded-2xl flex items-center justify-between text-xs text-indigo-950">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                  Essential High-Yield Board Diagrams with Labeling & Drawing Tips.
                </span>
                <span className="text-indigo-800 font-bold uppercase tracking-wider text-[10px] bg-indigo-100 px-2 py-0.5 rounded-md">{filteredDiagrams.length} Diagrams</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredDiagrams.map((d) => (
                  <div
                    key={d.id}
                    className="p-4 border border-indigo-200 bg-white hover:border-indigo-400 rounded-2xl transition-all flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-base font-bold text-slate-900">{d.title}</span>
                        <button
                          onClick={() => {
                            onClose();
                            onSelectChapter(d.chapterId);
                          }}
                          className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 hover:text-indigo-900 flex items-center gap-1 hover:underline"
                        >
                          <span>{d.chapterTitle}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mb-3">{d.description}</p>

                      {/* Interactive Diagram Canvas / Visual */}
                      <div className="my-2 p-2 bg-indigo-50/30 rounded-xl border border-indigo-100 flex items-center justify-center">
                        <InteractiveDiagramViewer svgType={d.svgType} title={d.title} />
                      </div>

                      {/* Key Labels List */}
                      <div className="mt-3 space-y-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-950">Must-Label Parts:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {d.keyLabels.map((lbl, idx) => (
                            <div key={idx} className="bg-indigo-50/50 p-1.5 rounded-lg border border-indigo-100 text-[11px]">
                              <span className="font-bold text-slate-900">{lbl.label}: </span>
                              <span className="text-slate-600">{lbl.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {d.drawingTips && d.drawingTips.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-indigo-100 text-[11px] text-indigo-950 bg-indigo-50 p-2.5 rounded-xl border border-indigo-200">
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
        <div className="p-4 border-t border-sky-200 bg-white flex items-center justify-between text-xs text-slate-500">
          <span className="font-bold uppercase tracking-wider text-[10px] text-sky-900">CBSE Class 10 Science Standard Quick Revision Sheet</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

