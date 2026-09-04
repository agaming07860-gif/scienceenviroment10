import React, { useState, useMemo } from 'react';
import { UploadedResource, SubjectId, ResourceType } from '../types';
import { sampleUploadedResources, subjectMetadata } from '../data/allChapters';
import {
  FileText,
  Download,
  ThumbsUp,
  Eye,
  Bookmark,
  Sparkles,
  Cloud,
  Check,
  Search,
  Upload,
  BookOpen,
  Filter,
  X
} from 'lucide-react';
import { downloadResource } from '../utils/downloadHelper';
import { likeCloudNote } from '../lib/firebase';

interface PopularResourcesProps {
  uploadedResources: UploadedResource[];
  onSelectChapter: (chapterId: string) => void;
  onOpenResource: (resource: UploadedResource) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onUploadClick?: () => void;
}

export const PopularResources: React.FC<PopularResourcesProps> = ({
  uploadedResources,
  onSelectChapter,
  onOpenResource,
  bookmarkedIds,
  onToggleBookmark,
  onUploadClick,
}) => {
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});
  const [userLikedMap, setUserLikedMap] = useState<Record<string, boolean>>({});
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [selectedType, setSelectedType] = useState<ResourceType | 'all'>('all');

  // Combine user uploads and initial sample uploads deduplicating by ID
  const allResources = useMemo(() => {
    const map = new Map<string, UploadedResource>();
    uploadedResources.forEach((r) => map.set(r.id, r));
    sampleUploadedResources.forEach((r) => {
      if (!map.has(r.id)) map.set(r.id, r);
    });
    return Array.from(map.values());
  }, [uploadedResources]);

  const handleLike = (id: string, initialLikes: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = !!userLikedMap[id];
    const current = likesMap[id] ?? initialLikes;
    setLikesMap({ ...likesMap, [id]: isLiked ? current - 1 : current + 1 });
    setUserLikedMap({ ...userLikedMap, [id]: !isLiked });

    if (!isLiked) {
      likeCloudNote(id);
    }
  };

  const handleDirectDownload = (res: UploadedResource, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingId(res.id);
    downloadResource(res);
    setTimeout(() => {
      setDownloadingId(null);
    }, 1500);
  };

  // Filtered notes based on search query, subject, and type
  const filtered = useMemo(() => {
    return allResources.filter((res) => {
      // Subject filter
      if (selectedSubject !== 'all' && res.subject !== selectedSubject) {
        return false;
      }
      // Type filter
      if (selectedType !== 'all' && res.type !== selectedType) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = res.title.toLowerCase().includes(q);
        const matchesDesc = res.description.toLowerCase().includes(q);
        const matchesAuthor = res.author.toLowerCase().includes(q);
        const matchesSubject = res.subject.toLowerCase().includes(q);
        const matchesChapter = res.chapterId.toLowerCase().includes(q);
        const matchesText = res.notesText ? res.notesText.toLowerCase().includes(q) : false;
        const matchesFormulas = res.keyFormulas ? res.keyFormulas.some((f) => f.toLowerCase().includes(q)) : false;

        return (
          matchesTitle ||
          matchesDesc ||
          matchesAuthor ||
          matchesSubject ||
          matchesChapter ||
          matchesText ||
          matchesFormulas
        );
      }
      return true;
    });
  }, [allResources, selectedSubject, selectedType, searchQuery]);

  return (
    <section id="popular-notes" className="py-12 max-w-7xl mx-auto px-4 sm:px-8 scroll-mt-24">
      {/* Header (Editorial Layout) */}
      <div className="mb-6 border-b-2 border-[#273852] pb-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]">
                Community & Topper Archive
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 border border-emerald-500/50">
                <Cloud className="w-3 h-3" />
                <span>Live Cloud Sync</span>
              </span>
              <span className="text-[10px] font-bold text-blue-300 bg-blue-950/50 px-2 py-0.5 border border-blue-500/40">
                {allResources.length} Verified Notes Available
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Popular Notes & Handouts
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] font-medium mt-1 max-w-3xl">
              Handwritten toppers notes, verified NCERT chapter summaries, reaction banks, circuit numericals, and diagram sheets. Click any card to read, zoom, copy, or download the full document.
            </p>
          </div>

          {onUploadClick && (
            <button
              onClick={onUploadClick}
              className="px-4 py-2.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 self-start md:self-auto transition-colors shadow-xs"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Your Notes</span>
            </button>
          )}
        </div>

        {/* Search Bar & Filter Bar */}
        <div className="mt-5 pt-4 border-t border-[#273852] flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search notes input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes by topic, title, author ('Electricity', 'Circuit', 'Reactions', 'Heart')..."
              className="w-full bg-[#090E17] border border-[#273852] pl-9 pr-14 py-2 text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#3B82F6]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#94A3B8] hover:text-white font-medium"
              >
                Clear
              </button>
            )}
          </div>

          {/* Subject Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar touch-pan-x shrink-0">
            <button
              onClick={() => setSelectedSubject('all')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-colors ${
                selectedSubject === 'all'
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                  : 'bg-[#090E17] text-[#94A3B8] hover:text-white border-[#273852]'
              }`}
            >
              All Subjects
            </button>
            {(['physics', 'chemistry', 'biology'] as SubjectId[]).map((sub) => {
              const meta = subjectMetadata[sub];
              const isSelected = selectedSubject === sub;
              return (
                <button
                  key={sub}
                  onClick={() => setSelectedSubject(sub)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-colors flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                      : 'bg-[#090E17] text-[#94A3B8] hover:text-white border-[#273852]'
                  }`}
                >
                  <span>{meta.icon}</span>
                  <span>{meta.name}</span>
                </button>
              );
            })}
          </div>

          {/* Resource Type Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar touch-pan-x shrink-0">
            <label htmlFor="type-filter" className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider hidden lg:flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#3B82F6]" />
              <span>Type:</span>
            </label>
            <select
              id="type-filter"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as ResourceType | 'all')}
              className="bg-[#090E17] text-[#F8FAFC] border border-[#273852] px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-[#3B82F6] cursor-pointer"
            >
              <option value="all">All Formats</option>
              <option value="handwritten">Handwritten Notes</option>
              <option value="notes">Summary Notes</option>
              <option value="reactions">Reactions Banks</option>
              <option value="formulas">Formula Sheets</option>
              <option value="diagrams">Diagrams & Charts</option>
              <option value="practice">Practice Questions</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Resource Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-[#111C2D] border border-[#273852] p-8">
          <FileText className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#F8FAFC]">No Notes Found</h3>
          <p className="text-xs text-[#94A3B8] mt-1 max-w-md mx-auto">
            No resources matched your search query &quot;{searchQuery}&quot; or filter criteria.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedSubject('all');
              setSelectedType('all');
            }}
            className="mt-4 px-4 py-2 bg-[#3B82F6] text-white text-xs font-bold uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((res) => {
            const meta = subjectMetadata[res.subject];
            const isBookmarked = bookmarkedIds.includes(res.id);
            const currentLikes = likesMap[res.id] ?? res.likes;
            const isLiked = !!userLikedMap[res.id];
            const isDownloaded = downloadingId === res.id;

            return (
              <div
                key={res.id}
                onClick={() => onOpenResource(res)}
                className="group bg-[#111C2D] border border-[#273852] hover:border-[#3B82F6] transition-all duration-150 flex flex-col justify-between p-5 cursor-pointer rounded-none relative shadow-sm"
              >
                <div>
                  {/* Subject & Type Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#090E17] border border-[#273852] px-2 py-0.5 text-[#F8FAFC]">
                        {meta?.icon || '📚'} {meta?.name || res.subject}
                      </span>
                      <span className="text-[10px] font-bold text-[#38BDF8] bg-[#0B132B] px-2 py-0.5 uppercase tracking-wider border border-[#38BDF8]/30">
                        {res.type}
                      </span>
                      {res.id.startsWith('usr-') ? (
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-emerald-950/50 text-emerald-400 border border-emerald-500/40 px-1.5 py-0.5 flex items-center gap-0.5">
                          <Cloud className="w-2.5 h-2.5" />
                          <span>Community</span>
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-950/40 text-yellow-400 border border-yellow-500/40 px-1.5 py-0.5">
                          Verified
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleDirectDownload(res, e)}
                        className="p-1.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#090E17] border border-[#273852] transition-colors"
                        title="Download Notes File / Markdown Handout"
                      >
                        {isDownloaded ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Download className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(res.id);
                        }}
                        className={`p-1.5 border border-[#273852] transition-colors ${
                          isBookmarked ? 'text-yellow-400 bg-[#19263E]' : 'text-slate-400 hover:text-[#F8FAFC] hover:bg-[#090E17]'
                        }`}
                        title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Resource'}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-yellow-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Resource Title */}
                  <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] leading-snug line-clamp-2">
                    {res.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed font-normal">
                    {res.description}
                  </p>

                  {/* Read Note CTA Preview Button */}
                  <div className="mt-4 pt-3 border-t border-[#273852]/70 flex items-center justify-between">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenResource(res);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8] hover:text-white uppercase tracking-wider"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Note / Handout</span>
                    </button>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">
                      {res.fileSize}
                    </span>
                  </div>
                </div>

                {/* Author & Stats Footer */}
                <div className="mt-4 pt-3 border-t border-[#273852] flex items-center justify-between text-xs text-[#94A3B8]">
                  <div className="truncate pr-2">
                    <p className="font-bold text-[#F8FAFC] text-[11px] truncate uppercase tracking-tight">{res.author}</p>
                    <p className="text-[10px] text-slate-400">{res.date}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => handleLike(res.id, res.likes, e)}
                      className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-none border transition-all ${
                        isLiked ? 'text-white bg-blue-600 border-blue-500' : 'text-[#94A3B8] border-transparent hover:border-[#273852]'
                      }`}
                    >
                      <ThumbsUp className={`w-3 h-3 ${isLiked ? 'fill-white' : ''}`} />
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
      )}
    </section>
  );
};


