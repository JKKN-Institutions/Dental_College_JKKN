'use client';

import { useMemo, useState } from 'react';
import {
  TN_MDS_COLLEGES,
  TN_MDS_SPECIALITIES,
  TN_MDS_TOTALS,
  TN_MDS_SOURCE,
  JKKN_MDS_CODE,
} from '@/data/tnMdsSeatMatrix';

/**
 * The official Tamil Nadu MDS seat matrix, rendered from data/tnMdsSeatMatrix.ts.
 *
 * Why this component exists rather than hand-written markup: the same 19 rows appear on the
 * seats page, the colleges page and the downloadable PDF. One source means the three can never
 * disagree, and a re-generated data file updates all of them at once.
 *
 * The source line is not decoration. Every competing page for these queries publishes a seat
 * count with no citation and no date; the citation is the differentiator, so it renders with
 * the table and not in a footer somebody can crop.
 */

type SortKey = 'total' | 'name';

/** Names on the phone cards. The first word alone, as in the laptop heading, would read "Oral" three times. */
const PHONE_NAME: Record<string, string> = {
  omfs: 'Oral Surgery',
  oralPathology: 'Oral Pathology',
  publicHealth: 'Public Health',
  oralMedicine: 'Oral Medicine',
};
/** The rest of the name for the laptop heading: "Oral" alone would stand there three times. */
const restOfName = (s: { key: string }) => PHONE_NAME[s.key]?.split(' ').slice(1).join(' ');
const phoneName = (s: { key: string; label: string }) => PHONE_NAME[s.key] ?? s.label.split(' ')[0];

export default function TnMdsSeatMatrixTable({
  compact = false,
  showSpecialities = true,
}: {
  compact?: boolean;
  showSpecialities?: boolean;
}) {
  const [sort, setSort] = useState<SortKey>('total');
  const [onlyGovt, setOnlyGovt] = useState<'all' | 'Government' | 'Self-financing'>('all');

  const rows = useMemo(() => {
    const r = TN_MDS_COLLEGES.filter((c) => onlyGovt === 'all' || c.kind === onlyGovt);
    return [...r].sort((a, b) =>
      sort === 'total' ? b.total - a.total : a.name.localeCompare(b.name),
    );
  }, [sort, onlyGovt]);

  const shown = compact ? rows.slice(0, 10) : rows;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#5f6b66]">
          Filter
        </span>
        {(['all', 'Government', 'Self-financing'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setOnlyGovt(k)}
            className={`min-h-[44px] rounded-[10px] border px-4 text-sm font-semibold transition-colors ${
              onlyGovt === k
                ? 'bg-[#0b6d41] text-white border-[#0b6d41]'
                : 'bg-white text-[#0b6d41] border-[#9fc4b0] hover:border-[#0b6d41]'
            }`}
          >
            {k === 'all' ? 'All colleges' : k}
          </button>
        ))}
        <div className="flex items-center gap-2 max-sm:w-full sm:ml-auto">
          <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#5f6b66]">
            Sort
          </span>
          <button
          type="button"
          onClick={() => setSort(sort === 'total' ? 'name' : 'total')}
          className="min-h-[44px] rounded-[10px] border px-4 text-sm font-semibold transition-colors border-[#9fc4b0] bg-white text-[#0b6d41] hover:border-[#0b6d41]"
        >
          {sort === 'total' ? 'By seats' : 'By name'}
        </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-[#d9e4dc] bg-white">
        <table className="seat-cards w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
          <caption className="sr-only">
            Sanctioned MDS intake for the academic year {TN_MDS_SOURCE.academicYear} in dental
            colleges affiliated to {TN_MDS_SOURCE.authority}
          </caption>
          <thead>
            <tr className="bg-[#e4f3ea] text-left text-[#032816]">
              <th scope="col" className="min-w-[180px] px-3 py-3 font-semibold whitespace-nowrap first:pl-4">
                College
              </th>
              <th scope="col" className="px-3 py-3 font-semibold whitespace-nowrap first:pl-4">
                Location
              </th>
              <th scope="col" className="px-3 py-3 font-semibold whitespace-nowrap first:pl-4">
                Type
              </th>
              {showSpecialities &&
                TN_MDS_SPECIALITIES.map((s) => (
                  <th
                    key={s.key}
                    scope="col"
                    className="px-1.5 xl:px-1 py-3 text-center align-bottom text-[13px] xl:text-xs xl:tracking-[-0.01em] font-semibold leading-tight whitespace-nowrap after:block after:content-[attr(data-rest)] max-xl:[writing-mode:vertical-rl] max-xl:rotate-180 max-xl:py-2 max-xl:text-left"
                    title={s.label}
                    data-rest={restOfName(s)}
                  >
                    {s.label.split(' ')[0]}
                  </th>
                ))}
              <th scope="col" className="py-3 pl-3 pr-4 text-right font-semibold whitespace-nowrap">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((c) => {
              const isJkkn = c.code === JKKN_MDS_CODE;
              return (
                <tr
                  key={c.code}
                  className={
                    isJkkn
                      ? 'bg-[#e4f3ea] font-semibold'
                      : 'bg-white hover:bg-[#f3f9f5]'
                  }
                >
                  <th scope="row" className="py-3 pl-4 pr-3 text-left font-semibold text-[#032816]">
                    {c.name}
                  </th>
                  <td className="px-3 py-3 text-[#46564d]">
                    {c.location || '—'}
                  </td>
                  <td className="px-3 py-3 text-[#46564d] xl:whitespace-nowrap">{c.kind}</td>
                  {showSpecialities &&
                    TN_MDS_SPECIALITIES.map((s) => (
                      <td
                        key={s.key}
                        data-label={phoneName(s)}
                        className={`seat-count px-2 py-3 text-center tabular-nums text-[#46564d] ${
                          c.seats[s.key as keyof typeof c.seats] ? '' : 'seat-none'
                        }`}
                      >
                        {c.seats[s.key as keyof typeof c.seats]}
                      </td>
                    ))}
                  <td data-label="Total" className="seat-total py-3 pl-3 pr-4 text-right tabular-nums font-bold text-[#0b6d41]">
                    {c.total}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-[#f3f9f5] font-bold text-[#032816] [&>*]:border-t-2 [&>*]:border-[#0b6d41]">
              <th scope="row" className="py-3 pl-4 pr-3 text-left">
                Tamil Nadu total
              </th>
              <td className="px-3 py-3" />
              <td className="px-3 py-3 font-semibold text-[#46564d]">
                {TN_MDS_TOTALS.governmentColleges} government + {TN_MDS_TOTALS.selfFinancingColleges}{' '}
                self-financing
              </td>
              {showSpecialities &&
                TN_MDS_SPECIALITIES.map((s) => (
                  <td key={s.key} data-label={phoneName(s)} className="seat-count px-2 py-3 text-center tabular-nums">
                    {s.seats}
                  </td>
                ))}
              <td data-label="Total" className="seat-total py-3 pl-3 pr-4 text-right tabular-nums text-[#0b6d41]">
                {TN_MDS_TOTALS.seats}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="mt-3 text-sm text-[#5f6b66] leading-relaxed">
        <strong>Source:</strong> {TN_MDS_SOURCE.authority} —{' '}
        <a
          href={TN_MDS_SOURCE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0b6d41] underline underline-offset-[3px] hover:no-underline"
        >
          {TN_MDS_SOURCE.document}
        </a>
        . Retrieved {TN_MDS_SOURCE.retrieved}. {TN_MDS_SOURCE.scopeNote}
      </p>
    </div>
  );
}
