// The sourced BDS vs MBBS body: used only while the MyJKKN post holds the old table, and free of its unsourced figures.
import { describe, expect, it } from 'vitest';
import { BDS_VS_MBBS_DESCRIPTION, BDS_VS_MBBS_HTML, BDS_VS_MBBS_SLUG, isOldBdsVsMbbs } from './bds-vs-mbbs';
import { inlineCtaFor } from '../blog-inline-cta';
import { renderBlogBody } from '../blog-render';

describe('BDS vs MBBS post', () => {
  it('replaces only this post, and only while the old salary table is in it', () => {
    expect(isOldBdsVsMbbs(BDS_VS_MBBS_SLUG, '<p>Table 2: Indicative salary ranges</p>')).toBe(true);
    expect(isOldBdsVsMbbs(BDS_VS_MBBS_SLUG, '<p>New text</p>')).toBe(false);
    expect(isOldBdsVsMbbs(BDS_VS_MBBS_SLUG, undefined)).toBe(false);
    expect(isOldBdsVsMbbs('other', 'Table 2: Indicative salary ranges')).toBe(false);
  });

  it('has none of the unsourced figures and no government-quota amount', () => {
    for (const old of ['LPA', 'lakh per year', '27,000', '1,10,000', '600+', '18,073', '16,073', '2,50,000', 'Dental Council of India'])
      expect(BDS_VS_MBBS_HTML).not.toContain(old);
    expect(BDS_VS_MBBS_HTML).toContain('As Per Government Norm');
    expect(BDS_VS_MBBS_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it('keeps the lead tag, and the form sits right after the first section', () => {
    const { processedHtml } = renderBlogBody({ content: BDS_VS_MBBS_HTML });
    const cta = inlineCtaFor(BDS_VS_MBBS_SLUG, processedHtml);
    expect(cta?.sourcePage).toBe('blog-bds-vs-mbbs-salary-scope-which-is-better');
    expect(cta?.programmeKey).toBe('bds');
    expect(cta?.before).toContain('₹4,50,000');
    expect(cta?.after?.startsWith('<h2')).toBe(true);
    // the three small tables stay tables on a phone
    expect(processedHtml.match(/class="phone-table"/g)).toHaveLength(3);
  });
});
