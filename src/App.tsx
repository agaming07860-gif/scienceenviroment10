import React, { useState, useEffect, useMemo } from 'react';
import { SubjectId, Chapter, BoardType, UploadedResource } from './types';
import { allChapters, getChapterById, sampleUploadedResources } from './data/allChapters';
import { Navbar } from './components/Navbar';
import { HeroSubjectCards } from './components/HeroSubjectCards';
import { ChapterView } from './components/ChapterView';
import { SubjectPortal } from './components/SubjectPortal';
import { QuickRevisionHub } from './components/QuickRevisionHub';
import { UploadModal } from './components/UploadModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { ResourceViewModal } from './components/ResourceViewModal';
import { NCERTActivitiesHub } from './components/NCERTActivitiesHub';
import { DiagramsPackModal } from './components/DiagramsPackModal';
import { Sparkles, BookOpen, Layers, ShieldCheck, Heart, Award, Cloud, Wifi, FlaskConical, ArrowRight } from 'lucide-react';
import { subscribeToSharedNotes, viewCloudNote } from './lib/firebase';

export const App: React.FC = () => {
  // Navigation State
  const [currentBoard, setCurrentBoard] = useState<BoardType>(() => {
    return (localStorage.getItem('c10_board') as BoardType) || 'cbse';
  });
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [isActivitiesHubOpen, setIsActivitiesHubOpen] = useState(false);

  // Modals & Drawers State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [isRevisionHubOpen, setIsRevisionHubOpen] = useState(false);
  const [revisionHubTab, setRevisionHubTab] = useState<'physics' | 'chemistry' | 'biology'>('physics');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadPreset, setUploadPreset] = useState<{ subject: SubjectId; chapterId?: string }>({
    subject: 'physics',
  });
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [activeResourceModal, setActiveResourceModal] = useState<UploadedResource | null>(null);
  const [isDiagramsPackOpen, setIsDiagramsPackOpen] = useState(false);

  // Real-time Cloud Notes from Firestore
  const [cloudResources, setCloudResources] = useState<UploadedResource[]>([]);
  const [isCloudConnected, setIsCloudConnected] = useState<boolean>(true);

  // Local persistence cache fallback
  const [localUploadedResources, setLocalUploadedResources] = useState<UploadedResource[]>(() => {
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

  // Real-time Firestore Live Subscription: Anyone uploading notes makes them visible to everyone
  useEffect(() => {
    const unsubscribe = subscribeToSharedNotes(
      (notes) => {
        setCloudResources(notes);
        setIsCloudConnected(true);
      },
      (err) => {
        console.warn('Real-time listener warning:', err);
        setIsCloudConnected(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Merged uploaded resources: Cloud notes first, then local, deduplicated by id
  const allCombinedUploadedResources = useMemo(() => {
    const map = new Map<string, UploadedResource>();
    
    // 1. Add cloud resources
    cloudResources.forEach((res) => {
      map.set(res.id, res);
    });

    // 2. Add local resources if not already present
    localUploadedResources.forEach((res) => {
      if (!map.has(res.id)) {
        map.set(res.id, res);
      }
    });

    return Array.from(map.values());
  }, [cloudResources, localUploadedResources]);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('c10_board', currentBoard);
  }, [currentBoard]);

  useEffect(() => {
    localStorage.setItem('c10_uploaded_notes', JSON.stringify(localUploadedResources));
  }, [localUploadedResources]);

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
    setIsActivitiesHubOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subj: SubjectId) => {
    setSelectedSubject(subj);
    setSelectedChapterId(null);
    setIsActivitiesHubOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setIsActivitiesHubOpen(false);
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

  const handleOpenSearch = (initialQuery: string = '') => {
    setSearchInitialQuery(initialQuery);
    setIsSearchOpen(true);
  };

  const handleUploadSuccess = (newRes: UploadedResource, openImmediately: boolean = false) => {
    setLocalUploadedResources((prev) => [newRes, ...prev.filter((r) => r.id !== newRes.id)]);
    if (openImmediately) {
      setActiveResourceModal(newRes);
    }
  };

  const handleOpenResource = (res: UploadedResource) => {
    setActiveResourceModal(res);
    // Track view in Firestore
    viewCloudNote(res.id);
  };

  const handleOpenActivitiesHub = () => {
    setIsActivitiesHubOpen(true);
    setSelectedSubject(null);
    setSelectedChapterId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentChapter = selectedChapterId ? getChapterById(selectedChapterId) : null;
  const totalBookmarkedCount = bookmarkedChapterIds.length + bookmarkedResourceIds.length;

  return (
    <div className="min-h-screen bg-[#090E17] text-[#F8FAFC] flex flex-col font-sans relative selection:bg-[#3B82F6] selection:text-white">
      {/* Main Foreground Content Layer */}
      <div className="relative flex flex-col min-h-screen">
        {/* Top Sticky Navbar */}
        <Navbar
          currentBoard={currentBoard}
          onSelectBoard={setCurrentBoard}
          onOpenSearch={() => handleOpenSearch('')}
          onOpenUpload={() => {
            setUploadPreset({ subject: 'physics' });
            setIsUploadOpen(true);
          }}
          onOpenRevisionHub={() => handleOpenRevisionHub('physics')}
          onOpenActivitiesHub={handleOpenActivitiesHub}
          onOpenDiagramsPack={() => setIsDiagramsPackOpen(true)}
          onOpenBookmarks={() => setIsBookmarksOpen(true)}
          onSelectSubject={handleSelectSubject}
          onSelectChapter={handleSelectChapter}
          onGoHome={handleGoHome}
          bookmarkedCount={totalBookmarkedCount}
          activeSubject={selectedSubject}
          isActivitiesHubOpen={isActivitiesHubOpen}
        />

      {/* Main Content Area */}
      <main className="flex-1 pb-28 sm:pb-24 md:pb-16">
        {/* VIEW: All NCERT Practical Activities Hub (Sequence-Wise) */}
        {isActivitiesHubOpen ? (
          <NCERTActivitiesHub
            onBackToHome={handleGoHome}
            onSelectChapter={handleSelectChapter}
          />
        ) : currentChapter ? (
          /* VIEW 1: Active Chapter View */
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
            uploadedResources={allCombinedUploadedResources}
            onOpenResource={handleOpenResource}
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
              onOpenSearch={handleOpenSearch}
              onOpenRevisionHub={handleOpenRevisionHub}
              onOpenDiagramsPack={() => setIsDiagramsPackOpen(true)}
            />

            {/* Quick Revision Strip Banner */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#111C2D]/90 backdrop-blur-md text-white border-2 border-[#273852] hover:border-[#38BDF8]/40 transition-colors rounded-none p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
                <div className="space-y-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[#F4C542] text-[10px] font-bold uppercase tracking-widest text-[#F4C542]">
                    <Sparkles className="w-3 h-3" />
                    <span>Instant Board Exam Master Sheets</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                    Quick Revision Hub
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                    All formulas, chemical reactions with colors, and high-yield labeled diagrams in one searchable sheet.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                  <button
                    onClick={() => handleOpenRevisionHub('physics')}
                    className="px-4 py-2.5 bg-[#19263E]/90 hover:bg-[#273852] border border-[#273852] text-[#F8FAFC] text-xs font-bold uppercase tracking-wider rounded-none transition-all"
                  >
                    ⚛️ Formulas
                  </button>
                  <button
                    onClick={() => handleOpenRevisionHub('chemistry')}
                    className="px-4 py-2.5 bg-[#19263E]/90 hover:bg-[#273852] border border-[#273852] text-[#F8FAFC] text-xs font-bold uppercase tracking-wider rounded-none transition-all"
                  >
                    🧪 Reactions
                  </button>
                  <button
                    onClick={() => handleOpenRevisionHub('biology')}
                    className="px-4 py-2.5 bg-[#19263E]/90 hover:bg-[#273852] border border-[#273852] text-[#F8FAFC] text-xs font-bold uppercase tracking-wider rounded-none transition-all"
                  >
                    🧬 Diagrams
                  </button>
                </div>
              </div>
            </div>

            {/* NCERT Practical Activities Sequence Banner */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#111C2D]/90 backdrop-blur-md border-2 border-yellow-500/40 hover:border-yellow-500/70 transition-colors p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
                <div className="space-y-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-yellow-500 text-[10px] font-bold uppercase tracking-widest text-yellow-300 bg-yellow-950/30">
                    <FlaskConical className="w-3 h-3 text-yellow-400" />
                    <span>Official CBSE / NCERT Practical Syllabus</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                    NCERT Practical Activities (Sequence-Wise)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                    Full practical laboratory activities from Chapter 1 to Chapter 16 arranged in sequence with step-by-step procedure, observations, balanced equations & board viva questions.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsActivitiesHubOpen(true);
                    setSelectedSubject(null);
                    setSelectedChapterId(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-3 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shrink-0 shadow-md"
                >
                  <FlaskConical className="w-4 h-4 text-yellow-300" />
                  <span>Open Activities Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-[#19263E] border-t-2 border-[#273852]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔬</span>
                <span className="font-extrabold tracking-tight text-xl text-[#F8FAFC]">Class 10 Science</span>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-1.5 py-0.5">
                  ARSHAD
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Dedicated all-in-one NCERT science notes, formulas, reactions, diagrams, and board exam preparation portal for 10th Standard students.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  onClick={handleOpenActivitiesHub}
                  className="text-[11px] font-bold text-yellow-300 hover:underline"
                >
                  🧪 Practical Activities
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-[#F8FAFC] uppercase tracking-widest mb-3 border-b border-[#273852] pb-1">⚛️ Physics (5 Chapters)</h4>
              <ul className="space-y-1.5 text-xs text-slate-300 font-medium">
                <li><button onClick={() => handleSelectChapter('light-reflection-refraction')} className="hover:underline hover:text-[#F8FAFC]">Light – Reflection & Refraction</button></li>
                <li><button onClick={() => handleSelectChapter('human-eye-colourful-world')} className="hover:underline hover:text-[#F8FAFC]">Human Eye & Colourful World</button></li>
                <li><button onClick={() => handleSelectChapter('electricity')} className="hover:underline hover:text-[#F8FAFC]">Electricity</button></li>
                <li><button onClick={() => handleSelectChapter('magnetic-effects-electric-current')} className="hover:underline hover:text-[#F8FAFC]">Magnetic Effects of Current</button></li>
                <li><button onClick={() => handleSelectChapter('sources-of-energy')} className="hover:underline hover:text-[#F8FAFC]">Sources of Energy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-[#F8FAFC] uppercase tracking-widest mb-3 border-b border-[#273852] pb-1">🧪 Chemistry (5 Chapters)</h4>
              <ul className="space-y-1.5 text-xs text-slate-300 font-medium">
                <li><button onClick={() => handleSelectChapter('chemical-reactions-equations')} className="hover:underline hover:text-[#F8FAFC]">Chemical Reactions & Equations</button></li>
                <li><button onClick={() => handleSelectChapter('acids-bases-salts')} className="hover:underline hover:text-[#F8FAFC]">Acids, Bases and Salts</button></li>
                <li><button onClick={() => handleSelectChapter('metals-non-metals')} className="hover:underline hover:text-[#F8FAFC]">Metals and Non-Metals</button></li>
                <li><button onClick={() => handleSelectChapter('carbon-and-its-compounds')} className="hover:underline hover:text-[#F8FAFC]">Carbon and its Compounds</button></li>
                <li><button onClick={() => handleSelectChapter('periodic-classification-elements')} className="hover:underline hover:text-[#F8FAFC]">Periodic Classification</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-[#F8FAFC] uppercase tracking-widest mb-3 border-b border-[#273852] pb-1">🧬 Biology (6 Chapters)</h4>
              <ul className="space-y-1.5 text-xs text-slate-300 font-medium">
                <li><button onClick={() => handleSelectChapter('life-processes')} className="hover:underline hover:text-[#F8FAFC]">Life Processes (Heart, Nephron)</button></li>
                <li><button onClick={() => handleSelectChapter('control-coordination')} className="hover:underline hover:text-[#F8FAFC]">Control and Coordination</button></li>
                <li><button onClick={() => handleSelectChapter('how-do-organisms-reproduce')} className="hover:underline hover:text-[#F8FAFC]">How do Organisms Reproduce?</button></li>
                <li><button onClick={() => handleSelectChapter('heredity')} className="hover:underline hover:text-[#F8FAFC]">Heredity & Evolution</button></li>
                <li><button onClick={() => handleSelectChapter('our-environment')} className="hover:underline hover:text-[#F8FAFC]">Our Environment (10% Law)</button></li>
                <li><button onClick={() => handleSelectChapter('sustainable-management-natural-resources')} className="hover:underline hover:text-[#F8FAFC]">Management of Resources</button></li>
              </ul>
            </div>
          </div>

          {/* Pradhan Mantri Schools for Rising India Official Recognition Card */}
          <div className="mt-8 pt-6 border-t border-[#273852] flex flex-col md:flex-row items-center justify-between gap-5 bg-[#0C1524]/90 border border-[#273852] p-4 sm:p-6 mb-6">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#070B16] border border-[#2E486D] p-1 shrink-0 flex items-center justify-center shadow-md">
                <img
                  src="/pm_shri_logo.png"
                  alt="Pradhan Mantri Schools for Rising India Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/pm_shri_logo.svg';
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#FF9933]/20 text-[#FFA726] border border-[#FF9933]/50">
                    PM SHRI SCHOOL
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                    KV Andrews Ganj
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-[#F8FAFC] leading-tight">
                  Pradhan Mantri Schools
                </h3>
                <h4 className="text-sm sm:text-base font-bold text-[#38BDF8]">
                  for Rising India
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xl">
                  Kendriya Vidyalaya Andrews Ganj is an accredited PM SHRI model school under the Ministry of Education, Government of India, delivering 21st-century holistic science education aligned with NEP 2020.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-bold text-slate-200">Ministry of Education</p>
                <p className="text-[10px] text-slate-400">Government of India</p>
              </div>
              <img
                src="/kvs_andrews_ganj_logo.svg"
                alt="KV Andrews Ganj"
                className="w-12 h-10 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-[#273852] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <p>© 2026 Class 10 Science Notes • Arshad Edition • Aligned with CBSE & NCERT Syllabus.</p>
            <p className="flex items-center gap-1 text-slate-400 font-medium uppercase tracking-wider">
              <span>Made for Class 10 Board Exam Aspirants</span>
            </p>
          </div>
        </div>
      </footer>
      </div>

      {/* Global Modals & Drawers */}
      <QuickRevisionHub
        isOpen={isRevisionHubOpen}
        onClose={() => setIsRevisionHubOpen(false)}
        onSelectChapter={handleSelectChapter}
        initialTab={revisionHubTab}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => {
          setIsSearchOpen(false);
          setSearchInitialQuery('');
        }}
        onSelectChapter={handleSelectChapter}
        initialQuery={searchInitialQuery}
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
        uploadedResources={allCombinedUploadedResources}
        onSelectChapter={handleSelectChapter}
        onRemoveBookmarkChapter={handleToggleBookmarkChapter}
        onRemoveBookmarkResource={handleToggleBookmarkResource}
        onOpenResource={handleOpenResource}
      />

      <ResourceViewModal
        resource={activeResourceModal}
        onClose={() => setActiveResourceModal(null)}
        onSelectChapter={handleSelectChapter}
        isBookmarked={activeResourceModal ? bookmarkedResourceIds.includes(activeResourceModal.id) : false}
        onToggleBookmark={handleToggleBookmarkResource}
      />

      {/* Class 10 Science Activity Diagrams & Figures Pack ZIP Modal */}
      <DiagramsPackModal
        isOpen={isDiagramsPackOpen}
        onClose={() => setIsDiagramsPackOpen(false)}
        onSelectChapter={handleSelectChapter}
      />
    </div>
  );
};

export default App;

