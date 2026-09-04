import React, { useState, useMemo } from 'react';
import {
  FlaskConical,
  Search,
  BookOpen,
  ArrowRight,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  AlertTriangle,
  FileSpreadsheet,
  Printer,
  Sparkles,
  ArrowLeft,
  FileText,
  Maximize2,
  Download,
  FileArchive,
  Layers,
  Filter,
  X,
} from 'lucide-react';
import { NCERTActivity, SubjectId } from '../types';
import { allNCERTActivities } from '../data/ncertActivities';
import { getChaptersInSequence, subjectMetadata } from '../data/allChapters';
import { BookPrintActivityCard } from './BookPrintActivityCard';
import { ActivityFullScreenModal } from './ActivityFullScreenModal';
import { DiagramsPackModal } from './DiagramsPackModal';

interface NCERTActivitiesHubProps {
  onBackToHome: () => void;
  onSelectChapter: (chapterId: string) => void;
}

export const NCERTActivitiesHub: React.FC<NCERTActivitiesHubProps> = ({
  onBackToHome,
  onSelectChapter,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'book' | 'compact'>('book');
  const [expandedAnswers, setExpandedAnswers] = useState<Record<string, boolean>>({});
  const [copiedActivityId, setCopiedActivityId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [fullScreenActivity, setFullScreenActivity] = useState<NCERTActivity | null>(null);
  const [isDiagramsPackOpen, setIsDiagramsPackOpen] = useState(false);

  // Chapters in sequence
  const chaptersInSequence = useMemo(() => getChaptersInSequence(), []);

  // Precompute activity counts per chapter across all activities
  const chapterActivityCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allNCERTActivities.forEach((act) => {
      counts[act.chapterId] = (counts[act.chapterId] || 0) + 1;
    });
    return counts;
  }, []);

  // Chapters that actually contain NCERT activities in sequence order
  const availableChapters = useMemo(() => {
    return chaptersInSequence.filter((ch) => (chapterActivityCounts[ch.id] || 0) > 0);
  }, [chaptersInSequence, chapterActivityCounts]);

  // Filtered activities with intelligent query matching
  const filteredActivities = useMemo(() => {
    return allNCERTActivities.filter((act) => {
      // Subject filter
      if (selectedSubject !== 'all' && act.subject !== selectedSubject) {
        return false;
      }
      // Chapter filter (if active)
      if (selectedChapterId !== 'all' && act.chapterId !== selectedChapterId) {
        return false;
      }
      // Search query - supports chapter numbers, chapter names, activity numbers, apparatus, and practical keywords
      if (searchQuery.trim()) {
        const rawQ = searchQuery.toLowerCase().trim();
        const q = rawQ.replace(/\s+/g, ' ');

        // Check if query is a chapter reference (e.g. "1", "ch 1", "ch1", "chapter 1", "ch 01")
        const isPureNumber = /^\d+$/.test(q);
        const numVal = isPureNumber ? parseInt(q, 10) : null;
        const chNumStr = String(act.chapterNumber);

        const matchesChapterNumber =
          (numVal !== null && act.chapterNumber === numVal) ||
          q === `ch ${chNumStr}` ||
          q === `ch${chNumStr}` ||
          q === `ch-${chNumStr}` ||
          q === `chapter ${chNumStr}` ||
          q === `chapter${chNumStr}` ||
          q === `chapter-${chNumStr}` ||
          q === `class 10 ch ${chNumStr}` ||
          q === `class 10 chapter ${chNumStr}` ||
          (q.startsWith('ch ') && q.slice(3).trim() === chNumStr) ||
          (q.startsWith('ch') && q.slice(2).trim() === chNumStr) ||
          (q.startsWith('chapter ') && q.slice(8).trim() === chNumStr) ||
          (q.startsWith('chapter') && q.slice(7).trim() === chNumStr) ||
          q.includes(`chapter ${chNumStr}`) ||
          q.includes(`ch ${chNumStr}`);

        if (matchesChapterNumber) return true;

        // Check if query is contained in chapter title directly (e.g. "chemical reactions", "acids", "metals", "light", "electricity")
        if (act.chapterTitle.toLowerCase().includes(q)) return true;

        // Activity number match (e.g. "1.1", "activity 1.1", "act 1.1", "act. 1.1", "11.1")
        const actNumOnly = act.activityNumber.toLowerCase().replace(/^(activity|act\.?)\s*/i, '').trim();
        const queryActNum = q.replace(/^(activity|act\.?)\s*/i, '').trim();

        if (
          act.activityNumber.toLowerCase().includes(q) ||
          actNumOnly === queryActNum ||
          actNumOnly.startsWith(queryActNum) ||
          (queryActNum.length > 0 && actNumOnly.split('.')[0] === queryActNum)
        ) {
          return true;
        }

        // Multi-word and token matching across full activity content
        const searchWords = q.split(' ').filter((w) => w.length > 0);
        const searchableContent = [
          act.title,
          act.chapterTitle,
          act.activityNumber,
          act.subject,
          act.objective,
          act.observation,
          act.conclusionAndInference,
          act.chemicalEquationOrFormula || '',
          ...act.materialsRequired,
          ...act.procedure,
          ...act.precautions,
          ...act.boardQuestionsAndViva.map((v) => `${v.question} ${v.answer}`),
        ]
          .join(' ')
          .toLowerCase();

        return searchWords.every((word) => searchableContent.includes(word));
      }
      return true;
    });
  }, [selectedSubject, selectedChapterId, searchQuery]);

  // Group activities chapter-wise in sequential order, strictly sorted numerically by activity number
  const groupedByChapter = useMemo(() => {
    const map = new Map<string, { chapter: (typeof chaptersInSequence)[0]; activities: NCERTActivity[] }>();

    chaptersInSequence.forEach((ch) => {
      map.set(ch.id, { chapter: ch, activities: [] });
    });

    filteredActivities.forEach((act) => {
      const entry = map.get(act.chapterId);
      if (entry) {
        entry.activities.push(act);
      }
    });

    // Ensure activities inside each chapter are strictly ordered numerically by activity decimal
    map.forEach((item) => {
      item.activities.sort((a, b) => {
        const numA = parseFloat(a.activityNumber.replace(/[^0-9.]/g, '')) || 0;
        const numB = parseFloat(b.activityNumber.replace(/[^0-9.]/g, '')) || 0;
        return numA - numB;
      });
    });

    // Return only chapters that have matching activities
    return Array.from(map.values()).filter((item) => item.activities.length > 0);
  }, [chaptersInSequence, filteredActivities]);

  // Smooth scroll helper to jump directly to any chapter section
  const scrollToChapter = (chapterId: string) => {
    if (selectedChapterId !== 'all' && selectedChapterId !== chapterId) {
      setSelectedChapterId(chapterId);
    }
    setTimeout(() => {
      const el = document.getElementById(`chapter-section-${chapterId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  // Full Screen Activity Navigation
  const fullScreenIndex = fullScreenActivity
    ? filteredActivities.findIndex((a) => a.id === fullScreenActivity.id)
    : -1;
  const hasNextFullScreen = fullScreenIndex >= 0 && fullScreenIndex < filteredActivities.length - 1;
  const hasPrevFullScreen = fullScreenIndex > 0;

  const handleNextFullScreen = () => {
    if (hasNextFullScreen) {
      setFullScreenActivity(filteredActivities[fullScreenIndex + 1]);
    }
  };

  const handlePrevFullScreen = () => {
    if (hasPrevFullScreen) {
      setFullScreenActivity(filteredActivities[fullScreenIndex - 1]);
    }
  };

  const toggleAnswer = (key: string) => {
    setExpandedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyActivityText = async (act: NCERTActivity) => {
    let text = `=========================================\n`;
    text += `${act.activityNumber}: ${act.title}\n`;
    text += `Chapter: ${act.chapterTitle} (Class 10 ${act.subject.toUpperCase()})\n`;
    text += `=========================================\n\n`;
    text += `OBJECTIVE / AIM:\n${act.objective}\n\n`;
    text += `MATERIALS REQUIRED:\n${act.materialsRequired.map((m) => `- ${m}`).join('\n')}\n\n`;
    text += `PROCEDURE:\n${act.procedure.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n`;
    text += `OBSERVATION:\n${act.observation}\n\n`;
    if (act.chemicalEquationOrFormula) {
      text += `CHEMICAL EQUATION / FORMULA:\n${act.chemicalEquationOrFormula}\n\n`;
    }
    text += `CONCLUSION & INFERENCE:\n${act.conclusionAndInference}\n\n`;
    if (act.boardQuestionsAndViva.length > 0) {
      text += `HIGH-YIELD BOARD VIVA & PYQs:\n`;
      act.boardQuestionsAndViva.forEach((v, i) => {
        text += `Q${i + 1}: ${v.question}\nA${i + 1}: ${v.answer}\n\n`;
      });
    }
    if (act.precautions && act.precautions.length > 0) {
      text += `PRECAUTIONS:\n${act.precautions.map((p) => `* ${p}`).join('\n')}\n`;
    }

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedActivityId(act.id);
      setTimeout(() => setCopiedActivityId(null), 2500);
    } catch {
      // ignore error
    }
  };

  const copyAllVisibleActivities = async () => {
    let doc = `# CBSE Class 10 Science - All NCERT Activities (Chapter Sequence-Wise)\n`;
    doc += `Total Activities Included: ${filteredActivities.length}\n`;
    doc += `Generated from ScienceWallah Master Revision Suite\n`;
    doc += `=================================================================\n\n`;

    groupedByChapter.forEach(({ chapter, activities }) => {
      doc += `\n#################################################################\n`;
      doc += `CHAPTER ${chapter.chapterNumber}: ${chapter.title.toUpperCase()} [${chapter.subject.toUpperCase()}]\n`;
      doc += `Total Chapter Activities: ${activities.length}\n`;
      doc += `#################################################################\n\n`;

      activities.forEach((act) => {
        doc += `--- ${act.activityNumber}: ${act.title} ---\n`;
        doc += `AIM: ${act.objective}\n`;
        doc += `MATERIALS: ${act.materialsRequired.join(', ')}\n`;
        doc += `OBSERVATION: ${act.observation}\n`;
        if (act.chemicalEquationOrFormula) {
          doc += `EQUATION/FORMULA:\n${act.chemicalEquationOrFormula}\n`;
        }
        doc += `INFERENCE: ${act.conclusionAndInference}\n`;
        if (act.boardQuestionsAndViva.length > 0) {
          doc += `BOARD QUESTIONS & VIVA:\n`;
          act.boardQuestionsAndViva.forEach((v) => {
            doc += `  • Q: ${v.question}\n    A: ${v.answer}\n`;
          });
        }
        doc += `\n`;
      });
    });

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(doc);
      } else {
        const ta = document.createElement('textarea');
        ta.value = doc;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 3000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-w-0 flex-1 bg-[#090E17] text-[#F8FAFC]">
      {/* Top Header Banner */}
      <div className="bg-[#111C2D] border-b-2 border-[#273852] shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                onClick={onBackToHome}
                className="p-1.5 sm:p-2 bg-[#090E17] hover:bg-[#19263E] border border-[#273852] text-[#94A3B8] hover:text-white transition-colors shrink-0"
                title="Back to All Notes"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="p-1 bg-[#3B82F6]/20 border border-[#3B82F6] text-[#3B82F6]">
                    <FlaskConical className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
                    NCERT Activities Lab
                  </h1>
                  <span className="px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                    Chapter Wise • All 13 Chapters
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#94A3B8] mt-0.5 line-clamp-1 sm:line-clamp-none">
                  All 50 official NCERT practical activities arranged chapter-by-chapter with observations, equations & viva.
                </p>
              </div>
            </div>

            {/* Top Right Action Controls */}
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap no-print">
              {/* View Mode Switcher */}
              <div className="flex items-center bg-[#090E17] border border-[#273852] p-0.5">
                <button
                  onClick={() => setViewMode('book')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold transition-colors ${
                    viewMode === 'book'
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                  title="Detailed Book Print Layout"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Book Print View</span>
                  <span className="sm:hidden">Book</span>
                </button>
                <button
                  onClick={() => setViewMode('compact')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold transition-colors ${
                    viewMode === 'compact'
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                  title="Compact Cards Layout"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Compact Cards</span>
                  <span className="sm:hidden">Cards</span>
                </button>
              </div>

              {/* Copy All Visible */}
              <button
                onClick={copyAllVisibleActivities}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#090E17] hover:bg-[#19263E] border border-[#273852] text-xs font-bold text-[#94A3B8] hover:text-white transition-colors"
                title="Copy all currently filtered activities to clipboard"
              >
                {copiedAll ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copied All!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="hidden lg:inline">Copy All</span>
                  </>
                )}
              </button>

              {/* Print Manual */}
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#090E17] hover:bg-[#19263E] border border-[#273852] text-xs font-bold text-[#94A3B8] hover:text-white transition-colors"
                title="Print current activities manual"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Print Manual</span>
              </button>
            </div>
          </div>

          {/* Activity Diagrams & Figures Pack Download Callout Banner */}
          <div className="mt-4 p-3 sm:p-4 bg-[#111C2D] border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md no-print">
            <div className="flex items-start gap-2.5">
              <div className="p-2 bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                <FileArchive className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    Class 10 Science Activity Diagrams & Figures Pack (.ZIP in PNG)
                  </h3>
                  <span className="text-[10px] font-bold uppercase bg-amber-500 text-slate-950 px-1.5 py-0.2">
                    Complete Pack
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                  Download all 22 experimental activity apparatus setups, anatomical figures & ray optics diagrams in 1000×700 PNG format (937 KB ZIP).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={() => setIsDiagramsPackOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Open Pack / Download</span>
              </button>
            </div>
          </div>

          {/* Search Bar & Primary Filters */}
          <div className="mt-4 pt-3 border-t border-[#273852] flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {/* Live Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (val.trim() && selectedChapterId !== 'all') {
                    setSelectedChapterId('all');
                  }
                }}
                placeholder="Search by chapter ('Ch 1', 'Acids'), activity ('Activity 1.1', '11.1'), or topic ('Magnesium', 'Ohm's Law')..."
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

            {/* Chapter Dropdown Selector */}
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="chapter-select" className="text-xs font-bold text-[#94A3B8] uppercase tracking-wider shrink-0 flex items-center gap-1">
                <Filter className="w-3 h-3 text-[#3B82F6]" />
                <span className="hidden sm:inline">Chapter:</span>
              </label>
              <select
                id="chapter-select"
                value={selectedChapterId}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedChapterId(val);
                  if (val !== 'all') {
                    scrollToChapter(val);
                  }
                }}
                className="bg-[#090E17] text-[#F8FAFC] border border-[#273852] px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#3B82F6] cursor-pointer"
              >
                <option value="all">
                  All Chapters ({availableChapters.length} Chapters • {allNCERTActivities.length} Activities)
                </option>
                {availableChapters
                  .filter((ch) => selectedSubject === 'all' || ch.subject === selectedSubject)
                  .map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Ch {ch.chapterNumber}: {ch.title} ({chapterActivityCounts[ch.id] || 0} activities)
                    </option>
                  ))}
              </select>
            </div>

            {/* Subject Filters */}
            <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto pb-1 lg:pb-0 no-scrollbar touch-pan-x">
              <button
                onClick={() => {
                  setSelectedSubject('all');
                }}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-colors ${
                  selectedSubject === 'all'
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                    : 'bg-[#090E17] text-[#94A3B8] hover:text-white border-[#273852]'
                }`}
              >
                All Subjects
              </button>
              {(['chemistry', 'biology', 'physics'] as SubjectId[]).map((sub) => {
                const subMeta = subjectMetadata[sub];
                const isSel = selectedSubject === sub;
                return (
                  <button
                    key={sub}
                    onClick={() => {
                      setSelectedSubject(sub);
                    }}
                    className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-colors flex items-center gap-1 ${
                      isSel
                        ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                        : 'bg-[#090E17] text-[#94A3B8] hover:text-white border-[#273852]'
                    }`}
                  >
                    <span>{subMeta.icon}</span>
                    <span>{subMeta.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Chapter Jump & Filter Strip */}
          <div className="mt-3 pt-2.5 border-t border-[#273852]/70 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar touch-pan-x">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] mr-1 shrink-0 flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#3B82F6]" />
              <span>Jump To:</span>
            </span>

            <button
              onClick={() => {
                setSelectedChapterId('all');
              }}
              className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider border shrink-0 transition-colors ${
                selectedChapterId === 'all'
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                  : 'bg-[#090E17] text-[#94A3B8] hover:text-white border-[#273852]'
              }`}
            >
              All Chapters ({filteredActivities.length})
            </button>

            {availableChapters
              .filter((ch) => selectedSubject === 'all' || ch.subject === selectedSubject)
              .map((ch) => {
                const isSelected = selectedChapterId === ch.id;
                const count = chapterActivityCounts[ch.id] || 0;
                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedChapterId('all');
                      } else {
                        scrollToChapter(ch.id);
                      }
                    }}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider border shrink-0 transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                        : 'bg-[#090E17] text-[#94A3B8] hover:text-white border-[#273852]'
                    }`}
                    title={`Chapter ${ch.chapterNumber}: ${ch.title} (${count} activities)`}
                  >
                    <span>Ch {ch.chapterNumber}</span>
                    <span
                      className={`px-1 py-0.2 text-[9px] font-mono ${
                        isSelected ? 'bg-white/20 text-white font-black' : 'bg-[#19263E] text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* Popular Search Suggestions (shown when search is empty) */}
          {!searchQuery.trim() && (
            <div className="mt-2.5 flex items-center gap-1.5 flex-wrap text-xs no-print">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] shrink-0">
                Popular Searches:
              </span>
              {[
                { label: 'Ch 1 Chemical Reactions', query: 'Ch 1' },
                { label: 'Ch 2 Acids & Bases', query: 'Ch 2' },
                { label: 'Ch 9 Light', query: 'Light' },
                { label: 'Ch 11 Electricity', query: 'Electricity' },
                { label: 'Activity 1.1 (Magnesium)', query: 'Activity 1.1' },
                { label: 'Activity 1.7 (Electrolysis)', query: 'Electrolysis' },
                { label: 'Activity 2.1 (Acids + Metal)', query: 'Activity 2.1' },
                { label: "Ohm's Law", query: "Ohm's Law" },
                { label: 'Refraction through Prism', query: 'Prism' },
                { label: 'Stomata / Leaf', query: 'Stomata' },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => setSearchQuery(item.query)}
                  className="px-2 py-0.5 text-[10px] bg-[#090E17] hover:bg-[#19263E] text-slate-300 hover:text-white border border-[#273852] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Active Search Results Breakdown by Chapter */}
          {searchQuery.trim() && (
            <div className="mt-3 bg-[#111C2D] border-2 border-[#3B82F6]/50 p-3 sm:p-3.5 space-y-2.5 no-print shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Search className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span className="text-xs text-slate-200">
                    Search results for <span className="text-white font-black bg-[#090E17] px-1.5 py-0.5 border border-[#273852]">&quot;{searchQuery}&quot;</span>:
                  </span>
                  <span className="px-2 py-0.5 bg-[#3B82F6] text-white font-mono font-black text-xs">
                    {filteredActivities.length} {filteredActivities.length === 1 ? 'activity' : 'activities'}
                  </span>
                  <span className="text-xs text-[#94A3B8]">
                    arranged across {groupedByChapter.length} {groupedByChapter.length === 1 ? 'chapter' : 'chapters'}
                  </span>
                </div>

                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-amber-400 hover:text-amber-300 font-bold uppercase tracking-wider underline self-start sm:self-auto"
                >
                  Clear Search
                </button>
              </div>

              {/* Clickable Chapter Result Quick-Jump Badges */}
              {groupedByChapter.length > 0 && (
                <div className="pt-2 border-t border-[#273852] flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] mr-1 shrink-0">
                    Jump to Matching Chapter:
                  </span>
                  {groupedByChapter.map(({ chapter, activities }) => (
                    <button
                      key={chapter.id}
                      onClick={() => scrollToChapter(chapter.id)}
                      className="px-2.5 py-1 text-[11px] font-bold bg-[#090E17] hover:bg-[#19263E] text-slate-200 hover:text-white border border-[#273852] hover:border-[#3B82F6] transition-colors flex items-center gap-1.5"
                      title={`Jump to Chapter ${chapter.chapterNumber}: ${chapter.title}`}
                    >
                      <span>Ch {chapter.chapterNumber}: {chapter.title}</span>
                      <span className="px-1.5 py-0.2 text-[9px] font-mono bg-[#3B82F6] text-white font-bold">
                        {activities.length}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Single Chapter Filter Active Banner (when not searching) */}
          {!searchQuery.trim() && selectedChapterId !== 'all' && (
            <div className="mt-3 flex items-center justify-between bg-[#111C2D] border border-[#3B82F6]/40 px-3.5 py-2 text-xs no-print">
              <div className="flex items-center gap-2">
                <span className="text-[#94A3B8]">
                  Filtered to:
                </span>
                <span className="text-white font-bold">
                  Chapter {chaptersInSequence.find((c) => c.id === selectedChapterId)?.chapterNumber}: {chaptersInSequence.find((c) => c.id === selectedChapterId)?.title}
                </span>
                <span className="px-2 py-0.5 bg-[#3B82F6] text-white font-mono font-bold text-[11px]">
                  {filteredActivities.length} activities
                </span>
              </div>
              <button
                onClick={() => setSelectedChapterId('all')}
                className="text-[11px] text-amber-400 hover:text-amber-300 font-bold uppercase tracking-wider transition-colors underline"
              >
                Show All Chapters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-16 bg-[#111C2D] border-2 border-[#273852] p-8">
            <FlaskConical className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
            <h3 className="text-base font-bold uppercase tracking-wider text-[#F8FAFC]">
              No NCERT Activities Found
            </h3>
            <p className="text-xs text-[#94A3B8] mt-1 max-w-md mx-auto">
              No practical activities matched your search query &quot;{searchQuery}&quot;. Try searching by chapter like &quot;Ch 1&quot;, &quot;Ch 2&quot;, &quot;Chemical Reactions&quot;, &quot;Acids&quot;, or by activity like &quot;Activity 1.1&quot;, &quot;Magnesium&quot;, or &quot;Ohm&apos;s Law&quot;.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('all');
                setSelectedChapterId('all');
              }}
              className="mt-4 px-4 py-2 bg-[#3B82F6] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedByChapter.map(({ chapter, activities }) => {
              const meta = subjectMetadata[chapter.subject];

              return (
                <section
                  key={chapter.id}
                  id={`chapter-section-${chapter.id}`}
                  className="scroll-mt-40 space-y-6"
                >
                  {/* Chapter Section Header Banner */}
                  <div className="bg-[#111C2D] border-2 border-[#273852] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#090E17] border border-[#273852] flex items-center justify-center text-lg font-black text-[#F8FAFC]">
                        {chapter.chapterNumber}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-[#19263E] text-white border border-[#273852]">
                            {meta.icon} Chapter {chapter.chapterNumber} • {meta.name}
                          </span>
                          {searchQuery.trim() ? (
                            <span className="text-[10px] text-emerald-300 font-bold uppercase bg-emerald-950/50 border border-emerald-500/50 px-2 py-0.5 flex items-center gap-1">
                              <Search className="w-2.5 h-2.5" />
                              <span>{activities.length} {activities.length === 1 ? 'Activity' : 'Activities'} matching &quot;{searchQuery}&quot;</span>
                            </span>
                          ) : (
                            <span className="text-[10px] text-yellow-300 font-bold uppercase bg-yellow-950/40 border border-yellow-500/40 px-2 py-0.5">
                              {activities.length} Official NCERT {activities.length === 1 ? 'Activity' : 'Activities'}
                            </span>
                          )}
                        </div>
                        <h2 className="text-base sm:text-lg font-black uppercase tracking-wide text-[#F8FAFC] mt-1">
                          {chapter.title}
                        </h2>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectChapter(chapter.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider self-start sm:self-auto transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Open Full Chapter Notes</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Activities List for this Chapter */}
                  {viewMode === 'book' ? (
                    <div className="space-y-6">
                      {activities.map((act) => (
                        <BookPrintActivityCard
                          key={act.id}
                          activity={act}
                          chapterTitle={chapter.title}
                          chapterNumber={chapter.chapterNumber}
                          subject={subjectMetadata[chapter.subject]?.name}
                          onOpenFullScreen={(selectedAct) => setFullScreenActivity(selectedAct)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6">
                      {activities.map((act) => {
                        const isCopied = copiedActivityId === act.id;

                        return (
                          <div
                            key={act.id}
                            id={act.id}
                            className="bg-[#111C2D] border-2 border-[#273852] hover:border-[#3B82F6] transition-all shadow-md group"
                          >
                            {/* Card Header Bar - Click to Open Full Screen */}
                            <div
                              onClick={() => setFullScreenActivity(act)}
                              className="bg-[#19263E] hover:bg-[#203150] border-b border-[#273852] px-4 py-3 flex flex-wrap items-center justify-between gap-3 cursor-pointer transition-colors"
                              title="Click to view this activity in Full Screen"
                            >
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <span className="px-2.5 py-1 bg-[#3B82F6] text-white text-xs font-mono font-black uppercase tracking-wider">
                                  {act.activityNumber}
                                </span>
                                <span className="px-2 py-0.5 bg-[#090E17] text-[#94A3B8] text-[10px] font-bold uppercase border border-[#273852]">
                                  Ch {chapter.chapterNumber}
                                </span>
                                <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] group-hover:text-blue-300 transition-colors">
                                  {act.title}
                                </h3>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFullScreenActivity(act);
                                  }}
                                  className="flex items-center gap-1.5 px-2.5 py-1 bg-[#3B82F6] hover:bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider transition-colors shadow-xs"
                                  title="View activity in Full Screen"
                                >
                                  <Maximize2 className="w-3 h-3" />
                                  <span>Full Screen</span>
                                </button>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    copyActivityText(act);
                                  }}
                                  className="flex items-center gap-1 px-2.5 py-1 bg-[#090E17] hover:bg-[#273852] border border-[#273852] text-[11px] font-bold text-[#94A3B8] hover:text-white transition-colors"
                                  title="Copy full activity text"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-400" />
                                      <span className="text-emerald-400">Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-5 space-y-5">
                              {/* Aim / Objective */}
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#3B82F6] mb-1">
                                  Aim & Objective
                                </p>
                                <p className="text-xs sm:text-sm text-[#F8FAFC] font-medium leading-relaxed">
                                  {act.objective}
                                </p>
                              </div>

                              {/* Materials Required */}
                              {act.materialsRequired && act.materialsRequired.length > 0 && (
                                <div className="bg-[#090E17] border border-[#273852] p-3">
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] mb-2 flex items-center gap-1.5">
                                    <FileSpreadsheet className="w-3.5 h-3.5 text-yellow-400" />
                                    <span>Materials & Apparatus Required</span>
                                  </p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {act.materialsRequired.map((mat, i) => (
                                      <span
                                        key={i}
                                        className="text-[11px] px-2 py-0.5 bg-[#19263E] text-slate-200 border border-[#273852]"
                                      >
                                        {mat}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Step-by-Step Procedure */}
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] mb-2">
                                  Experimental Procedure
                                </p>
                                <ol className="space-y-1.5">
                                  {act.procedure.map((step, stepIdx) => (
                                    <li
                                      key={stepIdx}
                                      className="text-xs text-slate-300 flex items-start gap-2.5 leading-relaxed"
                                    >
                                      <span className="w-5 h-5 shrink-0 bg-[#19263E] border border-[#273852] text-[#3B82F6] text-[10px] font-mono font-bold flex items-center justify-center mt-0.5">
                                        {stepIdx + 1}
                                      </span>
                                      <span>{step}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>

                              {/* Observation Callout (Key Board Exam Focus) */}
                              <div className="bg-emerald-950/30 border-2 border-emerald-500/40 p-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1.5 mb-1.5">
                                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>Experimental Observation (Crucial for Board Exams)</span>
                                </p>
                                <p className="text-xs sm:text-sm text-emerald-100 font-semibold leading-relaxed">
                                  {act.observation}
                                </p>
                              </div>

                              {/* Chemical Equation or Formula */}
                              {act.chemicalEquationOrFormula && (
                                <div className="bg-[#090E17] border-2 border-[#3B82F6]/40 p-3.5">
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#3B82F6] mb-1.5">
                                    Balanced Equation / Governing Formula
                                  </p>
                                  <pre className="text-xs font-mono font-bold text-[#F8FAFC] whitespace-pre-wrap leading-relaxed overflow-x-auto bg-[#111C2D] p-2.5 border border-[#273852]">
                                    {act.chemicalEquationOrFormula}
                                  </pre>
                                </div>
                              )}

                              {/* Scientific Conclusion & Inference */}
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-400 mb-1">
                                  Scientific Inference & Conclusion
                                </p>
                                <p className="text-xs text-slate-300 leading-relaxed bg-[#19263E]/60 p-3 border border-[#273852]">
                                  {act.conclusionAndInference}
                                </p>
                              </div>

                              {/* Board Exam Viva Voce & PYQ Section */}
                              {act.boardQuestionsAndViva && act.boardQuestionsAndViva.length > 0 && (
                                <div className="border-t border-[#273852] pt-4 space-y-3">
                                  <div className="flex items-center justify-between">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-yellow-300 flex items-center gap-1.5">
                                      <HelpCircle className="w-3.5 h-3.5 text-yellow-400" />
                                      <span>High-Yield Board Questions & Viva Voce</span>
                                    </p>
                                    <span className="text-[10px] text-[#94A3B8]">
                                      Click question to reveal model answer
                                    </span>
                                  </div>

                                  <div className="space-y-2">
                                    {act.boardQuestionsAndViva.map((v, vIdx) => {
                                      const key = `${act.id}-viva-${vIdx}`;
                                      const isRevealed = !!expandedAnswers[key];

                                      return (
                                        <div
                                          key={vIdx}
                                          className="bg-[#090E17] border border-[#273852] overflow-hidden"
                                        >
                                          <button
                                            onClick={() => toggleAnswer(key)}
                                            className="w-full text-left px-3 py-2 flex items-center justify-between gap-2 hover:bg-[#19263E] transition-colors"
                                          >
                                            <span className="text-xs font-bold text-[#F8FAFC]">
                                              Q{vIdx + 1}: {v.question}
                                            </span>
                                            {isRevealed ? (
                                              <ChevronUp className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                                            ) : (
                                              <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                                            )}
                                          </button>

                                          {isRevealed && (
                                            <div className="px-3 py-2.5 bg-[#19263E] border-t border-[#273852] text-xs text-emerald-300 leading-relaxed font-medium">
                                              <span className="font-bold text-white uppercase text-[10px] tracking-wider block mb-1">
                                                Model Answer:
                                              </span>
                                              {v.answer}
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* Precautions */}
                              {act.precautions && act.precautions.length > 0 && (
                                <div className="flex items-start gap-2 bg-yellow-950/20 border border-yellow-500/30 p-2.5 text-[11px] text-yellow-200">
                                  <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 shrink-0 mt-0.5" />
                                  <div>
                                    <span className="font-bold uppercase tracking-wider text-[10px] text-yellow-300 mr-1.5">
                                      Laboratory Precautions:
                                    </span>
                                    <span>{act.precautions.join(' • ')}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Screen Activity Reader Modal */}
      {fullScreenActivity && (
        <ActivityFullScreenModal
          activity={fullScreenActivity}
          onClose={() => setFullScreenActivity(null)}
          onNext={handleNextFullScreen}
          onPrev={handlePrevFullScreen}
          hasNext={hasNextFullScreen}
          hasPrev={hasPrevFullScreen}
          currentIndex={fullScreenIndex}
          totalCount={filteredActivities.length}
          chapterTitle={
            chaptersInSequence.find((c) => c.id === fullScreenActivity.chapterId)?.title ||
            fullScreenActivity.chapterTitle
          }
          chapterNumber={
            chaptersInSequence.find((c) => c.id === fullScreenActivity.chapterId)?.chapterNumber ||
            fullScreenActivity.chapterNumber
          }
          subject={
            subjectMetadata[fullScreenActivity.subject]?.name || fullScreenActivity.subject
          }
        />
      )}

      {/* Diagrams Pack (.ZIP & Gallery) Modal */}
      <DiagramsPackModal
        isOpen={isDiagramsPackOpen}
        onClose={() => setIsDiagramsPackOpen(false)}
        onSelectChapter={onSelectChapter}
      />
    </div>
  );
};
