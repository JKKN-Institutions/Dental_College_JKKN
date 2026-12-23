import { describe, expect, it } from 'vitest';
import { withAdmissionYear } from './admission-year';

describe('withAdmissionYear', () => {
  it('moves the admission cycle in a guide post', () => {
    const slug = 'mds-periodontics-2026-eligibility-fees-career-guide';
    expect(withAdmissionYear(slug, 'MDS Periodontics 2026: Eligibility, Fees & Career Guide')).toBe(
      'MDS Periodontics 2027: Eligibility, Fees & Career Guide',
    );
    expect(withAdmissionYear(slug, '<h3>Appear for NEET-MDS 2026</h3>')).toBe('<h3>Appear for NEET-MDS 2027</h3>');
  });

  it('keeps the real 2026 marks and the year in links', () => {
    const slug = 'neet-cutoff-for-bds-2026-category-wise-marks-college-list';
    const marks = 'BDS cut off 2026: Round 1 closed at 523 (OC). <a href="/blog/campus/x-2026/">x</a>';
    expect(withAdmissionYear(slug, marks)).toBe(marks);
  });

  it('leaves other posts and empty values alone', () => {
    expect(withAdmissionYear('some-other-post', 'BDS Admission 2026')).toBe('BDS Admission 2026');
    expect(withAdmissionYear('bds-admission-counselling-process-tamil-nadu-2026', null)).toBeNull();
  });
});
