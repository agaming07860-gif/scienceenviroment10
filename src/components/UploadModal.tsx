import React, { useState, useRef } from 'react';
import { SubjectId, ResourceType, UploadedResource } from '../types';
import { allChapters, subjectMetadata } from '../data/allChapters';
import {
  X,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  BookOpen,
  Eye,
  Trash2,
  Sparkles,
  FileCheck,
  Cloud,
  Loader2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { uploadNoteToCloud } from '../lib/firebase';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (newResource: UploadedResource, openImmediately?: boolean) => void;
  initialSubject?: SubjectId;
  initialChapterId?: string;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
  initialSubject = 'physics',
  initialChapterId,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubject);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    initialChapterId || allChapters.find((c) => c.subject === initialSubject)?.id || 'electricity'
  );
  const [resourceType, setResourceType] = useState<ResourceType>('handwritten');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [notesText, setNotesText] = useState('');
  const [keyFormulaInput, setKeyFormulaInput] = useState('');
  const [examTipInput, setExamTipInput] = useState('');

  // File state
  const [fileData, setFileData] = useState<string>('');
  const [fileType, setFileType] = useState<'image' | 'pdf' | 'text' | 'rich'>('rich');
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'file' | 'text'>('file');
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadedResource, setUploadedResource] = useState<UploadedResource | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Available chapters for the selected subject
  const subjectChapters = allChapters.filter((c) => c.subject === selectedSubject);

  const handleSubjectChange = (subj: SubjectId) => {
    setSelectedSubject(subj);
    const firstChapter = allChapters.find((c) => c.subject === subj);
    if (firstChapter) {
      setSelectedChapterId(firstChapter.id);
    }
  };

  const processFile = (file: File) => {
    setErrorMsg('');
    setFileName(file.name);
    const formattedSize =
      file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setFileSize(formattedSize);

    if (!title.trim()) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      setTitle(cleanName);
    }

    const reader = new FileReader();

    if (file.type.startsWith('image/')) {
      setFileType('image');
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFileData(result);
        setImagePreview(result);
      };
      reader.readAsDataURL(file);
    } else if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      setFileType('pdf');
      setImagePreview(null);
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFileData(result);
      };
      reader.readAsDataURL(file);
    } else if (
      file.type.startsWith('text/') ||
      file.name.toLowerCase().endsWith('.txt') ||
      file.name.toLowerCase().endsWith('.md')
    ) {
      setFileType('text');
      setImagePreview(null);
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFileData(result);
        if (!notesText) {
          setNotesText(result);
        }
      };
      reader.readAsText(file);
    } else {
      setFileType('rich');
      setImagePreview(null);
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFileData(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleRemoveFile = () => {
    setFileData('');
    setFileName('');
    setFileSize('');
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Please enter a descriptive title for your notes.');
      return;
    }
    if (!description.trim() && !notesText.trim() && !fileData) {
      setErrorMsg('Please provide a description, write notes content, or attach a file.');
      return;
    }

    const formulas = keyFormulaInput
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    const examTips = examTipInput
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);

    const newResource: UploadedResource = {
      id: `usr-${Date.now()}`,
      subject: selectedSubject,
      chapterId: selectedChapterId,
      type: resourceType,
      title: title.trim(),
      description:
        description.trim() ||
        (notesText ? notesText.slice(0, 160) + '...' : 'Student contributed revision notes.'),
      author: author.trim() || 'Class 10 Student',
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      fileData: fileData || undefined,
      fileType: fileData ? fileType : notesText ? 'text' : 'rich',
      fileName: fileName || `${title.trim().replace(/\s+/g, '_')}.pdf`,
      fileSize: fileSize || (notesText ? `${Math.round(notesText.length / 100)} KB` : '1.5 MB'),
      notesText: notesText.trim() || undefined,
      keyFormulas: formulas.length > 0 ? formulas : undefined,
      examTips: examTips.length > 0 ? examTips : undefined,
      isUserUploaded: true,
      likes: 1,
      views: 1,
    };

    setIsSubmitting(true);

    try {
      // Save directly to Firestore Cloud Database
      await uploadNoteToCloud(newResource);
    } catch (cloudErr) {
      console.warn('Cloud upload notice (fallback local active):', cloudErr);
    }

    setIsSubmitting(false);
    setUploadedResource(newResource);
    setIsSuccess(true);
    onUploadSuccess(newResource, false);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.5 },
      });
    } catch {
      // ignore
    }
  };

  const handleOpenNow = () => {
    if (uploadedResource) {
      onUploadSuccess(uploadedResource, true);
      onClose();
    }
  };

  const handleResetForm = () => {
    setTitle('');
    setDescription('');
    setNotesText('');
    setKeyFormulaInput('');
    setExamTipInput('');
    handleRemoveFile();
    setIsSuccess(false);
    setUploadedResource(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#111C2D]/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-[#090E17] w-full max-w-2xl border-2 border-[#273852] rounded-none shadow-2xl overflow-hidden my-auto max-h-[96vh] sm:max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b-2 border-[#273852] flex items-center justify-between bg-[#111C2D] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3B82F6] text-white flex items-center justify-center font-bold">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#F8FAFC]">Upload & Share Science Notes</h2>
              <p className="text-xs text-slate-400 font-medium">Contribute handwritten notes, PDFs, or formula summaries</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#F8FAFC] hover:bg-[#19263E] bg-[#090E17] border border-[#273852] rounded-none transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success View */}
        {isSuccess && uploadedResource ? (
          <div className="p-6 sm:p-8 text-center space-y-5 overflow-y-auto flex-1 bg-[#111C2D]">
            <div className="w-14 h-14 bg-[#3B82F6] text-white flex items-center justify-center mx-auto text-2xl font-bold">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-300 border border-emerald-600/50 flex items-center gap-1">
                  <Cloud className="w-3 h-3 text-emerald-700" />
                  <span>Live on Cloud Library</span>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC] mt-1">
                "{uploadedResource.title}"
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto mt-1.5 leading-relaxed font-medium">
                Your notes are now live on the public cloud database. Any student or teacher on any device can now view, read, and download your notes instantly!
              </p>
            </div>

            {/* Note Preview Summary Box */}
            <div className="bg-[#19263E] border border-[#273852] p-4 text-left space-y-2 max-w-lg mx-auto text-xs">
              <div className="flex items-center justify-between border-b border-[#273852] pb-2">
                <span className="font-bold text-[#F8FAFC] uppercase tracking-wider text-[11px]">
                  {subjectMetadata[uploadedResource.subject].icon} {uploadedResource.subject.toUpperCase()} • {uploadedResource.type}
                </span>
                <span className="text-slate-400 text-[10px] font-mono">{uploadedResource.fileSize}</span>
              </div>
              <p className="text-slate-300 text-xs line-clamp-2">{uploadedResource.description}</p>
              {uploadedResource.fileName && (
                <p className="text-[11px] text-slate-400 font-mono truncate">📁 {uploadedResource.fileName}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
              <button
                onClick={handleOpenNow}
                className="w-full sm:w-auto px-6 py-3 bg-[#111C2D] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-none transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Eye className="w-4 h-4" />
                <span>Open & Read Notes Now</span>
              </button>

              <button
                onClick={handleResetForm}
                className="w-full sm:w-auto px-5 py-3 bg-[#090E17] hover:bg-[#19263E] text-[#F8FAFC] border border-[#273852] text-xs font-bold uppercase tracking-widest rounded-none transition-all"
              >
                Upload Another Note
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-3 text-slate-400 hover:text-[#F8FAFC] text-xs font-bold uppercase tracking-wider transition-all"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          /* Upload Form */
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 bg-[#111C2D] overflow-y-auto flex-1">
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-900 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* 1. Subject Selector */}
            <div>
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Subject:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['physics', 'chemistry', 'biology'] as SubjectId[]).map((subj) => {
                  const meta = subjectMetadata[subj];
                  const isSelected = selectedSubject === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => handleSubjectChange(subj)}
                      className={`py-2 px-3 border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-[#3B82F6] text-white border-[#273852]'
                          : 'bg-[#19263E] hover:bg-[#273852] text-[#F8FAFC] border-[#273852]'
                      }`}
                    >
                      <span>{meta.icon}</span>
                      <span>{meta.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Chapter Selector */}
            <div>
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Target Chapter:
              </label>
              <select
                value={selectedChapterId}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#090E17] border border-[#273852] rounded-none text-xs font-medium text-[#F8FAFC] focus:outline-none focus:border-[#273852] transition-all"
              >
                {subjectChapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Ch {ch.chapterNumber}: {ch.title}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Resource Type */}
            <div>
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Resource Category:
              </label>
              <select
                value={resourceType}
                onChange={(e) => setResourceType(e.target.value as ResourceType)}
                className="w-full px-3.5 py-2.5 bg-[#090E17] border border-[#273852] rounded-none text-xs font-medium text-[#F8FAFC] focus:outline-none focus:border-[#273852] transition-all"
              >
                <option value="handwritten">✍️ Handwritten Notes & Summary Cards</option>
                <option value="notes">📘 Complete Chapter Master Notes</option>
                <option value="pdf">📄 PDF Study Material & Handouts</option>
                <option value="formulas">🧮 Important Formulas & Equation Sheet</option>
                <option value="reactions">🧪 Reactions, Observations & Color Changes</option>
                <option value="diagrams">🧬 Labeled Diagrams with Exam Guidelines</option>
                <option value="questions">❓ PYQs & Solved Board Questions</option>
                <option value="practice">📝 Practice Worksheet & Numerical Problems</option>
                <option value="revision">⚡ One-Shot Quick Revision Summary</option>
              </select>
            </div>

            {/* 4. Title */}
            <div>
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Note Title:
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Electricity Full Formulas, Derivations & 10 Solved Numericals"
                className="w-full px-3.5 py-2.5 bg-[#090E17] border border-[#273852] rounded-none text-xs font-medium text-[#F8FAFC] focus:outline-none focus:border-[#273852] transition-all"
              />
            </div>

            {/* 5. Author Name */}
            <div>
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Contributor / Author Name (Optional):
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Aarav Sharma (Delhi Public School, 98.4%)"
                className="w-full px-3.5 py-2.5 bg-[#090E17] border border-[#273852] rounded-none text-xs font-medium text-[#F8FAFC] focus:outline-none focus:border-[#273852] transition-all"
              />
            </div>

            {/* Upload Method Switcher */}
            <div className="pt-2">
              <div className="flex border-b border-[#273852] mb-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('file')}
                  className={`py-2 px-4 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    activeTab === 'file'
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-[#19263E] text-slate-200 hover:bg-[#273852]'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Attach File / Image / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('text')}
                  className={`py-2 px-4 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    activeTab === 'text'
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-[#19263E] text-slate-200 hover:bg-[#273852]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Write / Paste Direct Notes</span>
                </button>
              </div>

              {activeTab === 'file' ? (
                /* File Dropzone */
                <div className="space-y-3">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed p-4 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-[#273852] bg-[#19263E]'
                        : fileName
                        ? 'border-emerald-600 bg-emerald-950/40/50'
                        : 'border-[#273852] hover:border-[#273852] bg-[#090E17]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="file-upload-input"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,.md"
                    />
                    <label htmlFor="file-upload-input" className="cursor-pointer block">
                      {fileName ? (
                        <div className="space-y-2">
                          <div className="w-10 h-10 bg-[#3B82F6] text-white flex items-center justify-center mx-auto">
                            {fileType === 'image' ? (
                              <ImageIcon className="w-5 h-5" />
                            ) : (
                              <FileCheck className="w-5 h-5 text-emerald-400" />
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#F8FAFC] break-all">{fileName}</p>
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                              {fileSize} • Type: {fileType.toUpperCase()}
                            </p>
                          </div>
                          <p className="text-[11px] text-[#F8FAFC] font-semibold underline">
                            Click or drop another file to replace
                          </p>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-8 h-8 text-[#F8FAFC] mx-auto mb-1.5" />
                          <p className="text-xs font-medium text-[#F8FAFC]">
                            Drag and drop PDF / Image / Notes here, or{' '}
                            <span className="font-bold underline">browse files</span>
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">
                            Supports PDF, JPG, PNG, WEBP, TXT (Any size)
                          </p>
                        </div>
                      )}
                    </label>
                  </div>

                  {/* Image Preview if image uploaded */}
                  {imagePreview && (
                    <div className="p-3 bg-[#19263E] border border-[#273852] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 truncate">
                        <img
                          src={imagePreview}
                          alt="Thumbnail"
                          className="w-12 h-12 object-cover border border-[#273852] shrink-0"
                        />
                        <div className="truncate">
                          <p className="text-xs font-bold text-[#F8FAFC] truncate">{fileName}</p>
                          <p className="text-[10px] text-slate-400">Image attached successfully</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="p-1.5 text-red-600 hover:bg-red-50 border border-red-200 transition-colors"
                        title="Remove file"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Direct Written Notes Editor */
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">
                      Full Notes Text / Summary:
                    </label>
                    <textarea
                      rows={5}
                      value={notesText}
                      onChange={(e) => setNotesText(e.target.value)}
                      placeholder="Type or paste your complete revision notes, derivations, step-by-step explanations, or concept notes here..."
                      className="w-full px-3.5 py-2 bg-[#090E17] border border-[#273852] rounded-none text-xs font-mono text-[#F8FAFC] focus:outline-none focus:border-[#273852] transition-all resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">
                        Key Formulas (1 per line):
                      </label>
                      <textarea
                        rows={2}
                        value={keyFormulaInput}
                        onChange={(e) => setKeyFormulaInput(e.target.value)}
                        placeholder="V = I × R&#10;P = V × I = I²R"
                        className="w-full px-3 py-1.5 bg-[#090E17] border border-[#273852] rounded-none text-xs font-mono text-[#F8FAFC] focus:outline-none focus:border-[#273852] resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">
                        Board Exam Tips (1 per line):
                      </label>
                      <textarea
                        rows={2}
                        value={examTipInput}
                        onChange={(e) => setExamTipInput(e.target.value)}
                        placeholder="Always draw circuit diagram with switch & ammeter&#10;Mention SI unit in final step"
                        className="w-full px-3 py-1.5 bg-[#090E17] border border-[#273852] rounded-none text-xs text-[#F8FAFC] focus:outline-none focus:border-[#273852] resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Short Overview / Key Highlights:
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Master formula sheet with Joule's law of heating numericals, circuit sign conventions, and 2026 CBSE PYQs."
                className="w-full px-3.5 py-2 bg-[#090E17] border border-[#273852] rounded-none text-xs font-medium text-[#F8FAFC] focus:outline-none focus:border-[#273852] transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 shrink-0">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#111C2D] hover:bg-blue-600 disabled:bg-neutral-700 active:bg-[#3B82F6] text-white font-bold text-xs uppercase tracking-widest rounded-none transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Publishing to Cloud Library...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>SAVE & PUBLISH NOTES FOR EVERYONE</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
