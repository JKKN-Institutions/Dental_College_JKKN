import { describe, expect, it } from 'vitest';
import { blockTagsBalanced } from './blog-inline-cta';
import { dressTables } from './blog-render';

const row = (tag: string, cells: string[]) =>
  `<tr>${cells.map((c) => `<${tag} colspan="1" rowspan="1"><p>${c}</p></${tag}>`).join('')}</tr>`;
const table = (head: string[], ...rows: string[][]) =>
  `<table style="min-width: 75px"><colgroup><col style="min-width: 25px"></colgroup><tbody>${row('th', head)}${rows.map((r) => row('td', r)).join('')}</tbody></table>`;
const words = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

describe('dressTables', () => {
  const cutoff = table(['Community', 'NEET mark', 'Seats'], ['OC', '523', '9'], ['BC', '513', '96']);
  const pay = table(['Stage', 'Setting & place', 'Typical earnings (annual)'], ['Starting', 'Corporate dental chain, hospital or a clinic of your own', 'Rs 10 lakh']);

  it('keeps every word in its order', () => {
    for (const html of [cutoff, pay]) expect(words(dressTables(html))).toBe(words(html));
  });

  it('turns the heading row into a thead and leaves a narrow table a table', () => {
    const out = dressTables(cutoff);
    expect(out).toContain('<thead><tr><th scope="col" colspan="1"');
    expect(out).toContain('class="phone-table"');
    expect(out).not.toContain('data-label');
  });

  it('gives a table that is too wide for a phone cards with the column names', () => {
    const out = dressTables(pay);
    expect(out).toContain('class="phone-cards"');
    expect(out).toContain('data-label="Setting & place" class="phone-wide"');
    expect(out.match(/data-label/g)).toHaveLength(2);
  });

  it('puts the number of a numbered list beside its name', () => {
    const out = dressTables(table(['#', 'Department', 'Duration', 'Key procedures'], ['1', 'Oral Surgery', '2 Months', 'Extractions, suturing, biopsies and local anaesthesia']));
    expect(out).toContain('class="phone-num"');
    expect(out).toContain('class="phone-title"');
    expect(out.match(/data-label/g)).toHaveLength(2);
  });

  it('leaves merged cells, uneven rows and a table in a table as written', () => {
    const merged = cutoff.replace('colspan="1"', 'colspan="2"');
    const uneven = table(['A', 'B', 'C'], ['1', '2']);
    expect(dressTables(merged)).toBe(`<div class="blog-table">${merged}</div>`);
    expect(dressTables(uneven)).toBe(`<div class="blog-table">${uneven}</div>`);
    const nested = `<table><tbody><tr><td>${cutoff}</td></tr></tbody></table>`;
    expect(dressTables(nested)).toBe(nested);
  });

  it('never leaves a tag open, so the enquiry box can still be placed', () => {
    expect(blockTagsBalanced(dressTables(cutoff + pay))).toBe(true);
  });
});
