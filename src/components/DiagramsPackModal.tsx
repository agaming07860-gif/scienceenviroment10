import React, { useState } from 'react';
import { Download, X, Eye, FileArchive, Check, Sparkles, Filter, ExternalLink, ShieldCheck } from 'lucide-react';
import { DOWNLOADABLE_DIAGRAMS, CLASS_10_DIAGRAMS_ZIP_URL, DownloadableDiagram } from '../data/downloadableDiagrams';

interface DiagramsPackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter?: (chapterId: string) => void;
}

export const DiagramsPackModal: React.FC<DiagramsPackModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'chemistry' | 'biology' | 'physics'>('all');
  const [selectedPreview, setSelectedPreview] = useState<DownloadableDiagram | null>(null);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  if (!isOpen) return null;

  const filteredDiagrams = DOWNLOADABLE_DIAGRAMS.filter((d) => {
    if (selectedSubject === 'all') return true;
    if (selectedSubject === 'chemistry') return d.filename.startsWith('chem');
    if (selectedSubject === 'biology') return d.filename.startsWith('bio');
    if (selectedSubject === 'physics') return d.filename.startsWith('phys') || d.filename.startsWith('env');
    return true;
  });

  const handleDownloadZip = () => {
    setHasDownloaded(true);
    // Trigger download
    const link = document.createElement('a');
    link.href = CLASS_10_DIAGRAMS_ZIP_URL;
    link.download = 'class_10_science_diagrams_and_figures.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setHasDownloaded(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-150">
      <div className="bg-[#090E17] w-full max-w-5xl border-2 border-[#273852] rounded-none shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b-2 border-[#273852] bg-[#111C2D] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 text-slate-950 flex items-center justify-center font-black rounded-none shadow-xs shrink-0">
              <FileArchive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Class 10 Science Activity Diagrams & Figures Pack
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 px-2 py-0.5">
                  Lossless PNG Format
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-950/80 text-blue-300 border border-blue-500/50 px-2 py-0.5">
                  .ZIP (937 KB)
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                All 22 textbook experimental activities, anatomical schematics & ray optics diagrams created for your website
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#94A3B8] hover:text-white hover:bg-[#19263E] border border-transparent hover:border-[#273852] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Download Card inside Modal */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-[#111C2D] via-[#162238] to-[#111C2D] border-b border-[#273852] shrink-0">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> High-Resolution 1000x700 PNGs
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Download Complete Class 10 Diagrams Archive (.ZIP)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Includes all Chemistry experimental setups (Mg burning, electrolysis, pop test, rusting), Biology anatomical structures (Heart, Nephron, Neuron, Stomata, Flower), and Physics Ray Optics & Circuits (Prism, Ohm's law, Solenoid, Glass slab).
              </p>
              <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-400 flex-wrap">
                <span className="flex items-center gap-1 text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Board Exam Aligned
                </span>
                <span>•</span>
                <span>Organized by Subject Folders</span>
                <span>•</span>
                <span>Includes README Index</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2 w-full md:w-auto shrink-0">
              <button
                onClick={handleDownloadZip}
                className={`flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                  hasDownloaded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#3B82F6] hover:bg-blue-600 text-white active:scale-98'
                }`}
              >
                {hasDownloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Download Started!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download All Diagrams (.ZIP)</span>
                  </>
                )}
              </button>
              <a
                href="/api/download/diagrams-zip"
                download="class_10_science_diagrams_and_figures.zip"
                className="text-center text-[11px] text-[#38BDF8] hover:underline"
              >
                Direct Mirror Link (Alternative)
              </a>
            </div>
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="px-3 sm:px-6 py-2.5 sm:py-3 bg-[#090E17] border-b border-[#273852] flex items-center justify-between gap-2 overflow-x-auto no-scrollbar shrink-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] sm:text-xs font-bold text-slate-400 flex items-center gap-1 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            <button
              onClick={() => setSelectedSubject('all')}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider border transition-colors shrink-0 whitespace-nowrap ${
                selectedSubject === 'all'
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                  : 'bg-[#111C2D] text-[#94A3B8] border-[#273852] hover:text-white'
              }`}
            >
              All Figures ({DOWNLOADABLE_DIAGRAMS.length})
            </button>
            <button
              onClick={() => setSelectedSubject('chemistry')}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider border transition-colors shrink-0 whitespace-nowrap ${
                selectedSubject === 'chemistry'
                  ? 'bg-amber-600 text-white border-amber-500'
                  : 'bg-[#111C2D] text-[#94A3B8] border-[#273852] hover:text-white'
              }`}
            >
              🧪 Chemistry ({DOWNLOADABLE_DIAGRAMS.filter(d => d.filename.startsWith('chem')).length})
            </button>
            <button
              onClick={() => setSelectedSubject('biology')}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider border transition-colors shrink-0 whitespace-nowrap ${
                selectedSubject === 'biology'
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-[#111C2D] text-[#94A3B8] border-[#273852] hover:text-white'
              }`}
            >
              🧬 Biology ({DOWNLOADABLE_DIAGRAMS.filter(d => d.filename.startsWith('bio')).length})
            </button>
            <button
              onClick={() => setSelectedSubject('physics')}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider border transition-colors shrink-0 whitespace-nowrap ${
                selectedSubject === 'physics'
                  ? 'bg-purple-600 text-white border-purple-500'
                  : 'bg-[#111C2D] text-[#94A3B8] border-[#273852] hover:text-white'
              }`}
            >
              ⚡ Physics ({DOWNLOADABLE_DIAGRAMS.filter(d => d.filename.startsWith('phys') || d.filename.startsWith('env')).length})
            </button>
          </div>

          <div className="text-[11px] text-slate-400 font-mono hidden sm:block shrink-0">
            Showing {filteredDiagrams.length} diagrams
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDiagrams.map((diag) => (
              <div
                key={diag.filename}
                className="bg-[#111C2D] border border-[#273852] hover:border-[#3B82F6] transition-all flex flex-col group"
              >
                {/* Image Thumbnail with Overlay */}
                <div
                  className="relative aspect-video bg-[#090E17] overflow-hidden cursor-pointer border-b border-[#273852]"
                  onClick={() => setSelectedPreview(diag)}
                >
                  <img
                    src={diag.url}
                    alt={diag.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 bg-[#3B82F6] text-white text-xs font-bold flex items-center gap-1 shadow-md">
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </span>
                  </div>
                  <span className="absolute top-2 right-2 text-[10px] font-mono font-bold bg-[#090E17]/90 text-slate-300 border border-[#273852] px-1.5 py-0.5">
                    PNG
                  </span>
                </div>

                {/* Info & Download Action */}
                <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 truncate">
                        {diag.subtitle}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                      {diag.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 truncate">
                      {diag.chapter}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#273852] flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedPreview(diag)}
                      className="text-xs text-[#38BDF8] hover:text-white font-medium flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Inspect
                    </button>
                    <a
                      href={diag.url}
                      download={diag.filename}
                      className="px-2.5 py-1 bg-[#19263E] hover:bg-[#3B82F6] text-white text-[11px] font-bold uppercase tracking-wider border border-[#273852] hover:border-[#3B82F6] flex items-center gap-1 transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      <span>PNG</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#273852] bg-[#111C2D] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <span>📦 Total 22 Figures &amp; Activity Diagrams Included</span>
            <span>•</span>
            <span>Format: 1000×700 PNG</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadZip}
              className="px-4 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .ZIP</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-[#19263E] hover:bg-[#273852] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Single Diagram Zoom */}
      {selectedPreview && (
        <div className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex flex-col p-3 sm:p-6 animate-in fade-in duration-100">
          <div className="flex items-center justify-between border-b border-[#273852] pb-3 mb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {selectedPreview.title}
              </h3>
              <p className="text-xs text-slate-400">
                {selectedPreview.chapter} • High-Resolution PNG (1000×700)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={selectedPreview.url}
                download={selectedPreview.filename}
                className="px-3 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PNG</span>
              </a>
              <button
                onClick={() => setSelectedPreview(null)}
                className="p-1.5 text-slate-400 hover:text-white bg-[#19263E] border border-[#273852]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center overflow-auto p-2">
            <img
              src={selectedPreview.url}
              alt={selectedPreview.title}
              className="max-w-full max-h-[80vh] object-contain border border-[#273852] shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
