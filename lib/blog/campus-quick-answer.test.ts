// Quick Answer question on a campus post - shown only when the MyJKKN excerpt really answers it.
import { describe, expect, it } from 'vitest';
import { CAMPUS_QUICK_ANSWER, quickAnswerFor } from './campus-quick-answer';

const SLUG = 'bds-vs-mbbs-salary-scope-which-is-better-after-neet';

// The excerpt that was live until this change: it describes the article, it answers nothing.
const SUMMARY =
  "A data-driven comparison of two of India's most sought-after healthcare careers — covering NEET cutoffs, salary trajectories over 10 years, work-life balance, and a clear decision framework for NEET 2026 aspirants.";

const ANSWER =
  'MBBS trains a doctor to treat the whole human body, while BDS trains a dental surgeon for the teeth, gums and jaws. MBBS takes 5.5 years (4.5 years plus a one-year internship); BDS takes 5 years, including a one-year internship. Both need NEET-UG. JKKN Dental College & Hospital offers BDS.';

const words = (n: number) => Array.from({ length: n }, (_, i) => `w${i}`).join(' ');

describe('quickAnswerFor', () => {
  it('returns the question with the excerpt, unchanged, as its answer', () => {
    expect(quickAnswerFor(SLUG, ANSWER)).toEqual({ ...CAMPUS_QUICK_ANSWER[SLUG], answer: ANSWER });
  });

  it('returns null for the old summary, so a summary is never marked up as an answer', () => {
    expect(quickAnswerFor(SLUG, SUMMARY)).toBeNull();
  });

  it('accepts 40 to 55 words and nothing outside that', () => {
    expect(quickAnswerFor(SLUG, words(39))).toBeNull();
    expect(quickAnswerFor(SLUG, words(40))).not.toBeNull();
    expect(quickAnswerFor(SLUG, words(55))).not.toBeNull();
    expect(quickAnswerFor(SLUG, words(56))).toBeNull();
  });

  it('returns null for an empty or missing excerpt', () => {
    expect(quickAnswerFor(SLUG, null)).toBeNull();
    expect(quickAnswerFor(SLUG, '   ')).toBeNull();
  });

  it('leaves every other post alone', () => {
    expect(quickAnswerFor('bds-vs-bams-bhms-bpt-after-neet', ANSWER)).toBeNull();
    expect(quickAnswerFor('constructor', ANSWER)).toBeNull();
  });
});
