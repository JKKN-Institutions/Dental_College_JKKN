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

export default function FacultyTable({ departmentName, members }: FacultyTableProps) {
  return (
    <div className="overflow-x-auto rounded-[14px] border border-[#d9e4dc] bg-white">
      <table className="w-full border-collapse text-[11px] leading-snug tracking-tight text-[#032816] min-[360px]:text-xs min-[360px]:tracking-normal sm:text-base">
        <caption className="sr-only">Faculty list of the Department of {departmentName}</caption>
        <thead>
          <tr className="bg-[#e4f3ea] text-[#032816]">
            <th scope="col" className="w-10 border-b border-[#d9e4dc] sm:w-16 px-1 py-3 xs:px-1.5 sm:px-5 text-center font-semibold">
              S.No.
            </th>
            {SHOW_PHOTO_COLUMN && (
              <th scope="col" className="w-24 border-b border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-center font-semibold sm:w-28">
                Photo
              </th>
            )}
            <th scope="col" className="border-b border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-left font-semibold">
              Name
            </th>
            <th scope="col" className="border-b border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-left font-semibold">
              Designation
            </th>
            <th scope="col" className="border-b border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-left font-semibold">
              Qualification
            </th>
          </tr>
        </thead>
        <tbody>
          {members.map((member, index) => (
            <tr key={`${member.name}-${index}`} className={index % 2 === 1 ? 'bg-[#f3f9f5]' : 'bg-white'}>
              <td className="border-t border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-center align-middle">{index + 1}</td>
              {SHOW_PHOTO_COLUMN && (
                <td className="border-t border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-center align-middle">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={224}
                      height={280}
                      sizes="(min-width: 640px) 80px, 64px"
                      className="mx-auto h-auto w-16 rounded bg-[#FBFBEE] sm:w-20"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mx-auto flex aspect-[4/5] w-16 items-center justify-center rounded bg-[#7cb983] text-lg font-bold text-[#002309] sm:w-20"
                    >
                      {initialsOf(member.name)}
                    </span>
                  )}
                </td>
              )}
              <th scope="row" className="border-t border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 text-left align-middle font-semibold">
                {breakAfterDots(member.name)}
              </th>
              <td className="border-t border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 align-middle">{member.designation}</td>
              <td className="border-t border-[#d9e4dc] px-1 py-3 xs:px-1.5 sm:px-5 align-middle">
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
