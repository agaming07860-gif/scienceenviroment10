import React from 'react';
import { UploadedResource } from '../types';
import { allChapters, subjectMetadata } from '../data/allChapters';
import { X, Bookmark, Trash2 } from 'lucide-react';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedChapterIds: string[];
  bookmarkedResourceIds: string[];
  uploadedResources: UploadedResource[];
  onSelectChapter: (chapterId: string) => void;
  onRemoveBookmarkChapter: (chapterId: string) => void;
  onRemoveBookmarkResource: (resourceId: string) => void;
  onOpenResource: (resource: UploadedResource) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedChapterIds,
  bookmarkedResourceIds,
  uploadedResources,
  onSelectChapter,
  onRemoveBookmarkChapter,
  onRemoveBookmarkResource,
  onOpenResource,
}) => {
  if (!isOpen) return null;

  const savedChapters = allChapters.filter((c) => bookmarkedChapterIds.includes(c.id));
  const savedResources = uploadedResources.filter((r) => bookmarkedResourceIds.includes(r.id));
  const totalSaved = savedChapters.length + savedResources.length;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-sky-200 flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-sky-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-sky-600 text-white rounded-xl flex items-center justify-center font-bold shadow-2xs">
                <Bookmark className="w-4 h-4 fill-white" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Saved Notes & Chapters</h2>
                <p className="text-xs text-slate-500 font-medium">{totalSaved} item{totalSaved !== 1 ? 's' : ''} saved for quick revision</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-700 hover:bg-sky-50 border border-sky-200 rounded-xl transition-all shadow-2xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Bookmarks */}
          <div className="p-5 overflow-y-auto flex-1 space-y-6 bg-white">
            {totalSaved === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-12 h-12 rounded-2xl border border-sky-200 bg-sky-50 text-sky-700 flex items-center justify-center mx-auto text-xl shadow-xs">
                  📑
                </div>
                <h3 className="text-sm font-bold text-slate-900">No saved items yet</h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Click the bookmark icon on any chapter or notes resource to save it here for fast exam-day revision.
                </p>
              </div>
            ) : (
              <>
                {/* Saved Chapters */}
                {savedChapters.length > 0 && (
                  <div>
                    <h3 className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2.5">
                      Bookmarked Chapters ({savedChapters.length})
                    </h3>
                    <div className="space-y-2">
                      {savedChapters.map((ch) => {
                        const meta = subjectMetadata[ch.subject];
                        return (
                          <div
                            key={ch.id}
                            className="p-3.5 border border-sky-200 bg-white hover:border-sky-400 rounded-2xl transition-all flex items-center justify-between gap-2 shadow-xs"
                          >
                            <button
                              onClick={() => {
                                onClose();
                                onSelectChapter(ch.id);
                              }}
                              className="flex items-center gap-2.5 text-left truncate flex-1"
                            >
                              <span className="text-base shrink-0">{meta.icon}</span>
                              <div className="truncate">
                                <p className="text-xs font-bold text-slate-900 truncate">{ch.title}</p>
                                <p className="text-[10px] text-sky-700 uppercase tracking-wider font-semibold">{meta.name} • {ch.boardWeightage}</p>
                              </div>
                            </button>

                            <button
                              onClick={() => onRemoveBookmarkChapter(ch.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                              title="Remove"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Saved Uploaded Resources */}
                {savedResources.length > 0 && (
                  <div>
                    <h3 className="text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-2.5">
                      Saved Note Cards ({savedResources.length})
                    </h3>
                    <div className="space-y-2">
                      {savedResources.map((res) => (
                        <div
                          key={res.id}
                          className="p-3.5 border border-sky-200 bg-white hover:border-sky-400 rounded-2xl transition-all flex items-center justify-between gap-2 shadow-xs"
                        >
                          <button
                            onClick={() => {
                              onClose();
                              onOpenResource(res);
                            }}
                            className="flex items-center gap-2.5 text-left truncate flex-1"
                          >
                            <span className="text-base shrink-0">📄</span>
                            <div className="truncate">
                              <p className="text-xs font-bold text-slate-900 truncate">{res.title}</p>
                              <p className="text-[10px] text-sky-700 uppercase tracking-wider font-semibold">{res.author} • {res.type}</p>
                            </div>
                          </button>

                          <button
                            onClick={() => onRemoveBookmarkResource(res.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-sky-100 bg-sky-50/50 flex items-center justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

