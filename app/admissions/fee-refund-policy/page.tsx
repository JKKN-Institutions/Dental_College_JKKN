import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/admissions/fee-refund-policy/' },
  title: 'Fee Refund Policy | JKKN Dental College Admission Fee Refund',
  description: 'JKKN Dental College fee refund policy for BDS and MDS admissions. Understand refund rules, timelines, and procedures as per UGC guidelines.',
  keywords: 'fee refund policy, admission refund, fee structure, refund rules, UGC refund policy',
  openGraph: {
    title: 'Fee Refund Policy | JKKN Dental College Admission Fee Refund',
    description: 'JKKN Dental College fee refund policy for BDS and MDS admissions. Understand refund rules, timelines, and procedures as per UGC guidelines.',
    url: 'https://dental.jkkn.ac.in/admissions/fee-refund-policy/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const partialRefundRows = [
  {
    condition: '15 DAYS OR MORE BEFORE THE LAST DATE OF ADMISSION',
    percentage: '100%',
  },
  {
    condition: 'LESS THAN 15 DAYS BEFORE THE LAST DATE OF ADMISSION',
    percentage: '90%',
  },
  {
    condition: 'WITHIN 15 DAYS AFTER THE LAST DATE OF ADMISSION',
    percentage: '80%',
  },
  {
    condition: 'BETWEEN 16-30 DAYS AFTER THE LAST DATE OF ADMISSION',
    percentage: '50%',
  },
  {
    condition: 'MORE THAN 30 DAYS AFTER THE LAST DATE OF ADMISSION',
    percentage: 'NO REFUND',
  },
];

const applicabilityPoints = [
  'This policy is applicable to all learners enrolling in our programs.',
  'The refund will be processed within a reasonable timeframe after the withdrawal request is approved.',
  'Admission cancellation must be officially communicated in writing or via email to the Admissions Office.',
];

export default function FeeRefundPolicy() {
  const breadcrumbSchema = generateBreadcrumbSchema('/admissions/fee-refund-policy');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Fee Refund Policy | JKKN Dental College Admission Fee Refund',
    description: 'JKKN Dental College fee refund policy for BDS and MDS admissions. Understand refund rules, timelines, and procedures as per UGC guidelines.',
    url: 'https://dental.jkkn.ac.in/admissions/fee-refund-policy/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5 uppercase">
            FEE REFUND POLICY
          </h1>
          
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-5">
            Fee Refund Policy - JKKN Dental College &amp; Hospital
          </h2>
          <div className="max-w-[860px] p-5 sm:p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
            <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]">Introduction</p>
            <p className="hero-description text-base leading-[1.65] text-[#46564d]">
              At JKKN Dental College &amp; Hospital, we are committed to upholding transparency and fairness in financial transactions. In accordance with the University Grants Commission (UGC) Fee Refund Policy, we have established a structured refund policy to ensure a smooth process for learners who wish to withdraw their admission.
            </p>
          </div>
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* Guidelines Header */}
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance pb-1">
            Fee Refund Guidelines (As per UGC Regulations 2024-25)
          </h3>

          {/* 1. Full Refund */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">
                1
              </div>
              <h4 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Full Refund:</h4>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                Learners who withdraw their admission on or before September 30, 2025, will receive a 100% refund, with a maximum deduction of ₹1,000 as a processing fee.
              </p>
            </div>
          </div>

          {/* 2. Partial Refunds */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">
                2
              </div>
              <h4 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Partial Refunds (Based on Withdrawal Date):</h4>
            </div>
            <div>
              <table className="w-full border-separate border-spacing-0 text-left [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
                <thead>
                  <tr>
                    <th scope="col" className="bg-[#f3f9f5] px-4 py-3 align-bottom text-[13px] font-semibold leading-snug text-[#032816] sm:px-7 sm:text-sm w-[64%] sm:w-3/4">
                      POINT OF TIME WHEN NOTICE OF WITHDRAWAL IS RECEIVED
                    </th>
                    <th scope="col" className="bg-[#f3f9f5] px-4 py-3 align-bottom text-[13px] font-semibold leading-snug text-[#032816] sm:px-7 sm:text-sm">
                      REFUND PERCENTAGE
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {partialRefundRows.map((row, index) => (
                    <tr
                      key={index}
                    >
                      <td className="px-4 py-3 align-top text-sm leading-[1.5] text-[#46564d] sm:px-7 sm:text-base">
                        {row.condition}
                      </td>
                      <td className="px-4 py-3 align-top text-sm font-semibold text-[#0b6d41] sm:px-7 sm:text-base">
                        {row.percentage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Applicability */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">
                3
              </div>
              <h4 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Applicability of the Policy:</h4>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              {applicabilityPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-base leading-[1.7] text-[#46564d]">
                  
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Grievance Redressal */}
          <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
            <h3 className="mb-3 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
              Grievance Redressal
            </h3>
            <p className="text-base leading-[1.7] text-[#46564d] mb-4">
              Learners facing any issues related to the fee refund process may reach out to our Grievance Redressal Committee in accordance with UGC Redressal of Grievances of Students Regulations, 2023.
            </p>
            <p className="text-base leading-[1.7] text-[#46564d] mb-5">
              For any inquiries or to initiate a refund request, please contact:
            </p>

            {/* Contact Info Box */}
            <div className="p-5 space-y-2 mb-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <p className="break-words text-base font-semibold text-[#032816]">
                Phone: +91 93458 55001
              </p>
              <p className="break-words text-base font-semibold text-[#032816]">
                Email: [dental@jkkn.ac.in]
              </p>
            </div>

            <p className="text-base leading-[1.7] text-[#46564d]">
              JKKN Dental College &amp; Hospital remains committed to ensuring a fair and transparent admission and refund process for all learners.
            </p>
          </div>

          {/* PDF Button */}
          <div>
            <a
              href="/pdf/UGC-Fee-Refund-Policy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              UGC FEE REFUND POLICY
            </a>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
