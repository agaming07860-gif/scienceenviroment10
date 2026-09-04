import { Chapter } from '../types';
import { subjectMetadata } from '../data/allChapters';

/**
 * Formats the entire chapter into a clean, comprehensive study document
 * that includes summary, all notes, formulas, reactions, diagrams, and exam tips.
 */
export function formatWholeChapterText(chapter: Chapter): string {
  const meta = subjectMetadata[chapter.subject];
  const subjectName = meta?.name || chapter.subject.toUpperCase();

  let text = `=========================================================\n`;
  text += `CLASS 10 SCIENCE (NCERT / CBSE STANDARD)\n`;
  text += `CHAPTER ${chapter.chapterNumber}: ${chapter.title.toUpperCase()}\n`;
  text += `SUBJECT: ${subjectName} | BOARD WEIGHTAGE: ${chapter.boardWeightage}\n`;
  text += `=========================================================\n\n`;

  if (chapter.tagline) {
    text += `TAGLINE: ${chapter.tagline}\n\n`;
  }

  text += `---------------------------------------------------------\n`;
  text += `1. CHAPTER OVERVIEW & SUMMARY\n`;
  text += `---------------------------------------------------------\n`;
  text += `${chapter.summary}\n\n`;

  text += `---------------------------------------------------------\n`;
  text += `2. KEY SUBTOPICS COVERED\n`;
  text += `---------------------------------------------------------\n`;
  chapter.subtopics.forEach((sub, i) => {
    text += `${i + 1}. ${sub}\n`;
  });
  text += `\n`;

  text += `---------------------------------------------------------\n`;
  text += `3. COMPREHENSIVE CONCEPT NOTES & THEORY\n`;
  text += `---------------------------------------------------------\n\n`;
  chapter.notes.forEach((sec, idx) => {
    text += `Section ${idx + 1}: ${sec.title}\n`;
    if (sec.subheading) {
      text += `[${sec.subheading}]\n`;
    }
    text += `${sec.content}\n\n`;

    if (sec.keyPoints && sec.keyPoints.length > 0) {
      text += `Key Takeaways:\n`;
      sec.keyPoints.forEach((p) => {
        text += `  • ${p}\n`;
      });
      text += `\n`;
    }

    if (sec.formulaOrReaction) {
      text += `Key Formula / Equation:\n`;
      text += `  >>> ${sec.formulaOrReaction}\n\n`;
    }

    if (sec.boardExamTip) {
      text += `💡 Board Exam Tip:\n`;
      text += `  ${sec.boardExamTip}\n\n`;
    }

    text += `------------------------------------\n\n`;
  });

  if (chapter.formulas && chapter.formulas.length > 0) {
    text += `---------------------------------------------------------\n`;
    text += `4. FORMULAS & NUMERICAL RULES\n`;
    text += `---------------------------------------------------------\n\n`;
    chapter.formulas.forEach((f, idx) => {
      text += `${idx + 1}. ${f.name}\n`;
      text += `   Formula: ${f.formula}\n`;
      text += `   SI Unit: ${f.unit}\n`;
      if (f.variables && f.variables.length > 0) {
        text += `   Variables: ${f.variables.join(', ')}\n`;
      }
      text += `   Exam Application: ${f.examApplication}\n`;
      if (f.keyTip) {
        text += `   Exam Tip: ${f.keyTip}\n`;
      }
      text += `\n`;
    });
  }

  if (chapter.reactions && chapter.reactions.length > 0) {
    text += `---------------------------------------------------------\n`;
    text += `5. BALANCED CHEMICAL REACTIONS & OBSERVATIONS\n`;
    text += `---------------------------------------------------------\n\n`;
    chapter.reactions.forEach((r, idx) => {
      text += `${idx + 1}. ${r.name} (${r.type})\n`;
      text += `   Equation: ${r.equation}\n`;
      text += `   Observations: ${r.observations}\n`;
      if (r.balancingNote) {
        text += `   Balancing Note: ${r.balancingNote}\n`;
      }
      if (r.boardPYQNote) {
        text += `   Board PYQ: ${r.boardPYQNote}\n`;
      }
      text += `\n`;
    });
  }

  if (chapter.diagrams && chapter.diagrams.length > 0) {
    text += `---------------------------------------------------------\n`;
    text += `6. HIGH-YIELD LABELED DIAGRAMS\n`;
    text += `---------------------------------------------------------\n\n`;
    chapter.diagrams.forEach((d, idx) => {
      text += `${idx + 1}. ${d.title}\n`;
      text += `   Description: ${d.description}\n`;
      if (d.keyLabels && d.keyLabels.length > 0) {
        text += `   Key Labels: ${d.keyLabels.map((l) => `${l.label} (${l.description})`).join('; ')}\n`;
      }
      if (d.drawingTips && d.drawingTips.length > 0) {
        text += `   Drawing Tips:\n` + d.drawingTips.map((t) => `     - ${t}`).join('\n') + `\n`;
      }
      text += `\n`;
    });
  }

  if (chapter.revisionOneShot) {
    text += `---------------------------------------------------------\n`;
    text += `7. ONE-SHOT QUICK REVISION & EXAM TRIGGERS\n`;
    text += `---------------------------------------------------------\n\n`;
    if (chapter.revisionOneShot.keyTakeaways?.length) {
      text += `Key Takeaways:\n`;
      chapter.revisionOneShot.keyTakeaways.forEach((k) => {
        text += `  ✓ ${k}\n`;
      });
      text += `\n`;
    }
    if (chapter.revisionOneShot.commonMistakesToAvoid?.length) {
      text += `Common Mistakes to Avoid in Boards:\n`;
      chapter.revisionOneShot.commonMistakesToAvoid.forEach((m) => {
        text += `  ⚠️ ${m}\n`;
      });
      text += `\n`;
    }
  }

  if (chapter.activities && chapter.activities.length > 0) {
    text += `---------------------------------------------------------\n`;
    text += `8. NCERT PRACTICAL ACTIVITIES (IN SEQUENCE)\n`;
    text += `---------------------------------------------------------\n\n`;
    chapter.activities.forEach((act) => {
      text += `[${act.activityNumber}] ${act.title}\n`;
      text += `Objective: ${act.objective}\n`;
      if (act.materialsRequired && act.materialsRequired.length > 0) {
        text += `Materials: ${act.materialsRequired.join(', ')}\n`;
      }
      text += `Observation: ${act.observation}\n`;
      if (act.chemicalEquationOrFormula) {
        text += `Chemical Equation / Formula:\n  ${act.chemicalEquationOrFormula}\n`;
      }
      text += `Conclusion & Inference: ${act.conclusionAndInference}\n`;
      if (act.boardQuestionsAndViva && act.boardQuestionsAndViva.length > 0) {
        text += `High-Yield Board Viva & PYQ Questions:\n`;
        act.boardQuestionsAndViva.forEach((v) => {
          text += `  Q: ${v.question}\n  A: ${v.answer}\n`;
        });
      }
      if (act.precautions && act.precautions.length > 0) {
        text += `Precautions: ${act.precautions.join(' | ')}\n`;
      }
      text += `\n`;
    });
  }

  if (chapter.questions && chapter.questions.length > 0) {
    text += `---------------------------------------------------------\n`;
    text += `9. MUST-PRACTICE BOARD EXAM QUESTIONS\n`;
    text += `---------------------------------------------------------\n\n`;
    chapter.questions.forEach((q, idx) => {
      text += `Q${idx + 1} [${q.marks} Mark${q.marks > 1 ? 's' : ''}] (${q.keyConcept})\n`;
      text += `Question: ${q.question}\n`;
      if (q.options) {
        q.options.forEach((opt, optI) => {
          text += `  ${String.fromCharCode(65 + optI)}. ${opt}\n`;
        });
      }
      text += `Answer: ${q.answer}\n\n`;
    });
  }

  text += `=========================================================\n`;
  text += `End of Chapter ${chapter.chapterNumber} Study Sheet • ScienceWallah\n`;
  text += `=========================================================\n`;

  return text;
}

