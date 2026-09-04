import { UploadedResource } from '../types';
import { getChapterById, subjectMetadata } from '../data/allChapters';

export function downloadResource(resource: UploadedResource): boolean {
  try {
    if (resource.fileData && resource.fileData.startsWith('data:')) {
      // Direct file data URL download (PDF, Image, text)
      const a = document.createElement('a');
      a.href = resource.fileData;
      a.download = resource.fileName || `${resource.title.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return true;
    }

    // Generate readable Markdown/text study handout
    const chapter = getChapterById(resource.chapterId);
    const meta = subjectMetadata[resource.subject];

    let docContent = `# ${resource.title}\n`;
    docContent += `Subject: ${meta?.name || resource.subject} | Chapter: ${chapter?.title || resource.chapterId}\n`;
    docContent += `Author: ${resource.author} | Date: ${resource.date}\n`;
    docContent += `=========================================================\n\n`;
    docContent += `## Overview\n${resource.description}\n\n`;

    if (resource.notesText) {
      docContent += `## Detailed Revision Notes\n${resource.notesText}\n\n`;
    } else if (chapter) {
      docContent += `## NCERT Class 10 Chapter Summary\n`;
      chapter.notes.forEach((n) => {
        docContent += `### ${n.title}\n${n.content}\n`;
        if (n.keyPoints && n.keyPoints.length > 0) {
          docContent += `Key Highlights:\n` + n.keyPoints.map((p) => `- ${p}`).join('\n') + `\n`;
        }
        if (n.formulaOrReaction) {
          docContent += `Formula / Reaction: ${n.formulaOrReaction}\n`;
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

    docContent += `=========================================================\nClass 10 Science Notes • Shared via Class 10 Science Hub`;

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
    return true;
  } catch (err) {
    console.error('Error downloading resource:', err);
    return false;
  }
}
