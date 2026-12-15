// The searched question a campus post's Quick Answer box answers.
//
// The box prints the post's excerpt, written in MyJKKN. For a post listed here the question is shown
// above that excerpt, and the pair becomes FAQPage JSON-LD. The answer is never stored in this file,
// so the markup always repeats what the visitor reads. An excerpt that is not 40-55 words is treated
// as a summary, not an answer: the box then looks as it does on every other post and no FAQ is sent.

export interface QuickAnswerQuestion {
  question: string;
  /** Spoken Tanglish form, shown as "Also asked: ..."; never part of the JSON-LD. */
  voiceTanglish: string;
}

export const CAMPUS_QUICK_ANSWER: Readonly<Record<string, QuickAnswerQuestion>> = {
  // "bds vs mbbs": 474 impressions, position 8.6 (GSC, 2026-09-08..2026-12-06).
  'bds-vs-mbbs-salary-scope-which-is-better-after-neet': {
    question: 'What is the difference between BDS and MBBS?',
    voiceTanglish: 'BDS-kum MBBS-kum enna difference?',
  },
};

const MIN_WORDS = 40;
const MAX_WORDS = 55;

/** The question and its answer for this post, or null when there is nothing to mark up. */
export function quickAnswerFor(
  slug: string,
  excerpt: string | null,
): (QuickAnswerQuestion & { answer: string }) | null {
  if (!excerpt || !Object.prototype.hasOwnProperty.call(CAMPUS_QUICK_ANSWER, slug)) return null;
  const answer = excerpt.trim();
  const words = answer.split(/\s+/).length;
  if (words < MIN_WORDS || words > MAX_WORDS) return null;
  return { ...CAMPUS_QUICK_ANSWER[slug], answer };
}
