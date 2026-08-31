import React, { useState, useEffect } from 'react';
import { SubjectId, Chapter, BoardType, UploadedResource } from './types';
import { allChapters, getChapterById, sampleUploadedResources } from './data/allChapters';
import { Navbar } from './components/Navbar';
import { HeroSubjectCards } from './components/HeroSubjectCards';
import { PopularResources } from './components/PopularResources';
import { ChapterView } from './components/ChapterView';
import { SubjectPortal } from './components/SubjectPortal';
import { QuickRevisionHub } from './components/QuickRevisionHub';
import { UploadModal } from './components/UploadModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { ResourceViewModal } from './components/ResourceViewModal';
import { Sparkles, BookOpen, Layers, ShieldCheck, Heart, Award } from 'lucide-react';

export const App: React.FC = () => {
  // Navigation State
  const [currentBoard, setCurrentBoard] = useState<BoardType>(() => {
    return (localStorage.getItem('c10_board') as BoardType) || 'cbse';
  });
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  // Modals & Drawers State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRevisionHubOpen, setIsRevisionHubOpen] = useState(false);
  const [revisionHubTab, setRevisionHubTab] = useState<'physics' | 'chemistry' | 'biology'>('physics');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadPreset, setUploadPreset] = useState<{ subject: SubjectId; chapterId?: string }>({
    subject: 'physics',
  });
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [activeResourceModal, setActiveResourceModal] = useState<UploadedResource | null>(null);

  // Persistence for user uploaded notes & bookmarks
  const [uploadedResources, setUploadedResources] = useState<UploadedResource[]>(() => {
    try {
      const saved = localStorage.getItem('c10_uploaded_notes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookmarkedChapterIds, setBookmarkedChapterIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('c10_bookmarked_chapters');
      return saved ? JSON.parse(saved) : ['electricity', 'chemical-reactions-equations', 'life-processes'];
    } catch {
      return ['electricity', 'chemical-reactions-equations', 'life-processes'];
    }
  });

  const [bookmarkedResourceIds, setBookmarkedResourceIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('c10_bookmarked_resources');
      return saved ? JSON.parse(saved) : ['up-1', 'up-3'];
    } catch {
      return ['up-1', 'up-3'];
    }
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('c10_board', currentBoard);
  }, [currentBoard]);

  useEffect(() => {
    localStorage.setItem('c10_uploaded_notes', JSON.stringify(uploadedResources));
  }, [uploadedResources]);

  useEffect(() => {
    localStorage.setItem('c10_bookmarked_chapters', JSON.stringify(bookmarkedChapterIds));
  }, [bookmarkedChapterIds]);

  useEffect(() => {
    localStorage.setItem('c10_bookmarked_resources', JSON.stringify(bookmarkedResourceIds));
  }, [bookmarkedResourceIds]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers
  const handleGoHome = () => {
    setSelectedSubject(null);
    setSelectedChapterId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subj: SubjectId) => {
    setSelectedSubject(subj);
    setSelectedChapterId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmarkChapter = (chapterId: string) => {
    setBookmarkedChapterIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleBookmarkResource = (resourceId: string) => {
    setBookmarkedResourceIds((prev) =>
      prev.includes(resourceId) ? prev.filter((id) => id !== resourceId) : [...prev, resourceId]
    );
  };

  const handleOpenUploadForChapter = (subject: SubjectId, chapterId: string) => {
    setUploadPreset({ subject, chapterId });
    setIsUploadOpen(true);
  };

  const handleOpenUploadForSubject = (subject: SubjectId) => {
    setUploadPreset({ subject });
    setIsUploadOpen(true);
  };

  const handleOpenRevisionHub = (tab: 'physics' | 'chemistry' | 'biology' = 'physics') => {
    setRevisionHubTab(tab);
    setIsRevisionHubOpen(true);
  };

  const handleUploadSuccess = (newRes: UploadedResource) => {
    setUploadedResources((prev) => [newRes, ...prev]);
  };

  const currentChapter = selectedChapterId ? getChapterById(selectedChapterId) : null;
  const totalBookmarkedCount = bookmarkedChapterIds.length + bookmarkedResourceIds.length;

  return (
    <div className="min-h-screen bg-[#F0F7FF] text-[#0F2438] flex flex-col font-sans selection:bg-sky-200 selection:text-sky-900">
      {/* Top Sticky Navbar */}
      <Navbar
        currentBoard={currentBoard}
        onSelectBoard={setCurrentBoard}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenUpload={() => {
          setUploadPreset({ subject: 'physics' });
          setIsUploadOpen(true);
        }}
        onOpenRevisionHub={() => handleOpenRevisionHub('physics')}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onSelectSubject={handleSelectSubject}
        onGoHome={handleGoHome}
        bookmarkedCount={totalBookmarkedCount}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* VIEW 1: Active Chapter View */}
        {currentChapter ? (
          <ChapterView
            chapter={currentChapter}
            onBack={() => {
              if (selectedSubject) {
                setSelectedChapterId(null);
              } else {
                handleGoHome();
              }
            }}
            onOpenUploadForChapter={handleOpenUploadForChapter}
            isBookmarked={bookmarkedChapterIds.includes(currentChapter.id)}
            onToggleBookmark={() => handleToggleBookmarkChapter(currentChapter.id)}
          />
        ) : selectedSubject ? (
          /* VIEW 2: Subject Portal (Physics, Chemistry, or Biology) */
          <SubjectPortal
            subject={selectedSubject}
            chapters={allChapters}
            onBack={handleGoHome}
            onSelectChapter={handleSelectChapter}
            onOpenRevisionHub={handleOpenRevisionHub}
            onOpenUploadForSubject={handleOpenUploadForSubject}
            currentBoard={currentBoard}
          />
        ) : (
          /* VIEW 3: Homepage (Class 10 Science Main Structure) */
          <div className="space-y-8">
            {/* 3 Subject Large Cards */}
            <HeroSubjectCards
              chapters={allChapters}
              onSelectSubject={handleSelectSubject}
              onSelectChapter={handleSelectChapter}
              currentBoard={currentBoard}
            />

            {/* Quick Revision Strip Banner (Light Blue & Ocean Gradient) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-600 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-sky-400/40">
                <div className="space-y-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant Board Exam Master Sheets</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Quick Revision Hub
                  </h2>
                  <p className="text-xs sm:text-sm text-sky-100 max-w-xl">
                    All Physics formulas, Chemistry chemical equations with colors, and Biology high-yield labeled diagrams in one searchable sheet.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                  <button
                    onClick={() => handleOpenRevisionHub('physics')}
                    className="px-4 py-2.5 bg-white text-sky-950 hover:bg-sky-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
                  >
                    ⚛️ Physics Formulas
                  </button>
                  <button
                    onClick={() => handleOpenRevisionHub('chemistry')}
                    className="px-4 py-2.5 bg-white text-teal-950 hover:bg-teal-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
                  >
                    🧪 Chemistry Reactions
                  </button>
                  <button
                    onClick={() => handleOpenRevisionHub('biology')}
                    className="px-4 py-2.5 bg-white text-indigo-950 hover:bg-indigo-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
                  >
                    🧬 Biology Diagrams
                  </button>
                </div>
              </div>
            </div>

            {/* Popular Resources & Student Notes */}
            <PopularResources
              uploadedResources={uploadedResources}
              onSelectChapter={handleSelectChapter}
              onOpenResource={setActiveResourceModal}
              bookmarkedIds={bookmarkedResourceIds}
              onToggleBookmark={handleToggleBookmarkResource}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-sky-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔬</span>
                <span className="font-bold text-lg text-slate-900">Class 10 Science</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Dedicated all-in-one NCERT science notes, formulas, reactions, diagrams, and board exam preparation portal for 10th Standard students.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-sky-900 uppercase tracking-wider mb-3 border-b border-sky-100 pb-1">⚛️ Physics (5 Chapters)</h4>
              <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                <li><button onClick={() => handleSelectChapter('light-reflection-refraction')} className="hover:underline hover:text-sky-600">Light – Reflection & Refraction</button></li>
                <li><button onClick={() => handleSelectChapter('human-eye-colourful-world')} className="hover:underline hover:text-sky-600">Human Eye & Colourful World</button></li>
                <li><button onClick={() => handleSelectChapter('electricity')} className="hover:underline hover:text-sky-600">Electricity</button></li>
                <li><button onClick={() => handleSelectChapter('magnetic-effects-electric-current')} className="hover:underline hover:text-sky-600">Magnetic Effects of Current</button></li>
                <li><button onClick={() => handleSelectChapter('sources-of-energy')} className="hover:underline hover:text-sky-600">Sources of Energy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-teal-900 uppercase tracking-wider mb-3 border-b border-teal-100 pb-1">🧪 Chemistry (5 Chapters)</h4>
              <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                <li><button onClick={() => handleSelectChapter('chemical-reactions-equations')} className="hover:underline hover:text-teal-600">Chemical Reactions & Equations</button></li>
                <li><button onClick={() => handleSelectChapter('acids-bases-salts')} className="hover:underline hover:text-teal-600">Acids, Bases and Salts</button></li>
                <li><button onClick={() => handleSelectChapter('metals-non-metals')} className="hover:underline hover:text-teal-600">Metals and Non-Metals</button></li>
                <li><button onClick={() => handleSelectChapter('carbon-and-its-compounds')} className="hover:underline hover:text-teal-600">Carbon and its Compounds</button></li>
                <li><button onClick={() => handleSelectChapter('periodic-classification-elements')} className="hover:underline hover:text-teal-600">Periodic Classification</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-3 border-b border-indigo-100 pb-1">🧬 Biology (6 Chapters)</h4>
              <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                <li><button onClick={() => handleSelectChapter('life-processes')} className="hover:underline hover:text-indigo-600">Life Processes (Heart, Nephron)</button></li>
                <li><button onClick={() => handleSelectChapter('control-coordination')} className="hover:underline hover:text-indigo-600">Control and Coordination</button></li>
                <li><button onClick={() => handleSelectChapter('how-do-organisms-reproduce')} className="hover:underline hover:text-indigo-600">How do Organisms Reproduce?</button></li>
                <li><button onClick={() => handleSelectChapter('heredity')} className="hover:underline hover:text-indigo-600">Heredity & Evolution</button></li>
                <li><button onClick={() => handleSelectChapter('our-environment')} className="hover:underline hover:text-indigo-600">Our Environment (10% Law)</button></li>
                <li><button onClick={() => handleSelectChapter('sustainable-management-natural-resources')} className="hover:underline hover:text-indigo-600">Management of Resources</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <p>© 2026 Class 10 Science Notes Platform • Aligned with CBSE & NCERT Syllabus.</p>
            <p className="flex items-center gap-1 text-slate-600 font-medium uppercase tracking-wider">
              <span>Made for Class 10 Board Exam Aspirants</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Global Modals & Drawers */}
      <QuickRevisionHub
        isOpen={isRevisionHubOpen}
        onClose={() => setIsRevisionHubOpen(false)}
        onSelectChapter={handleSelectChapter}
        initialTab={revisionHubTab}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectChapter={handleSelectChapter}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
        initialSubject={uploadPreset.subject}
        initialChapterId={uploadPreset.chapterId}
      />

      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedChapterIds={bookmarkedChapterIds}
        bookmarkedResourceIds={bookmarkedResourceIds}
        uploadedResources={uploadedResources}
        onSelectChapter={handleSelectChapter}
        onRemoveBookmarkChapter={handleToggleBookmarkChapter}
        onRemoveBookmarkResource={handleToggleBookmarkResource}
        onOpenResource={setActiveResourceModal}
      />

      <ResourceViewModal
        resource={activeResourceModal}
        onClose={() => setActiveResourceModal(null)}
        onSelectChapter={handleSelectChapter}
        isBookmarked={activeResourceModal ? bookmarkedResourceIds.includes(activeResourceModal.id) : false}
        onToggleBookmark={handleToggleBookmarkResource}
      />
    </div>
  );
};

export default App;

