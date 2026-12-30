import { Fragment } from 'react';
import Image from 'next/image';
import type { FacultyMember } from '@/data/facultyDirectory';

function initialsOf(name: string) {
  return name
    .replace(/^(dr|mr|mrs|ms)\.?\s*/i, '')
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

// "T.Ganeshamoorthy" is one long word to the browser: on a phone it pushed the last column out of the
// screen (UI check 2026-12-29, #2). This allows a line break after each full stop; the text is the same.
function breakAfterDots(name: string) {
  const parts = name.split('.');
  return parts.map((part, i) =>
    i < parts.length - 1 ? (
      <Fragment key={i}>
        {`${part}.`}
        <wbr />
      </Fragment>
    ) : (
      part
    ),
  );
}

// Set to true to bring back the Photo column (photos live in public/images/faculty/).
const SHOW_PHOTO_COLUMN = false;

interface FacultyTableProps {
  departmentName: string;
  members: FacultyMember[];
}

// On a phone four columns left room for 12 px letters only. Below 640 px every member is two lines:
// number and name, then designation on the left and qualification on the right. The roles keep it a
// table for screen readers (a row that is laid out as a grid is no longer one to the browser).
export default function FacultyTable({ departmentName, members }: FacultyTableProps) {
  return (
    <div className="overflow-x-auto rounded-[14px] border border-[#d9e4dc] bg-white">
      <table role="table" className="w-full border-collapse text-sm text-[#032816] max-sm:block sm:text-base">
        <caption className="sr-only">Faculty list of the Department of {departmentName}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="bg-[#e4f3ea] text-[#032816]">
            <th role="columnheader" scope="col" className="w-16 border-b border-[#d9e4dc] px-5 py-3 text-center font-semibold">
              S.No.
            </th>
            {SHOW_PHOTO_COLUMN && (
              <th role="columnheader" scope="col" className="w-28 border-b border-[#d9e4dc] px-5 py-3 text-center font-semibold">
                Photo
              </th>
            )}
            <th role="columnheader" scope="col" className="border-b border-[#d9e4dc] px-5 py-3 text-left font-semibold">
              Name
            </th>
            <th role="columnheader" scope="col" className="border-b border-[#d9e4dc] px-5 py-3 text-left font-semibold">
              Designation
            </th>
            <th role="columnheader" scope="col" className="border-b border-[#d9e4dc] px-5 py-3 text-left font-semibold">
              Qualification
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {members.map((member, index) => (
            <tr
              role="row"
              key={`${member.name}-${index}`}
              className={`max-sm:grid max-sm:grid-cols-[1.75rem_minmax(0,1fr)_auto] max-sm:items-baseline max-sm:gap-x-2 max-sm:gap-y-0.5 max-sm:border-[#d9e4dc] max-sm:px-4 max-sm:py-3 max-sm:[&:not(:first-child)]:border-t ${index % 2 === 1 ? 'bg-[#f3f9f5]' : 'bg-white'}`}
            >
              <td role="cell" className="border-[#d9e4dc] p-0 align-middle max-sm:font-semibold max-sm:text-[#0b6d41] sm:border-t sm:px-5 sm:py-3 sm:text-center">{index + 1}</td>
              {SHOW_PHOTO_COLUMN && (
                <td role="cell" className="border-[#d9e4dc] p-0 align-middle max-sm:col-span-2 max-sm:col-start-2 max-sm:row-start-3 max-sm:pt-2 sm:border-t sm:px-5 sm:py-3 sm:text-center">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={224}
                      height={280}
                      sizes="(min-width: 640px) 80px, 64px"
                      className="h-auto w-16 rounded bg-[#FBFBEE] sm:mx-auto sm:w-20"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex aspect-[4/5] w-16 items-center justify-center rounded bg-[#7cb983] text-lg font-bold text-[#002309] sm:mx-auto sm:w-20"
                    >
                      {initialsOf(member.name)}
                    </span>
                  )}
                </td>
              )}
              <th role="rowheader" scope="row" className="border-[#d9e4dc] p-0 text-left align-middle font-semibold max-sm:col-span-2 max-sm:text-base max-sm:leading-snug sm:border-t sm:px-5 sm:py-3">
                {breakAfterDots(member.name)}
              </th>
              <td role="cell" className="border-[#d9e4dc] p-0 align-middle max-sm:col-start-2 max-sm:row-start-2 max-sm:text-[#46564d] sm:border-t sm:px-5 sm:py-3">{member.designation}</td>
              <td role="cell" className="border-[#d9e4dc] p-0 align-middle max-sm:col-start-3 max-sm:row-start-2 max-sm:flex max-sm:flex-wrap max-sm:justify-end max-sm:gap-x-2 max-sm:font-medium sm:border-t sm:px-5 sm:py-3">
                {member.qualification.map((degree) => (
                  <span key={degree} className="block">
                    {degree}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