/**
 * Copies the entire formatted chapter to clipboard with fallback for iframes.
 */
export async function copyWholeChapterToClipboard(chapter: Chapter): Promise<boolean> {
  const fullText = formatWholeChapterText(chapter);

  // Try modern Clipboard API
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(fullText);
      return true;
    } catch {
      // Continue to fallback
    }
  }

  // Fallback using temporary textarea (safe inside sandboxed iframes)
  try {
    const textArea = document.createElement('textarea');
    textArea.value = fullText;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    textArea.style.top = '-9999px';
    textArea.setAttribute('readonly', '');
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error('Failed to copy chapter text', err);
    return false;
  }
}

/**
 * Robust chapter matching algorithm:
 * - Matches chapter numbers: "chapter 1", "ch 1", "ch1", "1"
 * - Matches subjects: "physics", "chemistry", "chem", "biology", "bio"
 * - Matches titles, summaries, taglines, subtopics, and note sections
 * - Matches multi-word combinations: e.g. "electricity chapter", "chemical reactions", "light notes"
 */
export function matchChapter(chapter: Chapter, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return false;

  // Clean alphanumeric string
  const cleanQ = q.replace(/[^a-z0-9\s]/g, ' ').trim();
  const tokens = cleanQ.split(/\s+/).filter(Boolean);

  const chNumStr = chapter.chapterNumber.toString();
  const chNumPatterns = [
    `chapter ${chNumStr}`,
    `ch ${chNumStr}`,
    `ch${chNumStr}`,
    `chapter${chNumStr}`,
    `chap ${chNumStr}`,
    `chap${chNumStr}`,
    `c${chNumStr}`,
  ];

  // Direct chapter number match
  if (chNumPatterns.some((pattern) => q.includes(pattern) || pattern.includes(q))) {
    return true;
  }

  // Exact number search if query is purely numeric (e.g. "1", "10")
  if (q === chNumStr) {
    return true;
  }

  const titleLower = chapter.title.toLowerCase();
  if (titleLower.includes(q)) return true;

  // Subject variations (e.g., "chem", "bio", "physics")
  const subjectAliases: Record<string, string[]> = {
    physics: ['physics', 'phy', 'optics'],
    chemistry: ['chemistry', 'chem'],
    biology: ['biology', 'bio', 'life'],
  };

  const aliases = subjectAliases[chapter.subject] || [chapter.subject];
  const queryMentionsSubject = aliases.some((a) => q.includes(a));

  // If user searched "chem chapter 1" or "physics 12"
  if (queryMentionsSubject && (q.includes(chNumStr) || tokens.includes(chNumStr))) {
    return true;
  }

  // Check tagline & summary
  if (chapter.tagline && chapter.tagline.toLowerCase().includes(q)) return true;
  if (chapter.summary.toLowerCase().includes(q)) return true;

  // Check subtopics
  if (chapter.subtopics.some((s) => s.toLowerCase().includes(q))) return true;

  // Check notes titles or content
  if (chapter.notes.some((n) => n.title.toLowerCase().includes(q) || (n.subheading && n.subheading.toLowerCase().includes(q)))) {
    return true;
  }

  // Check formulas / reactions if available
  if (chapter.formulas?.some((f) => f.name.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q))) {
    return true;
  }
  if (chapter.reactions?.some((r) => r.name.toLowerCase().includes(q) || r.equation.toLowerCase().includes(q))) {
    return true;
  }
  if (chapter.diagrams?.some((d) => d.title.toLowerCase().includes(q))) {
    return true;
  }
  if (
    chapter.activities?.some(
      (a) =>
        a.activityNumber.toLowerCase().includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.observation.toLowerCase().includes(q) ||
        (a.chemicalEquationOrFormula && a.chemicalEquationOrFormula.toLowerCase().includes(q))
    )
  ) {
    return true;
  }

  // Multi-token matching: if all search tokens match any chapter fields
  if (tokens.length > 1) {
    const combinedText = `
      ${chapter.title} 
      chapter ${chapter.chapterNumber} 
      ch ${chapter.chapterNumber} 
      ${chapter.subject} 
      ${chapter.tagline || ''} 
      ${chapter.summary} 
      ${chapter.subtopics.join(' ')}
    `.toLowerCase();

    const allTokensPresent = tokens.every((token) => combinedText.includes(token));
    if (allTokensPresent) return true;
  }

  return false;
}
