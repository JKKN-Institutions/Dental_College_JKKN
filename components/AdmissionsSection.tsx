import { Check, Phone, Mail } from 'lucide-react';
import DentalEnquiryForm from '@/components/lead/DentalEnquiryForm';

// Design 1 (2026-12-28). From lg up both columns are display: contents and every block has its own place in one
// grid: heading and the 5 steps on top, eligibility + table on the left, the form on the right. On phones and
// tablets the order is the HTML order, as before.
export default function AdmissionsSection() {
  return (
    <section className="admission-cta px-4 sm:px-6 py-14 sm:py-[72px] lg:py-24 border-t border-[#d9e4dc] bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:grid-rows-[auto_auto_auto_auto_auto_auto_1fr_auto] lg:items-start lg:gap-x-8 lg:gap-y-6">
          {/* Left - Eligibility */}
          <div className="flex flex-col gap-5 lg:contents">
            <h3 className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] -mb-1.5 lg:col-span-2 lg:row-start-1 lg:-mb-2.5">Admissions 2027-28</h3>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance -mb-1.5 lg:col-span-2 lg:row-start-2 lg:-mb-2.5">
              Begin Your Journey to Dental Excellence
            </h2>
            <p className="text-[#46564d] leading-relaxed text-sm sm:text-base text-pretty lg:col-span-2 lg:row-start-3">
              Join JKKN Dental College and embark on a transformative educational journey in dental science.
            </p>

            {/* BDS Eligibility */}
            <div className="bg-[#f3f9f5] rounded-[14px] p-6 lg:col-start-1 lg:row-start-5">
              <h4 className="text-lg sm:text-xl font-bold text-[#0b6d41] mb-3 sm:mb-4">BDS Eligibility</h4>
              <ul className="space-y-2 sm:space-y-3 list-none p-0 m-0">
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">10+2 with Physics, Chemistry, Biology</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Minimum 50% marks (40% reserved)</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Valid NEET-UG score</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Age: 17 years by Dec 31</span>
                </li>
              </ul>
            </div>

            {/* MDS Eligibility */}
            <div className="bg-[#f3f9f5] rounded-[14px] p-6 lg:col-start-1 lg:row-start-6">
              <h4 className="text-lg sm:text-xl font-bold text-[#0b6d41] mb-3 sm:mb-4">MDS Eligibility</h4>
              <ul className="space-y-2 sm:space-y-3 list-none p-0 m-0">
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">BDS from an institution recognized by the National Dental Commission (NDC)</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Completed rotating internship</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">Valid NEET-MDS score</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                  <span className="text-[#46564d] text-sm sm:text-base">State Dental Council registration</span>
                </li>
              </ul>
            </div>

            {/* Fix D5 (2026-10-12 audit): the 3-box form right where eligibility is read */}
            {/* The form is its own white card now (mockup #7, 2026-10-22) and its 3-step strip says
                what the old sub-line said; the green box stays as the frame on the white section. */}
            <div className="bg-[#0b6d41] rounded-[20px] p-3 sm:p-6 lg:col-start-2 lg:row-start-5 lg:row-span-3">
              <h4 className="mb-3 px-1 sm:px-0 sm:mb-4 text-xl sm:text-2xl font-bold text-white leading-snug">Check your eligibility with our admission team</h4>
              <DentalEnquiryForm sourcePage="home-admissions" compact />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:col-start-2 lg:row-start-8 lg:[&>a]:flex-1">
              <a
                href="tel:+919345855001"
                className="bg-[#ffde59] hover:bg-[#e6c64d] active:bg-[#e6c64d] text-[#032816] font-bold py-3 sm:py-3.5 px-6 sm:px-8 md:max-lg:px-3 md:max-lg:text-sm whitespace-nowrap rounded-[10px] transition-colors duration-300 text-center inline-flex items-center justify-center gap-2 min-h-[44px] touch-manipulation text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                <span>Talk to Admissions</span>
              </a>
              <a
                href="mailto:dental@jkkn.ac.in"
                className="border-2 border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold py-3 sm:py-3.5 px-6 sm:px-8 md:max-lg:px-3 md:max-lg:text-sm whitespace-nowrap rounded-[10px] transition-colors duration-300 text-center inline-flex items-center justify-center gap-2 min-h-[44px] touch-manipulation text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Right - Admission Process + Table */}
          <div className="flex flex-col gap-5 lg:contents">
            <div className="bg-white rounded-[20px] border border-[#d9e4dc] p-5 sm:p-6 md:p-8 lg:col-span-2 lg:row-start-4 lg:mt-5">
              <h3 className="text-[22px] leading-[1.3] tracking-[-0.01em] font-bold text-[#0b6d41] mb-4">Admission Process</h3>

              <ol className="grid gap-4 sm:gap-5 list-none p-0 m-0 lg:grid-cols-5">
                <li className="flex gap-3 sm:gap-4 lg:flex-col lg:gap-3.5">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#0b6d41] rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base">
                      1
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0b6d41] mb-0.5 sm:mb-1">Check Eligibility</h4>
                    <p className="text-xs sm:text-sm text-[#46564d]">Verify academic and NEET requirements</p>
                  </div>
                </li>

                <li className="flex gap-3 sm:gap-4 lg:flex-col lg:gap-3.5">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#0b6d41] rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base">
                      2
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0b6d41] mb-0.5 sm:mb-1">Register for Counseling</h4>
                    <p className="text-xs sm:text-sm text-[#46564d]">TN State or All India Quota</p>
                  </div>
                </li>

                <li className="flex gap-3 sm:gap-4 lg:flex-col lg:gap-3.5">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#0b6d41] rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base">
                      3
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0b6d41] mb-0.5 sm:mb-1">Participate in Counseling</h4>
                    <p className="text-xs sm:text-sm text-[#46564d]">Select JKKN during choice-filling</p>
                  </div>
                </li>

                <li className="flex gap-3 sm:gap-4 lg:flex-col lg:gap-3.5">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#0b6d41] rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base">
                      4
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0b6d41] mb-0.5 sm:mb-1">Document Verification</h4>
                    <p className="text-xs sm:text-sm text-[#46564d]">Complete verification at our office</p>
                  </div>
                </li>

                <li className="flex gap-3 sm:gap-4 lg:flex-col lg:gap-3.5">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#0b6d41] rounded-full flex items-center justify-center font-bold text-white text-sm sm:text-base">
                      5
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0b6d41] mb-0.5 sm:mb-1">Fee Payment & Enrollment</h4>
                    <p className="text-xs sm:text-sm text-[#46564d]">Pay fees and secure your seat</p>
                  </div>
                </li>
              </ol>
            </div>

            {/* Eligibility Comparison Table */}
            <div className="lg:col-start-1 lg:row-start-7 lg:row-span-2">
              <h3 className="text-[22px] leading-[1.3] tracking-[-0.01em] font-bold text-[#0b6d41] mb-4">Eligibility Criteria at a Glance</h3>
              <table className="w-full table-fixed border-separate border-spacing-0 bg-white rounded-[14px] border border-[#d9e4dc] overflow-hidden text-sm tracking-[-0.01em] sm:tracking-normal max-[350px]:hyphens-auto">
                <thead>
                  <tr className="bg-[#e4f3ea] text-[#032816]">
                    <th className="w-[34%] pl-2.5 pr-1 py-3 sm:px-1.5 lg:px-3 text-left text-[12.5px] sm:text-sm font-semibold">Criteria</th>
                    <th className="px-1 py-3 sm:px-1.5 lg:px-3 text-left text-[12.5px] sm:text-sm font-semibold">BDS</th>
                    <th className="px-1 py-3 sm:px-1.5 lg:px-3 text-left text-[12.5px] sm:text-sm font-semibold">MDS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d] font-medium">Qualification</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">10+2 with PCB</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">BDS from NDC-recognized college</td>
                  </tr>
                  <tr>
                    <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d] font-medium">Min. Marks</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">50% (40% reserved)</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">Pass in BDS</td>
                  </tr>
                  <tr>
                    <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d] font-medium">Entrance Exam</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">NEET-UG</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">NEET-MDS</td>
                  </tr>
                  <tr>
                    <td className="border-t border-[#d9e4dc] pl-2.5 pr-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d] font-medium">Internship Required</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">Not required</td>
                    <td className="border-t border-[#d9e4dc] px-1 py-3 sm:px-1.5 sm:py-2.5 lg:px-3 text-[12.5px] sm:text-[13px] lg:text-sm text-[#46564d]">Compulsory rotating internship</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
