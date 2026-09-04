import React, { useEffect } from 'react';
import {
  X,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Printer,
  Copy,
  Check,
  BookOpen,
} from 'lucide-react';
import { NCERTActivity } from '../types';
import { BookPrintActivityCard } from './BookPrintActivityCard';

interface ActivityFullScreenModalProps {
  activity: NCERTActivity;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  hasNext?: boolean;
  hasPrev?: boolean;
  currentIndex?: number;
  totalCount?: number;
  chapterTitle?: string;
  chapterNumber?: number;
  subject?: string;
}

export const ActivityFullScreenModal: React.FC<ActivityFullScreenModalProps> = ({
  activity,
  onClose,
  onNext,
  onPrev,
  hasNext = false,
  hasPrev = false,
  currentIndex,
  totalCount,
  chapterTitle,
  chapterNumber,
  subject,
}) => {
  const [copied, setCopied] = React.useState(false);

  // Prevent background scrolling when full screen modal is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Keyboard navigation: Escape to close, Left/Right arrows to browse activities
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && hasNext && onNext) {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
        e.preventDefault();
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNext, onPrev, hasNext, hasPrev]);

  const handleCopy = async () => {
    let text = `==========================================================\n`;
    text += `NCERT SCIENCE CLASS X - ${activity.activityNumber.toUpperCase()}\n`;
    text += `Title: ${activity.title}\n`;
    text += `Chapter: ${chapterTitle || activity.chapterTitle} (Ch ${chapterNumber || activity.chapterNumber})\n`;
    text += `==========================================================\n\n`;
    text += `1. AIM / OBJECTIVE:\n   ${activity.objective}\n\n`;
    text += `2. APPARATUS & MATERIALS REQUIRED:\n   ${activity.materialsRequired.join(', ')}\n\n`;
    text += `3. STEP-BY-STEP PROCEDURE:\n`;
    activity.procedure.forEach((step, idx) => {
      text += `   (${idx + 1}) ${step}\n`;
    });
    text += `\n4. OBSERVATIONS:\n   ${activity.observation}\n\n`;
    if (activity.chemicalEquationOrFormula) {
      text += `5. CHEMICAL EQUATION / GOVERNING LAW:\n   ${activity.chemicalEquationOrFormula}\n\n`;
    }
    text += `6. INFERENCE & CONCLUSION:\n   ${activity.conclusionAndInference}\n\n`;
    if (activity.boardQuestionsAndViva && activity.boardQuestionsAndViva.length > 0) {
      text += `7. HIGH-YIELD VIVA VOCE & IN-TEXT QUESTIONS:\n`;
      activity.boardQuestionsAndViva.forEach((v, idx) => {
        text += `   Q${idx + 1}: ${v.question}\n   A${idx + 1}: ${v.answer}\n\n`;
      });
    }
    if (activity.precautions && activity.precautions.length > 0) {
      text += `8. PRECAUTIONS:\n   ${activity.precautions.join(' | ')}\n`;
    }

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const handlePrint = () => {
    const originalTitle = document.title;
    document.title = `NCERT_${activity.activityNumber.replace(/\s+/g, '_')}_Class10_${activity.title.replace(/\s+/g, '_')}`;
    window.print();
    document.title = originalTitle;
  };

  return (
    <div
      id="activity-fullscreen-modal"
      className="fixed inset-0 z-50 bg-[#090E17]/95 backdrop-blur-md flex flex-col overflow-hidden animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label={`${activity.activityNumber}: ${activity.title} Full Screen View`}
    >
      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-20 bg-[#111C2D] border-b-2 border-[#273852] px-2.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3 shadow-lg no-print">
        {/* Left Side: Exit button + Chapter & Activity Title */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
          <button
            onClick={onClose}
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-xs font-bold text-[#F8FAFC] transition-colors shrink-0"
            title="Exit Full Screen (Esc)"
          >
            <Minimize2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Exit Full Screen</span>
            <span className="sm:hidden text-[11px]">Exit</span>
            <span className="text-[10px] font-mono text-[#94A3B8] hidden md:inline bg-[#090E17] px-1 py-0.2 border border-[#273852]">
              Esc
            </span>
          </button>

          <div className="h-5 w-px bg-[#273852] hidden sm:block" />

          <div className="min-w-0 truncate">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="px-1.5 sm:px-2 py-0.5 bg-[#3B82F6] text-white text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-wider shrink-0">
                {activity.activityNumber}
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#94A3B8] truncate hidden md:inline font-bold">
                {chapterTitle || activity.chapterTitle} (Ch {chapterNumber || activity.chapterNumber})
              </span>
            </div>
            <h1 className="text-xs sm:text-sm font-bold text-[#F8FAFC] truncate">
              {activity.title}
            </h1>
          </div>
        </div>

        {/* Center: Previous / Next Activity Navigation Buttons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 text-xs font-bold transition-all border ${
              hasPrev
                ? 'bg-[#19263E] hover:bg-[#273852] text-white border-[#273852]'
                : 'bg-[#090E17] text-slate-600 border-[#19263E] cursor-not-allowed'
            }`}
            title="Previous Activity (Left Arrow)"
          >
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden md:inline">Prev</span>
          </button>

          {currentIndex !== undefined && totalCount !== undefined && (
            <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#94A3B8] px-1.5 sm:px-2 py-0.5 bg-[#090E17] border border-[#273852] shrink-0">
              {currentIndex + 1}/{totalCount}
            </span>
          )}

          <button
            onClick={onNext}
            disabled={!hasNext}
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 text-xs font-bold transition-all border ${
              hasNext
                ? 'bg-[#19263E] hover:bg-[#273852] text-white border-[#273852]'
                : 'bg-[#090E17] text-slate-600 border-[#19263E] cursor-not-allowed'
            }`}
            title="Next Activity (Right Arrow)"
          >
            <span className="hidden md:inline">Next</span>
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Right Side: Print, Copy, and Close Buttons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 bg-[#19263E] hover:bg-[#273852] border border-[#273852] text-xs font-bold text-[#F8FAFC] transition-colors"
            title="Copy all details to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden md:inline text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="hidden md:inline">Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-amber-500 hover:bg-amber-600 border border-amber-600 text-xs font-bold text-slate-950 uppercase tracking-wider transition-colors shadow-xs"
            title="Print this activity sheet (Ctrl+P)"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="font-black">Print</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-[#273852] rounded transition-colors"
            title="Close (Esc)"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </header>

      {/* Main Full-Screen Scrollable Content Area */}
      <main className="flex-1 overflow-y-auto px-2 sm:px-6 py-3 sm:py-8 pb-20 sm:pb-8 bg-[#090E17]/60">
        <div className="max-w-4xl mx-auto">
          {/* Quick Breadcrumb Notice inside Full Screen */}
          <div className="mb-3 sm:mb-4 flex items-center justify-between text-xs text-[#94A3B8] no-print">
            <div className="flex items-center gap-1.5 truncate">
              <BookOpen className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span className="hidden sm:inline">Full Screen NCERT Reader Mode</span>
              <span className="hidden sm:inline">•</span>
              <span className="text-white font-medium truncate">Swipe or use arrows to switch</span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono text-amber-400 bg-amber-950/40 border border-amber-500/30 px-2 py-0.5 shrink-0">
              {activity.activityNumber}
            </span>
          </div>

          {/* Book Print Card rendered in full view */}
          <BookPrintActivityCard
            activity={activity}
            chapterTitle={chapterTitle || activity.chapterTitle}
            chapterNumber={chapterNumber || activity.chapterNumber}
            subject={subject || activity.subject}
            isFullScreenMode={true}
            onCloseFullScreen={onClose}
          />
        </div>
      </main>

      {/* Mobile Sticky Bottom Controls Bar for Full Screen */}
      <footer className="sm:hidden sticky bottom-0 z-20 bg-[#111C2D] border-t-2 border-[#273852] p-2 flex items-center justify-between gap-2 shadow-2xl no-print">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-bold border transition-colors ${
            hasPrev
              ? 'bg-[#19263E] text-white border-[#273852] active:bg-[#273852]'
              : 'bg-[#090E17] text-slate-600 border-[#19263E] cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={handlePrint}
          className="p-2 bg-amber-500 text-slate-950 font-bold border border-amber-600"
          title="Print"
        >
          <Printer className="w-4 h-4" />
        </button>

        <button
          onClick={onNext}
          disabled={!hasNext}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-bold border transition-colors ${
            hasNext
              ? 'bg-[#3B82F6] text-white border-[#3B82F6] active:bg-blue-600'
              : 'bg-[#090E17] text-slate-600 border-[#19263E] cursor-not-allowed'
          }`}
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
};
