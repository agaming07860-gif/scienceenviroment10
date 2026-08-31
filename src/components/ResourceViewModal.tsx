import React from 'react';
import { UploadedResource } from '../types';
import { subjectMetadata } from '../data/allChapters';
import { X, Download, Bookmark, FileText, ArrowRight, User, Calendar, Check } from 'lucide-react';

interface ResourceViewModalProps {
  resource: UploadedResource | null;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export const ResourceViewModal: React.FC<ResourceViewModalProps> = ({
  resource,
  onClose,
  onSelectChapter,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [downloaded, setDownloaded] = React.useState(false);

  if (!resource) return null;

  const meta = subjectMetadata[resource.subject];

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
      alert(`Downloaded "${resource.fileName}" to your device!`);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl border border-sky-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-sky-200 flex items-start justify-between bg-white">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-900 border border-sky-200 rounded-full">
                {meta.icon} {meta.name}
              </span>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-800 border border-slate-200 rounded-full">
                {resource.type}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{resource.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-700 hover:bg-sky-50 border border-sky-200 rounded-xl transition-all shadow-2xs shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white">
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-sky-50/50 border border-sky-100 rounded-2xl text-xs">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-sky-600" />
              <span className="text-slate-600">Uploaded by: </span>
              <span className="font-bold text-slate-900">{resource.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-600" />
              <span className="text-slate-500 uppercase tracking-wider text-[11px] font-medium">{resource.date}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2">Summary & Highlights</h4>
            <p className="text-sm text-slate-700 leading-relaxed font-medium bg-white p-4 border border-sky-200 rounded-2xl">
              {resource.description}
            </p>
          </div>

          {/* Document Preview Box */}
          <div className="p-6 bg-sky-50/30 border-2 border-dashed border-sky-200 rounded-2xl text-center space-y-3">
            <FileText className="w-12 h-12 text-sky-600 mx-auto" />
            <div>
              <p className="text-sm font-bold text-slate-900">{resource.fileName}</p>
              <p className="text-xs text-sky-700 uppercase tracking-wider text-[10px] mt-0.5 font-medium">{resource.fileSize} • Verified High-Quality Science Note</p>
            </div>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs"
            >
              {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              <span>{downloaded ? 'Preparing Download...' : 'Download Note File'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-sky-200 bg-white flex items-center justify-between">
          <button
            onClick={() => onToggleBookmark(resource.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider border rounded-xl transition-all ${
              isBookmarked
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-sky-200'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span>{isBookmarked ? 'Saved to Bookmarks' : 'Save for Later'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectChapter(resource.chapterId);
            }}
            className="flex items-center gap-1.5 px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
          >
            <span>Go to Chapter Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

