import React, { useState } from 'react';
import { SubjectId, ResourceType, UploadedResource } from '../types';
import { allChapters, subjectMetadata } from '../data/allChapters';
import { X, Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (newResource: UploadedResource) => void;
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
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/_/g, ' '));
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setFileName(file.name);
      setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/_/g, ' '));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter a descriptive title for your notes.');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('Please provide a brief description of the notes contents.');
      return;
    }

    const newResource: UploadedResource = {
      id: `usr-${Date.now()}`,
      subject: selectedSubject,
      chapterId: selectedChapterId,
      type: resourceType,
      title: title.trim(),
      description: description.trim(),
      author: author.trim() || 'Class 10 Student',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      fileName: fileName || `${title.trim().replace(/\s+/g, '_')}.pdf`,
      fileSize: fileSize || '1.8 MB',
      likes: 1,
      views: 1,
    };

    onUploadSuccess(newResource);
    setSuccessMsg(true);

    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.5 },
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-xl border border-sky-200 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-sky-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-2xs">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Upload Science Notes</h2>
              <p className="text-xs text-slate-500 font-medium">Contribute handwritten notes or formula sheets for Class 10</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-700 hover:bg-sky-50 border border-sky-200 rounded-xl transition-all shadow-2xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 bg-white">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-900 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-teal-50 border border-teal-200 text-teal-900 text-xs rounded-xl flex items-center gap-2 font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Notes uploaded successfully to the Class 10 library!</span>
            </div>
          )}

          {/* 1. Subject Selector */}
          <div>
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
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
                    className={`py-2 px-3 border text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                        : 'bg-sky-50/50 hover:bg-sky-100/60 text-slate-800 border-sky-200'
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
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
              Chapter:
            </label>
            <select
              value={selectedChapterId}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-sky-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-500 transition-all"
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
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
              Resource Type:
            </label>
            <select
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value as ResourceType)}
              className="w-full px-3.5 py-2.5 bg-white border border-sky-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-500 transition-all"
            >
              <option value="handwritten">✍️ Handwritten Notes</option>
              <option value="notes">📘 Complete Chapter Notes</option>
              <option value="pdf">📄 PDF Study Material</option>
              <option value="formulas">🧮 Important Formulas / Formula Sheet</option>
              <option value="reactions">🧪 Important Reactions & Equations</option>
              <option value="diagrams">🧬 Labeled Diagrams</option>
              <option value="questions">❓ Important Exam Questions</option>
              <option value="practice">📝 Practice Questions & Worksheets</option>
              <option value="revision">⚡ Quick Revision Summary</option>
            </select>
          </div>

          {/* 4. Title */}
          <div>
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
              Title:
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Electricity Important Formulas and Circuit Tips"
              className="w-full px-3.5 py-2.5 bg-white border border-sky-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-500 transition-all"
            />
          </div>

          {/* 5. Author Name */}
          <div>
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
              Your Name / School (Optional):
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Riddhi Sen (Delhi Public School)"
              className="w-full px-3.5 py-2.5 bg-white border border-sky-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-500 transition-all"
            />
          </div>

          {/* 6. File Dropzone (Drag & Drop + Manual Selection) */}
          <div>
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
              File Attachment:
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-sky-500 bg-sky-50'
                  : 'border-sky-200 hover:border-sky-400 bg-sky-50/30'
              }`}
            >
              <input
                type="file"
                id="file-upload-input"
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
              />
              <label htmlFor="file-upload-input" className="cursor-pointer block">
                <FileText className="w-8 h-8 text-sky-600 mx-auto mb-1.5" />
                {fileName ? (
                  <div>
                    <p className="text-xs font-bold text-slate-900">{fileName}</p>
                    <p className="text-[10px] text-sky-700 uppercase tracking-wider font-medium">{fileSize} • Click to change file</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-medium text-slate-800">
                      Drag and drop PDF/Images here, or <span className="font-bold underline text-sky-600">browse files</span>
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">Supports PDF, JPEG, PNG (Max 25 MB)</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* 7. Description */}
          <div>
            <label className="block text-[10px] font-bold text-sky-800 uppercase tracking-wider mb-1.5">
              Description / Notes Summary:
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Important derivations, all 6 ray diagrams, solved previous year board numericals."
              className="w-full px-3.5 py-2 bg-white border border-sky-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-500 transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={successMsg}
              className="w-full py-3 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <Upload className="w-4 h-4" />
              <span>UPLOAD NOTES</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

