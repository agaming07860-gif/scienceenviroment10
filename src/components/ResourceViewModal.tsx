import React, { useState } from 'react';
import { UploadedResource } from '../types';
import { getChapterById, subjectMetadata } from '../data/allChapters';
import {
  X,
  Download,
  Bookmark,
  FileText,
  ArrowRight,
  User,
  Calendar,
  Check,
  Printer,
  Copy,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  Share2,
  Maximize2,
  FileCheck,
} from 'lucide-react';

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
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [themeMode, setThemeMode] = useState<'light' | 'sepia' | 'dark'>('dark');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [activeTab, setActiveTab] = useState<'content' | 'overview' | 'formulas'>('content');

  if (!resource) return null;

  const chapter = getChapterById(resource.chapterId);
  const meta = subjectMetadata[resource.subject];

  const handleDownload = () => {
    setDownloading(true);

    try {
      if (resource.fileData && resource.fileData.startsWith('data:')) {
        // Direct file data URL download
        const a = document.createElement('a');
        a.href = resource.fileData;
        a.download = resource.fileName || `${resource.title.replace(/\s+/g, '_')}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        // Generate real readable text/markdown study document blob
        let docContent = `# ${resource.title}\n`;
        docContent += `Subject: ${meta.name} | Chapter: ${chapter?.title || resource.chapterId}\n`;
        docContent += `Author: ${resource.author} | Date: ${resource.date}\n`;
        docContent += `---------------------------------------------------------\n\n`;
        docContent += `## Summary\n${resource.description}\n\n`;

        if (resource.notesText) {
          docContent += `## Comprehensive Notes\n${resource.notesText}\n\n`;
        } else if (chapter) {
          docContent += `## Chapter Concept Notes\n`;
          chapter.notes.forEach((n, idx) => {
            docContent += `### ${n.title}\n${n.content}\n`;
            if (n.keyPoints) {
              docContent += `Key Highlights:\n` + n.keyPoints.map((p) => `- ${p}`).join('\n') + `\n`;
            }
            if (n.boardExamTip) {
              docContent += `Board Exam Tip: ${n.boardExamTip}\n`;
            }
            docContent += `\n`;
          });
        }

        if (resource.keyFormulas && resource.keyFormulas.length > 0) {
          docContent += `## Key Formulas & Equations\n`;
          resource.keyFormulas.forEach((f) => {
            docContent += `- ${f}\n`;
          });
          docContent += `\n`;
        }

        if (resource.examTips && resource.examTips.length > 0) {
          docContent += `## CBSE Board Exam Tips\n`;
          resource.examTips.forEach((t) => {
            docContent += `- ${t}\n`;
          });
          docContent += `\n`;
        }

        docContent += `---------------------------------------------------------\nClass 10 Science Notes • Verified NCERT 2026`;

        const blob = new Blob([docContent], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const downloadName = resource.fileName?.endsWith('.pdf')
          ? resource.fileName.replace('.pdf', '.md')
          : resource.fileName || `${resource.title.replace(/\s+/g, '_')}_Notes.md`;
        a.download = downloadName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyNotes = () => {
    let textToCopy = `${resource.title}\n${resource.description}\n\n`;

    if (resource.notesText) {
      textToCopy += `${resource.notesText}\n\n`;
    } else if (chapter) {
      chapter.notes.forEach((n) => {
        textToCopy += `${n.title}\n${n.content}\n`;
        if (n.keyPoints) {
          textToCopy += n.keyPoints.map((p) => `• ${p}`).join('\n') + '\n';
        }
        textToCopy += '\n';
      });
    }

    if (resource.keyFormulas) {
      textToCopy += `Formulas:\n` + resource.keyFormulas.join('\n') + '\n\n';
    }

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const isImage =
    resource.fileType === 'image' ||
    (resource.fileData && resource.fileData.startsWith('data:image/'));

  const isPdf =
    resource.fileType === 'pdf' ||
    (resource.fileData && resource.fileData.startsWith('data:application/pdf'));

  // Reader container styling based on theme
  const getThemeClass = () => {
    if (themeMode === 'sepia') {
      return 'bg-[#FDF6E2] text-[#422006] border-[#D4A373]';
    }
    if (themeMode === 'light') {
      return 'bg-[#F8FAFC] text-[#0F172A] border-slate-300';
    }
    // Default high-contrast dark
    return 'bg-[#0B132B] text-[#F8FAFC] border-[#273852]';
  };

  const getInnerCardClass = () => {
    if (themeMode === 'sepia') {
      return 'bg-[#F4E8C1]/60 border-[#D4A373] text-[#422006]';
    }
    if (themeMode === 'light') {
      return 'bg-white border-slate-200 text-[#0F172A] shadow-xs';
    }
    return 'bg-[#111C2D] border-[#273852] text-[#E2E8F0]';
  };

  const getMutedTextClass = () => {
    if (themeMode === 'sepia') return 'text-[#78350F]';
    if (themeMode === 'light') return 'text-slate-600';
    return 'text-slate-300';
  };

  const getFontSizeClass = () => {
    if (fontSize === 'sm') return 'text-xs sm:text-sm leading-relaxed';
    if (fontSize === 'lg') return 'text-base sm:text-lg leading-loose';
    return 'text-sm sm:text-base leading-relaxed';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#111C2D]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-150">
      <div className="bg-[#090E17] w-full max-w-4xl border-2 border-[#273852] rounded-none shadow-2xl overflow-hidden flex flex-col max-h-[94vh] my-auto">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b-2 border-[#273852] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#111C2D] shrink-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-[#3B82F6] text-white">
                {meta.icon} {meta.name}
              </span>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-300 border border-yellow-600/50">
                {resource.type.toUpperCase()}
              </span>
              {chapter && (
                <button
                  onClick={() => {
                    onClose();
                    onSelectChapter(resource.chapterId);
                  }}
                  className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#19263E] hover:bg-[#223555] text-[#38BDF8] hover:text-white border border-[#273852] hover:border-[#38BDF8] flex items-center gap-1 transition-colors"
                  title="Click to open full topic and chapter study portal"
                >
                  <BookOpen className="w-3 h-3 text-[#38BDF8]" />
                  <span>Topic: Ch {chapter.chapterNumber} • {chapter.title}</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              )}
              {resource.isUserUploaded && (
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-300 border border-emerald-600/50 flex items-center gap-1">
                  <Check className="w-3 h-3 text-emerald-700" />
                  Your Upload
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
              {resource.title}
            </h2>
          </div>

          {/* Quick Action Toolbar */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <button
              onClick={() => {
                onClose();
                onSelectChapter(resource.chapterId);
              }}
              className="px-3 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-xs"
              title="Open full topic and notes for this chapter"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Open Topic</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleCopyNotes}
              className="p-2 border border-[#273852] hover:border-[#273852] text-[#F8FAFC] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 bg-[#090E17]"
              title="Copy notes to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-2 border border-[#273852] hover:border-[#273852] text-[#F8FAFC] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 bg-[#090E17]"
              title="Print document"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={downloading}
              className="px-3 py-2 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
              title="Download file or notes"
            >
              {downloadSuccess ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{downloadSuccess ? 'Downloaded!' : downloading ? 'Downloading...' : 'Download'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#F8FAFC] hover:bg-[#19263E] border border-[#273852] bg-[#090E17] transition-colors"
              title="Close viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reader Sub-Toolbar: Controls for Theme, Font Size & Tabs */}
        <div className="bg-[#19263E] border-b border-[#273852] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 text-xs shrink-0">
          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full pb-0.5">
            <button
              onClick={() => setActiveTab('content')}
              className={`px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors shrink-0 whitespace-nowrap ${
                activeTab === 'content'
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-200 hover:bg-[#273852]'
              }`}
            >
              📖 Document Reader
            </button>
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors shrink-0 whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-200 hover:bg-[#273852]'
              }`}
            >
              📋 Summary & Metadata
            </button>
            <button
              onClick={() => setActiveTab('formulas')}
              className={`px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors shrink-0 whitespace-nowrap ${
                activeTab === 'formulas'
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-200 hover:bg-[#273852]'
              }`}
            >
              ⚡ Quick Formulas & Tips
            </button>
          </div>

          {/* Reader Preferences (Theme & Typography) */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <div className="flex items-center gap-1 bg-[#090E17] border border-[#273852] p-0.5">
              <button
                onClick={() => setThemeMode('light')}
                className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                  themeMode === 'light' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-[#F8FAFC]'
                }`}
              >
                Cream
              </button>
              <button
                onClick={() => setThemeMode('sepia')}
                className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                  themeMode === 'sepia' ? 'bg-[#D4A373] text-white' : 'text-slate-400 hover:text-[#F8FAFC]'
                }`}
              >
                Sepia
              </button>
              <button
                onClick={() => setThemeMode('dark')}
                className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                  themeMode === 'dark' ? 'bg-neutral-800 text-white' : 'text-slate-400 hover:text-[#F8FAFC]'
                }`}
              >
                Dark
              </button>
            </div>

            {/* Font Size Scaling */}
            <div className="flex items-center gap-1 bg-[#090E17] border border-[#273852] p-0.5">
              <button
                onClick={() => setFontSize('sm')}
                className={`px-1.5 py-0.5 text-[10px] font-bold ${
                  fontSize === 'sm' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-[#F8FAFC]'
                }`}
                title="Small text"
              >
                A-
              </button>
              <button
                onClick={() => setFontSize('base')}
                className={`px-1.5 py-0.5 text-[10px] font-bold ${
                  fontSize === 'base' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-[#F8FAFC]'
                }`}
                title="Normal text"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('lg')}
                className={`px-1.5 py-0.5 text-[10px] font-bold ${
                  fontSize === 'lg' ? 'bg-[#3B82F6] text-white' : 'text-slate-400 hover:text-[#F8FAFC]'
                }`}
                title="Large text"
              >
                A+
              </button>
            </div>

            {/* Zoom Controls for Images */}
            {isImage && (
              <div className="flex items-center gap-1 bg-[#090E17] border border-[#273852] p-0.5">
                <button
                  onClick={() => setZoomLevel((prev) => Math.max(50, prev - 25))}
                  className="p-1 hover:bg-[#19263E] text-[#F8FAFC]"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-mono font-bold px-1">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel((prev) => Math.min(250, prev + 25))}
                  className="p-1 hover:bg-[#19263E] text-[#F8FAFC]"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(100)}
                  className="p-1 hover:bg-[#19263E] text-slate-400"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#090E17] space-y-6">
          {/* TAB 1: MAIN DOCUMENT & NOTES READER */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              {/* If user attached an image */}
              {isImage && resource.fileData && (
                <div className="border border-[#273852] bg-[#111] p-4 text-center overflow-auto max-h-[60vh] flex items-center justify-center">
                  <img
                    src={resource.fileData}
                    alt={resource.title}
                    style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'center center' }}
                    className="max-w-full h-auto transition-transform duration-150 shadow-2xl object-contain"
                  />
                </div>
              )}

              {/* If user attached a PDF or document file */}
              {isPdf && (
                <div className="border-2 border-[#273852] bg-[#111C2D] p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#273852]">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-red-100 border border-red-300 flex items-center justify-center text-red-700 shrink-0">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-900 border border-red-200 px-2 py-0.5">
                            PDF Study Document
                          </span>
                          <span className="text-xs font-semibold text-slate-400">
                            {resource.fileSize || 'Standard PDF'}
                          </span>
                        </div>
                        <h4 className="font-serif italic font-bold text-base sm:text-lg text-[#F8FAFC] mt-1">
                          {resource.fileName || `${resource.title}.pdf`}
                        </h4>
                      </div>
                    </div>

                    <button
                      onClick={handleDownload}
                      disabled={downloading}
                      className="px-4 py-2.5 bg-[#111C2D] hover:bg-blue-600 active:bg-[#3B82F6] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shrink-0"
                      title="Download PDF to your computer / phone"
                    >
                      <Download className="w-4 h-4" />
                      <span>{downloadSuccess ? 'Downloaded!' : downloading ? 'Downloading...' : 'Download Full PDF'}</span>
                    </button>
                  </div>

                  <div className="p-3 bg-[#090E17] border border-[#273852] text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>Interactive Reader Active:</strong> The complete verified concepts, formulas, and revision text for this topic are rendered directly below in reader mode. You can also download the original PDF above.
                    </span>
                  </div>
                </div>
              )}

              {/* If User Provided Direct Text / Markdown Notes */}
              {resource.notesText && (
                <div
                  className={`p-6 sm:p-8 border transition-colors ${getThemeClass()} shadow-xs space-y-4`}
                >
                  <div className="border-b border-current/20 pb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-blue-600 text-white">
                        Handwritten & Verified Study Content
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest opacity-80">
                      Class 10 NCERT Standard
                    </span>
                  </div>
                  <div className={`whitespace-pre-line font-sans ${getFontSizeClass()} font-medium tracking-normal leading-relaxed`}>
                    {resource.notesText}
                  </div>
                </div>
              )}

              {/* Chapter-Level Rich Study Content (Always rendered so every note has complete concept material) */}
              {chapter && (
                <div className={`p-6 sm:p-8 border ${getThemeClass()} space-y-6 shadow-xs`}>
                  {/* Chapter Header Banner */}
                  <div className="border-b-2 border-current/30 pb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                      Chapter {chapter.chapterNumber} Study Core • {chapter.boardWeightage}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif italic mt-1 font-bold">{chapter.title}</h3>
                    <p className={`mt-2 ${getMutedTextClass()} text-sm leading-relaxed font-normal`}>{chapter.summary}</p>
                  </div>

                  {/* Note Sections */}
                  <div className="space-y-6">
                    {chapter.notes.map((sec) => (
                      <div
                        key={sec.id}
                        className={`p-5 sm:p-6 border space-y-3.5 ${getInnerCardClass()}`}
                      >
                        <div className="flex items-baseline justify-between gap-2 border-b border-current/15 pb-2.5">
                          <h4 className="text-base sm:text-lg font-serif italic font-bold">
                            {sec.title}
                          </h4>
                          {sec.subheading && (
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${getMutedTextClass()}`}>
                              {sec.subheading}
                            </span>
                          )}
                        </div>

                        <p className={`leading-relaxed ${getFontSizeClass()} font-normal`}>
                          {sec.content}
                        </p>

                        {/* Key Points */}
                        {sec.keyPoints && sec.keyPoints.length > 0 && (
                          <div className={`p-4 border-l-4 border-blue-500 space-y-2 my-2 ${themeMode === 'light' ? 'bg-blue-50/70 text-slate-800' : themeMode === 'sepia' ? 'bg-[#F2DFC0] text-[#422006]' : 'bg-[#0B132B] text-slate-200'}`}>
                            <p className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                              <span>Key NCERT Points</span>
                            </p>
                            <ul className="space-y-1.5">
                              {sec.keyPoints.map((pt, pIdx) => (
                                <li key={pIdx} className="text-xs flex items-start gap-2 leading-relaxed">
                                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Formula / Reaction Highlight */}
                        {sec.formulaOrReaction && (
                          <div className="p-3 bg-[#0B132B] text-[#38BDF8] font-mono text-xs sm:text-sm font-bold flex items-center justify-between border border-[#38BDF8]/40 shadow-inner">
                            <span className="tracking-wide">{sec.formulaOrReaction}</span>
                            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-sans">Formula</span>
                          </div>
                        )}

                        {/* Board Exam Tip */}
                        {sec.boardExamTip && (
                          <div className="p-3.5 bg-yellow-950/40 text-yellow-300 border border-yellow-600/50 text-xs flex items-start gap-2.5">
                            <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold uppercase tracking-wider text-[10px] text-yellow-400">
                                CBSE Exam Tip:{' '}
                              </span>
                              <span className="text-yellow-200">{sec.boardExamTip}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: OVERVIEW & METADATA */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Metadata Summary Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-[#19263E] border border-[#273852] text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Uploaded By
                  </span>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#F8FAFC]" />
                    <span className="font-bold text-[#F8FAFC]">{resource.author}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Date Added
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#F8FAFC]" />
                    <span className="font-bold text-[#F8FAFC]">{resource.date}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Format & Size
                  </span>
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#F8FAFC]" />
                    <span className="font-bold text-[#F8FAFC] font-mono">
                      {resource.fileName} ({resource.fileSize})
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Verification Status
                  </span>
                  <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                    <FileCheck className="w-4 h-4" />
                    <span>CBSE 2026 Aligned</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-6 bg-[#111C2D] border border-[#273852] space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Detailed Notes Description
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed font-medium">
                  {resource.description}
                </p>
              </div>

              {/* Download Callout Card */}
              <div className="p-6 bg-[#19263E] border-2 border-dashed border-[#273852] text-center space-y-3">
                <FileText className="w-12 h-12 text-[#F8FAFC] mx-auto" />
                <div>
                  <p className="text-sm font-bold text-[#F8FAFC]">{resource.fileName}</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{resource.fileSize} • High Resolution Study Document</p>
                </div>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#111C2D] hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider rounded-none transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Study Material ({resource.fileSize})</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: FORMULAS & EXAM TIPS */}
          {activeTab === 'formulas' && (
            <div className="space-y-6">
              {/* Key Formulas Section */}
              <div className="p-6 bg-[#111C2D] border border-[#273852] space-y-4">
                <h4 className="text-base font-serif italic text-[#F8FAFC] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-yellow-600" />
                  <span>High-Yield Formulas & Equations for this Topic</span>
                </h4>

                {resource.keyFormulas && resource.keyFormulas.length > 0 ? (
                  <div className="space-y-2">
                    {resource.keyFormulas.map((f, i) => (
                      <div key={i} className="p-3 bg-[#3B82F6] text-white font-mono text-xs sm:text-sm font-bold select-all">
                        {f}
                      </div>
                    ))}
                  </div>
                ) : chapter?.formulas && chapter.formulas.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {chapter.formulas.map((f) => (
                      <div key={f.id} className="p-4 border border-[#273852] bg-[#090E17] space-y-2">
                        <p className="text-xs font-serif italic font-bold text-[#F8FAFC]">{f.name}</p>
                        <div className="p-2.5 bg-[#0B132B] text-[#38BDF8] font-mono text-xs sm:text-sm font-bold border border-[#38BDF8]/40 shadow-inner">{f.formula}</div>
                        <p className="text-[11px] text-slate-400">{f.examApplication}</p>
                      </div>
                    ))}
                  </div>
                ) : chapter?.reactions && chapter.reactions.length > 0 ? (
                  <div className="space-y-3">
                    {chapter.reactions.map((r) => (
                      <div key={r.id} className="p-4 border border-[#273852] bg-[#090E17] space-y-2">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span>{r.name}</span>
                          <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-300 border border-emerald-600/50">
                            {r.type}
                          </span>
                        </div>
                        <div className="p-2.5 bg-[#062419] text-[#34D399] font-mono text-xs sm:text-sm font-bold border border-[#10B981]/40 shadow-inner">{r.equation}</div>
                        <p className="text-[11px] text-slate-400">👁️ {r.observations}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No additional formula list recorded for this topic.</p>
                )}
              </div>

              {/* Topper & CBSE Exam Tips */}
              <div className="p-6 bg-yellow-950/40/80 border border-yellow-600/50 space-y-3 text-yellow-300">
                <h4 className="text-sm font-serif italic text-yellow-300 font-bold flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-yellow-700" />
                  <span>Topper Strategy & Board Marking Scheme Tips</span>
                </h4>

                {resource.examTips && resource.examTips.length > 0 ? (
                  <ul className="space-y-1.5 text-xs">
                    {resource.examTips.map((tip, tI) => (
                      <li key={tI} className="flex items-start gap-2">
                        <span className="font-bold text-yellow-800">👉</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                ) : chapter?.revisionOneShot?.commonMistakesToAvoid ? (
                  <div className="space-y-3 text-xs">
                    <p className="font-bold uppercase tracking-wider text-[10px] text-yellow-300">
                      Common Board Mistakes to Avoid:
                    </p>
                    <ul className="space-y-1">
                      {chapter.revisionOneShot.commonMistakesToAvoid.map((m, mI) => (
                        <li key={mI} className="flex items-start gap-2">
                          <span className="text-red-600 font-bold">✗</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-xs text-yellow-800">Review sign conventions, always write SI units, and balance chemical equations.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t-2 border-[#273852] bg-[#111C2D] flex items-center justify-between shrink-0">
          <button
            onClick={() => onToggleBookmark(resource.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider border rounded-none transition-all ${
              isBookmarked
                ? 'bg-yellow-100 text-yellow-300 border-yellow-400'
                : 'bg-[#090E17] text-[#F8FAFC] hover:bg-[#19263E] border-[#273852]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-yellow-600' : ''}`} />
            <span>{isBookmarked ? 'Saved in Bookmarks' : 'Save for Revision'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onSelectChapter(resource.chapterId);
              }}
              className="flex items-center gap-1.5 px-5 py-2 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-none transition-colors"
            >
              <span>Go to Full Chapter Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
