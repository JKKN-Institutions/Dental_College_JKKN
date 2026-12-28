import Link from "next/link";
import { GraduationCap, Check, Leaf, Wrench, Pill, Microscope } from 'lucide-react';
import ToothIcon from '@/components/ToothIcon';

export default function AcademicPrograms() {
  return (
    <section id="academic-programs" className="px-4 sm:px-6 py-14 sm:py-[72px] lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <h3 className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">Academic Programs</h3>
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-balance">
            Comprehensive Dental Education Programs
          </h2>
          <p className="text-[#46564d] text-base lg:text-[17px] leading-[1.65] max-w-[680px] text-pretty">
            Choose from our undergraduate and postgraduate dental programmes, approved by the National Dental Commission (NDC), designed to shape competent, compassionate dental professionals.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {/* BDS Card */}
          <div className="flex flex-col bg-white rounded-[20px] border border-[#d9e4dc] overflow-hidden">
            {/* Card Header */}
            <div className="bg-[#f3f9f5] text-[#032816] border-b border-[#d9e4dc] p-6 lg:p-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0b6d41] rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <ToothIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.015em] mb-2">Bachelor of Dental Surgery (BDS)</h3>
              <p className="text-[#46564d] text-[15px]">5 Years (incl. 1-year internship)</p>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col p-6 lg:p-8">
              <p className="text-[#46564d] mb-6 text-sm sm:text-base leading-relaxed">
                Our flagship undergraduate program provides comprehensive training in all aspects of dental science with extensive clinical exposure.
              </p>

              <ul className="space-y-3 mb-8 list-none p-0 m-0">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Complete learning framework covering oral biology, pathology, surgery, and restorative dentistry</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Hands-on clinical training in our own 200+ chair hospital</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Modern simulation learning labs for pre-clinical practice</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Community dentistry camps and rural exposure</span>
                </li>
              </ul>

              <div className="mt-auto border-t border-[#d9e4dc] pt-6">
                <div className="mb-4">
                  <div className="text-2xl sm:text-3xl font-bold text-[#0b6d41]">100 Seats</div>
                  <div className="text-xs sm:text-sm text-[#46564d] uppercase">Annual Intake</div>
                </div>
                <a
                  href="/academics/details-of-academic-programs/bds/"
                  className="block w-full bg-[#ffde59] hover:bg-[#e6c64d] active:bg-[#e6c64d] text-[#032816] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-center text-sm sm:text-base min-h-[44px] flex items-center justify-center touch-manipulation"
                >
                  BDS Admission 2027-28 — Fees &amp; Seats →
                </a>
                <a href="/academics/details-of-academic-programs/bds/colleges-in-tamil-nadu/" className="flex min-h-[44px] items-center justify-center text-center text-[#0b6d41] hover:underline text-xs sm:text-sm mt-1">
                  BDS colleges in Tamil Nadu — how JKKN compares →
                </a>
              </div>
            </div>
          </div>

          {/* MDS Card */}
          <div className="flex flex-col bg-white rounded-[20px] border border-[#d9e4dc] overflow-hidden">
            {/* Card Header */}
            <div className="bg-[#f3f9f5] text-[#032816] border-b border-[#d9e4dc] p-6 lg:p-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0b6d41] rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.015em] mb-2">Master of Dental Surgery (MDS)</h3>
              <p className="text-[#46564d] text-[15px]">3 Years Postgraduate</p>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col p-6 lg:p-8">
              <p className="text-[#46564d] mb-6 text-sm sm:text-base leading-relaxed">
                Advance your dental career with specialized MDS programs offering advanced clinical training and research opportunities.
              </p>

              <ul className="space-y-3 mb-8 list-none p-0 m-0">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">5 specialized branches including Orthodontics, Oral Surgery, Prosthodontics</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Research-oriented learning framework with publication support</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Advanced CBCT and CAD/CAM systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Conference presentations and international exposure</span>
                </li>
              </ul>

              <div className="mt-auto border-t border-[#d9e4dc] pt-6">
                <div className="mb-4">
                  <div className="text-2xl sm:text-3xl font-bold text-[#0b6d41]">18 Seats</div>
                  <div className="text-xs sm:text-sm text-[#46564d] uppercase">PG Intake</div>
                </div>
                {/* Direct to the rendering URL, not /mds — that path is a 301 stub and made
                    the site's own primary MDS CTA spend a redirect hop. A-01 (2075cbb) made
                    exactly this correction on the BDS card above; this is its MDS twin, which
                    that commit missed. Anchor text carries the phrase the page should own
                    instead of "Learn More", which describes nothing to a crawler. */}
                <a
                  href="/academics/details-of-academic-programs/mds/"
                  className="block w-full bg-[#ffde59] hover:bg-[#e6c64d] active:bg-[#e6c64d] text-[#032816] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-center text-sm sm:text-base min-h-[44px] flex items-center justify-center touch-manipulation"
                >
                  MDS Admission 2027-28 — Fees &amp; Seats →
                </a>
                <a href="/academics/details-of-academic-programs/mds/" className="flex min-h-[44px] items-center justify-center text-center text-[#0b6d41] hover:underline text-xs sm:text-sm mt-1">
                  Explore MDS specializations →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BDS vs MDS Program Comparison Table */}
        <div className="mb-14">
          <h2 className="text-[22px] lg:text-[26px] leading-[1.3] tracking-[-0.01em] font-semibold text-[#032816] mb-4">BDS vs MDS – Program Comparison</h2>
          <p className="text-[#46564d] text-sm sm:text-base mb-6 max-w-2xl text-pretty">BDS is a 5-year undergraduate dental program with 100 seats, while MDS is a 3-year postgraduate specialization with 18 seats across 5 branches at JKKN Dental College.</p>
          <table className="w-full table-fixed border-separate border-spacing-0 bg-white rounded-[14px] border border-[#d9e4dc] overflow-hidden tracking-[-0.01em] sm:tracking-normal max-[350px]:hyphens-auto">
            <thead>
              <tr className="bg-[#e4f3ea] text-[#032816]">
                <th className="w-[34%] sm:w-[24%] pl-2.5 pr-1 py-3 sm:px-4 text-left text-[12.5px] sm:text-base font-semibold">Criteria</th>
                <th className="px-1 py-3 sm:px-4 text-left text-[12.5px] sm:text-base font-semibold">BDS</th>
                <th className="px-1 py-3 sm:px-4 text-left text-[12.5px] sm:text-base font-semibold">MDS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d] font-medium">Duration</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">5 years (incl. 1-year internship)</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">3 years</td>
              </tr>
              <tr>
                <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d] font-medium">Eligibility</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">10+2 with PCB, NEET-UG</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">BDS degree, NEET-MDS</td>
              </tr>
              <tr>
                <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d] font-medium">Seat Intake</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">100 seats</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">18 seats</td>
              </tr>
              <tr>
                <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d] font-medium">Specializations</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">General Dentistry</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">5 specializations available</td>
              </tr>
              <tr>
                <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d] font-medium">Degree Awarded</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">BDS (Tamil Nadu Dr. MGR Medical University)</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">MDS (Tamil Nadu Dr. MGR Medical University)</td>
              </tr>
              <tr>
                <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d] font-medium">Admission</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">State counseling + management quota</td>
                <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-4 text-[12.5px] sm:text-sm text-[#46564d]">State counseling + management quota</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* MDS Specializations Section */}
        <div>
          <h3 className="text-[22px] lg:text-[26px] leading-[1.3] tracking-[-0.01em] font-semibold text-[#032816] mb-4">MDS Specializations Offered</h3>

          <div className="grid grid-cols-1 gap-4 sm:max-xl:grid-cols-6 sm:max-xl:[&>*]:col-span-2 sm:max-xl:[&>*:nth-child(n+4)]:col-span-3 xl:grid-cols-5">
            {/* Periodontics */}
            <Link href="/academics/details-of-academic-programs/mds/periodontics" className="bg-white rounded-[14px] border border-[#d9e4dc] p-4 sm:px-3 xl:p-6 hover:border-[#0b6d41] transition-colors duration-300">
              <div className="flex items-start gap-3 sm:gap-2.5 xl:flex-col xl:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-[15px] xl:text-lg font-bold text-[#0b6d41] mb-1">Periodontics</h4>
                  <p className="text-xs sm:text-sm text-[#46564d]">Gum disease treatment</p>
                </div>
              </div>
            </Link>

            {/* Orthodontics and Dentofacial Orthopedics */}
            <Link href="/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics" className="bg-white rounded-[14px] border border-[#d9e4dc] p-4 sm:px-3 xl:p-6 hover:border-[#0b6d41] transition-colors duration-300">
              <div className="flex items-start gap-3 sm:gap-2.5 xl:flex-col xl:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-lg flex items-center justify-center flex-shrink-0">
                  <ToothIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-[15px] xl:text-lg font-bold text-[#0b6d41] mb-1">Orthodontics</h4>
                  <p className="text-xs sm:text-sm text-[#46564d]">Teeth alignment & braces</p>
                </div>
              </div>
            </Link>

            {/* Prosthodontics Crown and Bridge */}
            <Link href="/academics/details-of-academic-programs/mds/prosthodontics-crown-and-bridge" className="bg-white rounded-[14px] border border-[#d9e4dc] p-4 sm:px-3 xl:p-6 hover:border-[#0b6d41] transition-colors duration-300">
              <div className="flex items-start gap-3 sm:gap-2.5 xl:flex-col xl:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-[15px] xl:text-lg font-bold text-[#0b6d41] mb-1">Prosthodontics</h4>
                  <p className="text-xs sm:text-sm text-[#46564d]">Implants & dentures</p>
                </div>
              </div>
            </Link>

            {/* Conservative Dentistry and Endodontics */}
            <Link href="/academics/details-of-academic-programs/mds/conservative-dentistry-and-endodontics" className="bg-white rounded-[14px] border border-[#d9e4dc] p-4 sm:px-3 xl:p-6 hover:border-[#0b6d41] transition-colors duration-300">
              <div className="flex items-start gap-3 sm:gap-2.5 xl:flex-col xl:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Pill className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-[15px] xl:text-lg font-bold text-[#0b6d41] mb-1">Endodontics</h4>
                  <p className="text-xs sm:text-sm text-[#46564d]">Root canal therapy</p>
                </div>
              </div>
            </Link>

            {/* Oral Medicine and Radiology */}
            <Link href="/academics/details-of-academic-programs/mds/oral-medicine" className="bg-white rounded-[14px] border border-[#d9e4dc] p-4 sm:px-3 xl:p-6 hover:border-[#0b6d41] transition-colors duration-300">
              <div className="flex items-start gap-3 sm:gap-2.5 xl:flex-col xl:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Microscope className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-[15px] xl:text-lg font-bold text-[#0b6d41] mb-1">Oral Medicine</h4>
                  <p className="text-xs sm:text-sm text-[#46564d]">Diagnosis & imaging</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
