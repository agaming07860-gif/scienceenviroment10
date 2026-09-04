import React, { useState } from 'react';
import {
  Copy,
  Check,
  Printer,
  Sparkles,
  HelpCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  FileText,
  FlaskConical,
  Eye,
  CheckCircle2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { NCERTActivity } from '../types';
import { ActivityFullScreenModal } from './ActivityFullScreenModal';

export interface BookPrintActivityCardProps {
  activity: NCERTActivity;
  chapterTitle?: string;
  chapterNumber?: number;
  subject?: string;
  onCopySuccess?: () => void;
  onOpenFullScreen?: (activity: NCERTActivity) => void;
  isFullScreenMode?: boolean;
  onCloseFullScreen?: () => void;
}

export const BookPrintActivityCard: React.FC<BookPrintActivityCardProps> = ({
  activity,
  chapterTitle,
  chapterNumber,
  subject,
  onOpenFullScreen,
  isFullScreenMode = false,
  onCloseFullScreen,
}) => {
  const [copied, setCopied] = useState(false);
  const [revealedViva, setRevealedViva] = useState<Record<number, boolean>>({});
  const [showObservationNotes, setShowObservationNotes] = useState(false);
  const [internalFullScreen, setInternalFullScreen] = useState(false);

  const handleOpenFullScreen = () => {
    if (onOpenFullScreen) {
      onOpenFullScreen(activity);
    } else {
      setInternalFullScreen(true);
    }
  };

  const toggleViva = (index: number) => {
    setRevealedViva((prev) => ({ ...prev, [index]: !prev[index] }));
  };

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
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const handlePrintSingleActivity = () => {
    // Target print for this specific activity
    const originalTitle = document.title;
    document.title = `NCERT_${activity.activityNumber.replace(/\s+/g, '_')}_Class10_${activity.title.replace(/\s+/g, '_')}`;
    
    // Add print-isolate class to this element
    const element = document.getElementById(activity.id);
    if (element) {
      element.classList.add('print-focus-target');
      window.print();
      element.classList.remove('print-focus-target');
    } else {
      window.print();
    }
    document.title = originalTitle;
  };

  // Derive observation table steps if appropriate
  const observationRows = [
    {
      step: 'Initial State / Reactant',
      observed: activity.procedure[0] || 'Apparatus & samples prepared',
      inference: 'Cleaned surface / standard conditions',
    },
    {
      step: 'Reaction / Process',
      observed: activity.procedure.slice(1, -1).join(' → ') || 'Experiment carried out as per protocol',
      inference: 'Active reaction / physical phenomenon occurs',
    },
    {
      step: 'Final Outcome / Product',
      observed: activity.observation,
      inference: activity.conclusionAndInference.split('.')[0] || 'Reaction completed',
    },
  ];

  return (
    <article
      id={activity.id}
      className="book-print-activity bg-[#FCFBF8] text-[#1A1A1A] border-2 border-[#1E293B] shadow-md my-8 overflow-hidden break-inside-avoid print:shadow-none print:border print:border-black print:my-4 print:bg-white"
      style={{ fontFamily: "'Newsreader', 'Georgia', serif" }}
    >
      {/* Authentic Book Running Header */}
      <div
        onClick={!isFullScreenMode ? handleOpenFullScreen : undefined}
        className={`bg-[#1E293B] text-white px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 border-b border-[#1E293B] print:bg-white print:text-black print:border-b-2 print:border-black print:px-2 print:py-1 ${
          !isFullScreenMode ? 'cursor-pointer group hover:bg-[#152033] transition-colors' : ''
        }`}
        title={!isFullScreenMode ? 'Click to open this activity in Full Screen' : undefined}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest font-bold text-amber-300 print:text-black shrink-0">
            NCERT
          </span>
          <span className="text-slate-400 print:text-black shrink-0">•</span>
          <span className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-200 print:text-black font-semibold truncate">
            {chapterTitle || activity.chapterTitle}
          </span>
          {!isFullScreenMode && (
            <span className="hidden md:inline-block ml-2 text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 bg-[#3B82F6]/30 text-blue-200 border border-[#3B82F6]/40 opacity-85 group-hover:opacity-100 transition-opacity shrink-0">
              Click for Full Screen
            </span>
          )}
        </div>

        {/* Screen Only Action Buttons (Only shown in inline list mode, not in full screen modal) */}
        {!isFullScreenMode && (
          <div className="flex items-center gap-1 sm:gap-2 shrink-0 no-print print:hidden">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleOpenFullScreen();
              }}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 bg-[#3B82F6] hover:bg-blue-600 text-white text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider transition-colors shadow-xs"
              title="Open this activity in Full Screen reader mode"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full Screen</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCopy();
              }}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 bg-slate-700/60 hover:bg-slate-700 text-[10px] sm:text-[11px] font-sans font-medium text-slate-200 hover:text-white border border-slate-600 transition-colors"
              title="Copy activity text"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-300 hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrintSingleActivity();
              }}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-slate-900 text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider transition-colors shadow-xs"
              title="Print this activity as textbook page"
            >
              <Printer className="w-3 h-3 text-slate-900" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Book Page Content Area */}
      <div className="p-6 sm:p-8 space-y-6 print:p-4 print:space-y-4">
        
        {/* Textbook Boxed Activity Title */}
        <div
          onClick={!isFullScreenMode ? handleOpenFullScreen : undefined}
          className={`border-2 border-[#1E293B] bg-[#F7F5F0] p-4 sm:p-5 relative print:bg-slate-50 print:border-black ${
            !isFullScreenMode ? 'cursor-pointer hover:bg-amber-50/70 transition-colors group' : ''
          }`}
          title={!isFullScreenMode ? 'Click to open this activity in Full Screen' : undefined}
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#CBD5E1] pb-2 mb-3 print:border-black">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#1E293B] text-white font-sans text-xs font-black uppercase tracking-widest print:bg-black print:text-white group-hover:bg-[#3B82F6] transition-colors">
                {activity.activityNumber}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] font-serif group-hover:text-[#1D4ED8] transition-colors">
                {activity.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider text-[#64748B] print:text-black">
                Chapter {chapterNumber || activity.chapterNumber} • {subject || activity.subject}
              </span>
              {!isFullScreenMode && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-sans font-bold text-[#3B82F6] bg-blue-50 px-2 py-0.5 border border-blue-200">
                  <Maximize2 className="w-3 h-3" /> Full Screen
                </span>
              )}
            </div>
          </div>

          {/* Aim / Objective */}
          <div className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
            <strong className="font-bold text-[#0F172A] uppercase tracking-wide text-xs font-sans mr-2 inline-block bg-[#E2E8F0] px-1.5 py-0.5 print:bg-transparent print:border print:border-black">
              Aim / Objective:
            </strong>
            <span className="font-serif italic text-[#1E293B] font-medium">
              {activity.objective}
            </span>
          </div>
        </div>

        {/* Materials / Apparatus Required Block */}
        <div className="bg-white border border-[#CBD5E1] p-4 print:border-black">
          <div className="flex items-center gap-2 mb-2">
            <FlaskConical className="w-4 h-4 text-amber-700 print:text-black" />
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#0F172A]">
              Apparatus & Materials Required
            </h4>
          </div>
          <div className="flex flex-wrap gap-2 pt-1 font-sans">
            {activity.materialsRequired.map((mat, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 bg-[#F1F5F9] text-[#334155] border border-[#CBD5E1] font-medium print:bg-white print:border-black print:text-black"
              >
                • {mat}
              </span>
            ))}
          </div>
        </div>

        {/* Two-Column or Structured Procedure & Schematic Section */}
        <div className="space-y-4">
          <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#0F172A] border-b-2 border-[#1E293B] pb-1 flex items-center justify-between print:border-black">
            <span>Experimental Procedure & Setup</span>
            <span className="text-[11px] font-normal text-[#64748B] print:text-black">
              (Follow steps carefully under teacher supervision)
            </span>
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Procedure Steps List */}
            <div className="lg:col-span-2 space-y-2.5">
              <ol className="space-y-2">
                {activity.procedure.map((step, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-[#1E293B] leading-relaxed flex items-start gap-3 pl-1 font-serif"
                  >
                    <span className="w-6 h-6 shrink-0 bg-[#1E293B] text-white font-sans text-xs font-bold flex items-center justify-center print:bg-white print:text-black print:border print:border-black">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Schematic Illustration Box (Textbook Style Figure) */}
            <div className="bg-white border-2 border-dashed border-[#94A3B8] p-3 text-center print:border print:border-solid print:border-black">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 min-h-[140px] flex flex-col items-center justify-center text-center space-y-2 print:bg-white print:border-black">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center border border-amber-300 text-amber-800 print:bg-white print:border-black print:text-black">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-xs font-sans font-bold text-[#0F172A] uppercase tracking-wide">
                  Experimental Setup
                </span>
                <p className="text-[11px] text-[#64748B] font-serif italic max-w-xs print:text-black">
                  {activity.title}
                </p>
              </div>
              <div className="mt-2 pt-2 border-t border-[#E2E8F0] print:border-black">
                <span className="text-xs font-sans font-bold text-[#1E293B] block">
                  Fig. {activity.activityNumber.replace(/[^0-9.]/g, '') || '1.1'}: Schematic Representation
                </span>
                <span className="text-[10px] text-[#64748B] font-sans block print:text-black">
                  CBSE / NCERT Lab Manual Reference Diagram
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Observation Table (Official Textbook Style) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#0F172A] flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-700 print:text-black" />
              <span>Observation & Data Record Table</span>
            </h4>
            <button
              onClick={() => setShowObservationNotes(!showObservationNotes)}
              className="text-[11px] font-sans font-semibold text-blue-700 hover:text-blue-900 underline no-print print:hidden"
            >
              {showObservationNotes ? 'Show Standard Data' : 'Switch to Student Blank Table'}
            </button>
          </div>

          <div className="overflow-x-auto border border-[#1E293B] print:border-black touch-pan-x">
            <table className="w-full min-w-[520px] text-left border-collapse font-sans text-xs">
              <thead>
                <tr className="bg-[#1E293B] text-white print:bg-slate-100 print:text-black print:border-b-2 print:border-black">
                  <th className="py-2 px-3 border-r border-slate-600 font-bold uppercase tracking-wider w-12 text-center print:border-black">
                    S.No.
                  </th>
                  <th className="py-2 px-3 border-r border-slate-600 font-bold uppercase tracking-wider w-1/4 print:border-black">
                    Step / Parameter
                  </th>
                  <th className="py-2 px-3 border-r border-slate-600 font-bold uppercase tracking-wider print:border-black">
                    Observed Reaction / Reading / Color Change
                  </th>
                  <th className="py-2 px-3 font-bold uppercase tracking-wider w-1/4 print:border-black">
                    Scientific Inference
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CBD5E1] bg-white print:divide-black">
                {showObservationNotes ? (
                  // Student writing blank ruled rows for manual notebook printing
                  [1, 2, 3].map((rowNum) => (
                    <tr key={rowNum} className="h-12">
                      <td className="py-2 px-3 border-r border-[#CBD5E1] font-mono text-center font-bold text-slate-500 print:border-black">
                        {rowNum}
                      </td>
                      <td className="py-2 px-3 border-r border-[#CBD5E1] border-b-dashed border-b border-slate-300 print:border-black"></td>
                      <td className="py-2 px-3 border-r border-[#CBD5E1] border-b-dashed border-b border-slate-300 print:border-black"></td>
                      <td className="py-2 px-3 border-b-dashed border-b border-slate-300 print:border-black"></td>
                    </tr>
                  ))
                ) : (
                  // Model textbook observations
                  observationRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC] print:bg-white'}>
                      <td className="py-2.5 px-3 border-r border-[#CBD5E1] font-mono text-center font-bold text-[#0F172A] print:border-black">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 px-3 border-r border-[#CBD5E1] font-semibold text-[#1E293B] print:border-black">
                        {row.step}
                      </td>
                      <td className="py-2.5 px-3 border-r border-[#CBD5E1] text-[#0F172A] font-medium font-serif leading-relaxed print:border-black">
                        {row.observed}
                      </td>
                      <td className="py-2.5 px-3 text-[#334155] italic font-serif print:text-black">
                        {row.inference}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Highlighted Observation Banner */}
        <div className="bg-emerald-50 border-2 border-emerald-700 p-4 print:bg-white print:border-black">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-emerald-800 print:text-black" />
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-emerald-950 print:text-black">
              Key Textbook Observation (Must-Know for Exams)
            </h4>
          </div>
          <p className="text-sm font-serif font-bold text-emerald-950 leading-relaxed print:text-black">
            {activity.observation}
          </p>
        </div>

        {/* Chemical Equation / Formula Box (Textbook Style) */}
        {activity.chemicalEquationOrFormula && (
          <div className="border-2 border-[#1E293B] bg-white p-4 text-center print:border-black">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#64748B] block mb-1 print:text-black">
              Balanced Chemical Equation / Physical Law
            </span>
            <div className="font-mono text-sm sm:text-base font-bold text-[#0F172A] bg-[#F1F5F9] p-3 border border-[#CBD5E1] inline-block w-full text-center print:bg-white print:border-black">
              {activity.chemicalEquationOrFormula}
            </div>
          </div>
        )}

        {/* Scientific Conclusion & Inference */}
        <div className="border-l-4 border-amber-600 pl-4 py-2 bg-[#FEF3C7]/30 print:bg-white print:border-l-4 print:border-black">
          <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#92400E] mb-1 print:text-black">
            Inference & Scientific Conclusion
          </h4>
          <p className="text-sm font-serif text-[#1E293B] leading-relaxed font-medium">
            {activity.conclusionAndInference}
          </p>
        </div>

        {/* Board Questions & Viva Voce Section */}
        {activity.boardQuestionsAndViva && activity.boardQuestionsAndViva.length > 0 && (
          <div className="border-t-2 border-[#1E293B] pt-4 space-y-3 print:border-black">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#0F172A] flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-blue-700 print:text-black" />
                <span>NCERT In-Text Questions & Oral Viva Voce</span>
              </h4>
              <span className="text-[11px] font-sans text-[#64748B] no-print print:hidden">
                (Click to toggle answer)
              </span>
            </div>

            <div className="space-y-2.5">
              {activity.boardQuestionsAndViva.map((v, vIdx) => {
                const isRevealed = !!revealedViva[vIdx];

                return (
                  <div
                    key={vIdx}
                    className="border border-[#CBD5E1] bg-white print:border-black"
                  >
                    <button
                      onClick={() => toggleViva(vIdx)}
                      className="w-full text-left p-3 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors no-print print:hidden"
                    >
                      <span className="text-xs sm:text-sm font-sans font-bold text-[#0F172A]">
                        Q{vIdx + 1}: {v.question}
                      </span>
                      {isRevealed ? (
                        <ChevronUp className="w-4 h-4 text-[#1E293B] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                      )}
                    </button>

                    {/* Print view: always show questions and answers clearly */}
                    <div className="hidden print:block p-2 border-b border-black">
                      <p className="text-xs font-sans font-bold text-black">
                        Q{vIdx + 1}: {v.question}
                      </p>
                      <p className="text-xs font-serif text-black mt-1 pl-4 border-l border-black italic">
                        Ans: {v.answer}
                      </p>
                    </div>

                    {/* Screen revealed answer */}
                    {isRevealed && (
                      <div className="p-3 bg-[#F8FAFC] border-t border-[#CBD5E1] text-xs sm:text-sm font-serif text-[#1E293B] leading-relaxed no-print">
                        <strong className="text-xs font-sans uppercase font-bold text-[#0F172A] block mb-1">
                          Model Answer:
                        </strong>
                        {v.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Safety Precautions Box */}
        {activity.precautions && activity.precautions.length > 0 && (
          <div className="bg-[#FFFBEB] border border-[#FDE68A] p-3 text-xs text-[#92400E] flex items-start gap-2.5 print:bg-white print:border print:border-black print:text-black">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 print:text-black" />
            <div>
              <strong className="font-sans uppercase tracking-wider text-[11px] block font-bold mb-0.5">
                Laboratory Precautions / Caution:
              </strong>
              <ul className="list-disc list-inside space-y-0.5 font-serif">
                {activity.precautions.map((p, pIdx) => (
                  <li key={pIdx}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Official Lab Manual Record Sign-off Block (For Book Printing & Submissions) */}
        <div className="border-2 border-[#1E293B] p-4 bg-[#F8FAFC] text-xs font-sans text-[#1E293B] space-y-3 print:bg-white print:border-black">
          <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-2 print:border-black">
            <span className="font-bold uppercase tracking-widest text-[10px] text-[#64748B] print:text-black">
              Laboratory Performance Record & Assessment Slip
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-800 font-bold print:text-black">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>CBSE Practical Standard Format</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <span className="block text-[10px] uppercase font-bold text-[#64748B] print:text-black">
                Date of Performance:
              </span>
              <span className="block border-b border-[#1E293B] border-dashed pt-4 font-mono font-medium print:border-black">
                ____ / ____ / 202___
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-[#64748B] print:text-black">
                Student Name / Roll No:
              </span>
              <span className="block border-b border-[#1E293B] border-dashed pt-4 font-mono font-medium print:border-black">
                ___________________________
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-[#64748B] print:text-black">
                Teacher's Sign & Marks:
              </span>
              <span className="block border-b border-[#1E293B] border-dashed pt-4 font-mono font-bold print:border-black">
                Sign: _________  [   / 5 ]
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Book Print Footer */}
      <div className="bg-[#F1F5F9] border-t border-[#CBD5E1] px-6 py-2 text-[10px] font-sans text-[#64748B] flex items-center justify-between print:bg-white print:border-black print:text-black">
        <span>NCERT Class 10 Science • Official Practical Activities Manual</span>
        <span className="font-mono">Activity Ref: {activity.id}</span>
      </div>

      {/* Internal Full Screen Modal Fallback */}
      {internalFullScreen && !isFullScreenMode && (
        <ActivityFullScreenModal
          activity={activity}
          onClose={() => setInternalFullScreen(false)}
          chapterTitle={chapterTitle}
          chapterNumber={chapterNumber}
          subject={subject}
        />
      )}
    </article>
  );
};
