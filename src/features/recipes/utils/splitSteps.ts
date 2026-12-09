/** Lines that are only a heading like "STEP 1", "Step 2:" or "3." carry no instructions. */
const HEADING_ONLY = /^(step\s*)?\d+[.):]?$/i;
/**
 * "1. Preheat…", "Step 2: Mix…", "3) Bake…" → the number is dropped; we number steps ourselves.
 * A bare number needs punctuation after it, so "2 eggs go in first." keeps its "2".
 */
const LEADING_NUMBER = /^(?:step\s*\d+\s*[.):-]?|\d+\s*[.):-])\s+/i;
/** A single paragraph longer than this is split into sentences so it isn't a wall of text. */
const LONG_PARAGRAPH = 320;
const SENTENCES_PER_STEP = 2;

function splitLongParagraph(paragraph: string): string[] {
  // Split after ". ", "! " or "? " followed by a capital letter or digit.
  const sentences = paragraph.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
  const steps: string[] = [];
  for (let i = 0; i < sentences.length; i += SENTENCES_PER_STEP) {
    steps.push(sentences.slice(i, i + SENTENCES_PER_STEP).join(' '));
  }
  return steps;
}

/**
 * Turns TheMealDB's free-text instructions into short, numbered-ready steps.
 * Their text is inconsistent: some recipes use one line per step, some add
 * "STEP 1" headings, some are one long paragraph.
 */
export function splitSteps(instructions: string | null | undefined): string[] {
  if (!instructions) {
    return [];
  }

  const paragraphs = instructions
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0 && !HEADING_ONLY.test(line))
    .map(line => line.replace(LEADING_NUMBER, '').trim())
    .filter(line => line.length > 0);

  const onlyParagraph = paragraphs[0];
  if (paragraphs.length === 1 && onlyParagraph && onlyParagraph.length > LONG_PARAGRAPH) {
    return splitLongParagraph(onlyParagraph);
  }
  return paragraphs;
}
