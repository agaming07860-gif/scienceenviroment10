import React, { useState } from 'react';
import { UploadedResource, SubjectId, ResourceType } from '../types';
import { sampleUploadedResources, subjectMetadata } from '../data/allChapters';
import { FileText, Download, ThumbsUp, Eye, Bookmark, Sparkles } from 'lucide-react';

interface PopularResourcesProps {
  uploadedResources: UploadedResource[];
  onSelectChapter: (chapterId: string) => void;
  onOpenResource: (resource: UploadedResource) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

export const PopularResources: React.FC<PopularResourcesProps> = ({
  uploadedResources,
  onSelectChapter,
  onOpenResource,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'notes' | 'recent' | 'questions'>('all');
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});
  const [userLikedMap, setUserLikedMap] = useState<Record<string, boolean>>({});

  // Combine user uploads and initial sample uploads
  const allResources = [...uploadedResources, ...sampleUploadedResources];

  const handleLike = (id: string, initialLikes: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = !!userLikedMap[id];
    const current = likesMap[id] ?? initialLikes;
    setLikesMap({ ...likesMap, [id]: isLiked ? current - 1 : current + 1 });
    setUserLikedMap({ ...userLikedMap, [id]: !isLiked });
  };

  const getFilteredResources = () => {
    if (activeFilter === 'recent') {
      return [...allResources].sort((a, b) => (b.id.startsWith('usr-') ? 1 : -1));
    }
    if (activeFilter === 'questions') {
      return allResources.filter((r) => r.type === 'practice' || r.type === 'questions');
    }
    if (activeFilter === 'notes') {
      return allResources.filter((r) => r.type === 'handwritten' || r.type === 'notes' || r.type === 'pdf');
    }
    return allResources;
  };

  const filtered = getFilteredResources();

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 border-b border-sky-200 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-800">
              Community & Topper Archive
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Popular Notes & Handouts
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
            Verified chapter summaries, handwritten study sheets, and high-yield board question banks.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shrink-0 ${
              activeFilter === 'all'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/60'
            }`}
          >
            All Notes ({allResources.length})
          </button>
          <button
            onClick={() => setActiveFilter('notes')}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shrink-0 ${
              activeFilter === 'notes'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/60'
            }`}
          >
            Handwritten & PDFs
          </button>
          <button
            onClick={() => setActiveFilter('recent')}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shrink-0 ${
              activeFilter === 'recent'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/60'
            }`}
          >
            Latest Added
          </button>
          <button
            onClick={() => setActiveFilter('questions')}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shrink-0 ${
              activeFilter === 'questions'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/60'
            }`}
          >
            PYQs & Practice
          </button>
        </div>
      </div>

      {/* Grid of Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((res) => {
          const meta = subjectMetadata[res.subject];
          const isBookmarked = bookmarkedIds.includes(res.id);
          const currentLikes = likesMap[res.id] ?? res.likes;
          const isLiked = !!userLikedMap[res.id];

          return (
            <div
              key={res.id}
              onClick={() => onOpenResource(res)}
              className="group bg-white border border-sky-200 hover:border-sky-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between p-5 cursor-pointer rounded-2xl relative"
            >
              <div>
                {/* Subject & Type Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-sky-900 rounded-lg">
                      {meta.icon} {meta.name}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-tight">
                      {res.type}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(res.id);
                    }}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isBookmarked ? 'text-sky-600 bg-sky-50' : 'text-slate-400 hover:text-sky-600 hover:bg-sky-50'
                    }`}
                    title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Resource'}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-sky-600' : ''}`} />
                  </button>
                </div>

                {/* Resource Title */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug line-clamp-2">
                  {res.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed font-normal">
                  {res.description}
                </p>
              </div>

              {/* Author & Stats Footer */}
              <div className="mt-5 pt-3 border-t border-sky-100 flex items-center justify-between text-xs text-slate-500">
                <div className="truncate pr-2">
                  <p className="font-bold text-slate-900 text-[11px] truncate uppercase tracking-tight">{res.author}</p>
                  <p className="text-[10px] text-slate-400">{res.date}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={(e) => handleLike(res.id, res.likes, e)}
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-lg border transition-all ${
                      isLiked ? 'text-sky-700 bg-sky-50 border-sky-300' : 'text-slate-600 border-transparent hover:border-sky-200'
                    }`}
                  >
                    <ThumbsUp className={`w-3 h-3 ${isLiked ? 'fill-sky-600' : ''}`} />
                    <span>{currentLikes}</span>
                  </button>

                  <span className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Eye className="w-3 h-3" />
                    <span>{res.views}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

