import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import DentalEnquiryForm from "@/components/lead/DentalEnquiryForm";
import { TN_BDS_FEES } from '@/data/tnBdsFees';
import { collegeFacts } from '@/data/collegeFacts';

export const metadata: Metadata = {
  title: 'Fee Structure 2026-27 | BDS & MDS Fees | JKKN Dental College',
  description: 'BDS & MDS fee structure at JKKN Dental College 2026-27. Detailed breakdown of tuition fees, hostel charges, scholarships, and payment information.',
  keywords: 'fee structure, BDS fees, MDS fees, dental college fees, JKKN fees, tuition fees, hostel fees, admission fees, course fees 2026',
  alternates: {
    canonical: '/fees-structure/',
  },
  openGraph: {
    title: 'Fee Structure 2026-27 | BDS & MDS Fees | JKKN Dental College',
    description: 'BDS & MDS fee structure at JKKN Dental College 2026-27. Detailed breakdown of tuition fees, hostel charges, scholarships, and payment information.',
    url: 'https://dental.jkkn.ac.in/fees-structure/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fee Structure 2026-27 | BDS & MDS Fees | JKKN Dental College',
    description: 'BDS & MDS fee structure at JKKN Dental College 2026-27. Detailed breakdown of tuition fees, hostel charges, scholarships, and payment information.',
  },
};

// Structured Data for AI Extraction (JSON-LD)
const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://dental.jkkn.ac.in/#organization",
  "logo": "https://dental.jkkn.ac.in/images/dental-logo.png",
  "name": "JKKN Dental College & Hospital",
  "url": "https://dental.jkkn.ac.in",
  "offers": [
    {
      "@type": "Course",
      "@id": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/#course",
      "url": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/",
      "name": "Bachelor of Dental Surgery (BDS)",
      "description": "4-year undergraduate dental program plus 1-year internship at JKKN Dental College & Hospital, NDC approved",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "JKKN Dental College & Hospital"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Full-time",
        "duration": "P5Y",
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "category": "Tuition Fee per year",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "INR",
            "minPrice": "450000",
            "maxPrice": "550000",
            "unitText": "per year",
            "description": "GQ: As Per Government Norm. MQ: ₹4,50,000–₹5,50,000/year. Varies by hostel/dayscholar option."
          }
        }
      }
    },
    {
      "@type": "Course",
      "name": "Master of Dental Surgery (MDS)",
      "description": "3-year postgraduate dental specialization programs at JKKN Dental College & Hospital, permitted by the National Dental Commission",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "JKKN Dental College & Hospital"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Full-time",
        "duration": "P3Y",
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "category": "Tuition Fee per year",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "INR",
            "minPrice": "850000",
            "maxPrice": "850000",
            "unitText": "per year",
            "description": "GQ: As Per Government Norm. MQ: ₹8,50,000/year. Applicable across all 5 MDS specializations."
          }
        }
      }
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the BDS fee structure at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The BDS (Bachelor of Dental Surgery) tuition fee at JKKN Dental College is: Government Quota (GQ) – As Per Government Norm. Management Quota (MQ) – ₹5,50,000/year (With Hostel & Instruments) or ₹4,50,000/year (Dayscholar with Instruments). The ₹5,50,000 fee includes hostel and instruments and the ₹4,50,000 day-scholar fee includes instruments; mess is ₹42,500 or ₹62,500 a year, and university examination fees are confirmed in writing by the admission office. Contact the admissions office at +91 9345855001 or dental@jkkn.ac.in for complete fee details."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any hidden charges beyond the tuition fee at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The BDS Management Quota fee of ₹5,50,000 a year includes hostel and instruments, and the day-scholar fee of ₹4,50,000 a year includes instruments. Mess is ₹42,500 or ₹62,500 a year. University registration and examination fees (as per university norms) are confirmed in writing by the admission office. Ask the admissions office for the current amount of each component before admission."
      }
    },
    {
      "@type": "Question",
      "name": "Is fee payment available in installments at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, JKKN Dental College offers installment-based fee payment options. Semester-wise payment plans and custom payment arrangements are available. No processing fee is charged for installment payments. Students and parents can contact the admissions office at +91 9345855001 or email dental@jkkn.ac.in to discuss available installment plans based on their specific circumstances."
      }
    },
    {
      "@type": "Question",
      "name": "What is the MDS fee structure at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The MDS (Master of Dental Surgery) annual tuition fee at JKKN Dental College is As Per Government Norm (Government Quota) and ₹8,50,000 per year (Management Quota) across all 5 specializations. MDS programs available include Periodontics (2 seats), Orthodontics (5 seats), Prosthodontics (3 seats), Endodontics (5 seats), and Oral Medicine (3 seats). The ₹8,50,000 is tuition only. Hostel room is ₹27,500 to ₹72,500 a year by room type and mess ₹42,500 or ₹62,500 a year; university fees are confirmed in writing by the admission office. Contact admissions for complete fee details."
      }
    }
  ]
};

export default function FeesStructure() {
  const breadcrumbSchema = generateBreadcrumbSchema('/fees-structure');
  const webPageSchema = generateWebPageSchema({
    title: 'Fee Structure 2026-27 | BDS & MDS Fees | JKKN Dental College',
    description: 'BDS & MDS fee structure at JKKN Dental College 2026-27. Detailed breakdown of tuition fees, hostel charges, scholarships, and payment information.',
    url: 'https://dental.jkkn.ac.in/fees-structure/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Fee Structure 2026-27 | BDS & MDS Fees | JKKN Dental College',
    description: 'BDS & MDS fee structure at JKKN Dental College 2026-27. Detailed breakdown of tuition fees, hostel charges, scholarships, and payment information.',
    url: 'https://dental.jkkn.ac.in/fees-structure/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      {/* Add JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Header />

      {/* Hero Section */}
      <div className="bg-white lg:mx-auto lg:grid lg:max-w-[1328px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-x-8">
<section className="relative px-4 sm:px-6 pt-8 pb-12 md:pt-12 lg:pb-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 bg-[#e4f3ea] text-[#032816]">
              <svg className="shrink-0 w-5 h-5 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span className="text-[#0b6d41] font-semibold text-sm">Academic Year 2026-27</span>
            </div>

            {/* 2026-12-09 (GL6-406): the H1 was two words. "dental college fees structure" (9 mobile impr @ 3.11),
                "dental college fees" (5 @ 2.6) - Part1 report, Next List; the college name and year now in it. */}
            <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:text-[46px]">
              JKKN Dental College Fee <span className="text-[#0b6d41]">Structure</span> 2026-27
            </h1>
            <p className="text-lg text-[#46564d] max-w-3xl leading-relaxed">
              Transparent and comprehensive fee breakdown for BDS and MDS programs. All fees are subject to regulatory approvals.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="px-4 sm:px-6 py-6 sm:py-8 bg-white border-[#d9e4dc] border-y lg:border-0 lg:pb-16 lg:pt-12 lg:pl-0">
        <div className="max-w-7xl mx-auto lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5] lg:p-7">
          <div className="flex items-start gap-4">
            <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="text-sm md:text-base text-[#032816] font-semibold mb-1">
                Before you pay
              </p>
              <p className="text-sm text-[#46564d]">
                These are the 2026-27 fees published by JKKN Dental College. Government-quota fees: As Per Government Norm.{' '}
                {collegeFacts.nextYearFeeNote}{' '}
                Confirm the final amount with the admissions office at <a href="tel:+919345855001" className="text-[#0b6d41] font-semibold hover:underline">+91 93458 55001</a> or
                email <a href="mailto:dental@jkkn.ac.in" className="text-[#0b6d41] font-semibold hover:underline">dental@jkkn.ac.in</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
</div>

      {/* BDS Fee Structure */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              BDS Fee Structure
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Bachelor of Dental Surgery (BDS) - 4 Years + 1 Year Internship
            </p>
          </div>

          {/* BDS Fee Table */}
          <div className="overflow-x-auto bg-white rounded-[14px] border border-[#d9e4dc]">
            <table className="phone-cards w-full text-xs sm:text-base">
              <thead className="bg-[#e4f3ea] text-[#032816]">
                <tr>
                  <th className="px-2.5 sm:px-6 py-4 text-left font-bold">Program</th>
                  <th className="px-2.5 sm:px-6 py-4 text-left font-bold">GQ</th>
                  <th className="px-2.5 sm:px-6 py-4 text-right font-bold">MQ (&#8377;)</th>
                  <th className="px-2.5 sm:px-6 py-4 text-left font-bold">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9e4dc]">
                <tr className="hover:bg-white transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">BDS</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d]">As Per Government Norm*</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;5,50,000</td>
                  <td data-label="Remarks" className="px-2.5 sm:px-6 py-4 text-[#46564d]">With Hostel &amp; Instruments</td>
                </tr>
                <tr className="hover:bg-white transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">BDS</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d]">As Per Government Norm*</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;4,50,000</td>
                  <td data-label="Remarks" className="px-2.5 sm:px-6 py-4 text-[#46564d]">Dayscholar with Instruments</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-[#46564d] px-6 py-3">* Fees are per year. GQ = Government Quota &nbsp;|&nbsp; MQ = Management Quota</p>
            <p className="text-xs text-[#46564d] px-6 pb-4 leading-relaxed">
              * Government Quota: As Per Government Norm. The Tamil Nadu Fee Committee fixes this fee for every
              self-financing dental college, and it is confirmed at counselling. JKKN is a minority institution, so
              its BDS seats are split {TN_BDS_FEES.seatSplit.minority} between Government Quota and Management Quota
              (seat split as printed in the{' '}
              <a href={TN_BDS_FEES.source.url} target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">
                DME Selection Committee prospectus {TN_BDS_FEES.source.session}
              </a>). Seats, eligibility and counselling for the same course:{' '}
              <a href="/academics/details-of-academic-programs/bds/" className="underline text-[#0b6d41]">
                BDS management quota fees in Tamil Nadu 2026-27 at JKKN
              </a>.
            </p>
          </div>

          {/* Short form right under the BDS fee table (Step 1 of the 10,300-lead plan, 2026-11-02): the fee
              first, then the form. Measured live before: the only form sat 5.4 phone screens down, and 87% of
              this page's Google clicks are phones (GSC 2026-08-01..10-30). Same white card + compact form as
              the homepage hero; the full form below the MDS table stays, tagged "fees-structure". */}
          <div className="lg:mt-8 lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-x-8 lg:items-stretch">
<div className="mt-8 max-w-xl mx-auto rounded-[20px] bg-white border border-[#d4f1e4] p-5 sm:p-6 lg:p-7 border-[#d9e4dc] shadow-[0_20px_48px_-24px_rgba(3,40,22,0.28)] lg:mx-0 lg:mt-0 lg:max-w-none">
            <h2 className="mb-4 text-xl font-bold text-[#032816] leading-snug">Want the full BDS / MDS cost for your quota?</h2>
            <DentalEnquiryForm sourcePage="fees-top" compact bare />
          </div>

          {/* BDS Additional Information */}
          <div className="mt-8 border-[#d9e4dc] p-6 border rounded-[14px] sm:p-7 bg-white lg:mt-0">
            <h3 className="text-lg font-bold leading-snug text-[#032816] mb-3 flex items-center gap-2 lg:text-xl">
              <svg className="shrink-0 w-5 h-5 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Additional Notes for BDS:
            </h3>
            <ul className="space-y-2 text-sm text-[#46564d] ml-7 list-disc lg:space-y-3 lg:text-base">
              <li>Duration: 4 years academic program + 1 year compulsory rotating internship</li>
              <li>Total Seats: 100 seats per year (subject to National Dental Commission (NDC) approval)</li>
              <li>Admission: Through NEET-UG and state counseling</li>
              <li>Hostel: the ₹5,50,000 a year fee includes hostel and instruments; the day-scholar fee of ₹4,50,000 a year includes instruments. Mess: ₹42,500 or ₹62,500 a year.</li>
              <li>Fees are regulated by fee fixation committee and may change annually</li>
              <li>Payment can be made in installments (contact admission office for details)</li>
              <li>Scholarships available for eligible students (merit-based and need-based)</li>
            </ul>
          </div>
</div>
        </div>
      </section>

      {/* MDS Fee Structure */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              MDS Fee Structure
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Master of Dental Surgery (MDS) - 3 Years Postgraduate Programs
            </p>
          </div>

          {/* MDS Fee Table */}
          <div className="overflow-x-auto bg-white rounded-[14px] border border-[#d9e4dc]">
            <table className="phone-cards w-full text-xs sm:text-base">
              <thead className="bg-[#e4f3ea] text-[#032816]">
                <tr>
                  <th className="px-2.5 sm:px-6 py-4 text-left font-bold">Specialization</th>
                  <th className="px-2.5 sm:px-6 py-4 text-center font-bold">Seats</th>
                  <th className="px-2.5 sm:px-6 py-4 text-left font-bold">GQ</th>
                  <th className="px-2.5 sm:px-6 py-4 text-right font-bold">MQ (&#8377;)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9e4dc]">
                <tr className="hover:bg-[#f3f9f5] transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">Orthodontics</td>
                  <td data-label="Seats" className="px-2.5 sm:px-6 py-4 text-center text-[#032816]">5</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d] italic">As Per Government Norm</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;8,50,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">Endodontics</td>
                  <td data-label="Seats" className="px-2.5 sm:px-6 py-4 text-center text-[#032816]">5</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d] italic">As Per Government Norm</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;8,50,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">Prosthodontics</td>
                  <td data-label="Seats" className="px-2.5 sm:px-6 py-4 text-center text-[#032816]">3</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d] italic">As Per Government Norm</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;8,50,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">Periodontics</td>
                  <td data-label="Seats" className="px-2.5 sm:px-6 py-4 text-center text-[#032816]">2</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d] italic">As Per Government Norm</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;8,50,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors">
                  <td className="px-2.5 sm:px-6 py-4 font-semibold text-[#032816]">Oral Medicine</td>
                  <td data-label="Seats" className="px-2.5 sm:px-6 py-4 text-center text-[#032816]">3</td>
                  <td data-label="GQ" className="px-2.5 sm:px-6 py-4 text-left text-[#46564d] italic">As Per Government Norm</td>
                  <td data-label="MQ (&#8377;)" className="phone-amount px-2.5 sm:px-6 py-4 text-right text-[#032816]">&#8377;8,50,000</td>
                </tr>
                <tr className="font-bold bg-[#e4f3ea] text-[#032816]">
                  <td className="px-2.5 sm:px-6 py-4">Total MDS Seats</td>
                  <td data-label="Seats" className="px-2.5 sm:px-6 py-4 text-center">18</td>
                  <td data-label="GQ" className="phone-skip px-2.5 sm:px-6 py-4 text-left">—</td>
                  <td data-label="MQ (&#8377;)" className="phone-skip px-2.5 sm:px-6 py-4 text-right">—</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-[#46564d] px-6 py-3">* Fees are per year. GQ = Government Quota &nbsp;|&nbsp; MQ = Management Quota</p>
            {/* Three-year total (marketing audit T8, 2026-10-21): 3 x the published MQ tuition. */}
            <p className="text-sm text-[#032816] font-semibold px-6 pb-4">MQ tuition for the full 3 years: &#8377;25,50,000 for every specialisation (tuition only; hostel room ₹27,500 to ₹72,500 a year by room type and mess ₹42,500 or ₹62,500 a year are extra, and university fees are confirmed in writing by the admission office).</p>
          </div>

          {/* Other charges (user's choice 2026-11-13, perception audit): the old list named fees
              with no amounts; one clear line instead. */}
          <div className="mt-8 p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
            <h3 className="text-xl font-bold text-[#0b6d41] mb-2">Other charges (MDS)</h3>
            <p className="text-sm text-[#46564d]">University registration and examination fees are as per The Tamil Nadu Dr. M.G.R. Medical University norms. Hostel and mess are optional and charged separately. The admission office gives every other charge in writing before you pay.</p>
          </div>

          {/* MDS Additional Information */}
          <div className="mt-8 bg-[#f3f9f5] border-[#d9e4dc] p-6 border rounded-[14px] sm:p-7">
            <h3 className="text-lg font-bold leading-snug text-[#032816] mb-3 flex items-center gap-2 lg:text-xl">
              <svg className="shrink-0 w-5 h-5 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Additional Notes for MDS:
            </h3>
            <ul className="space-y-2 text-sm text-[#46564d] ml-7 list-disc">
              <li>Duration: 3 years full-time postgraduate program</li>
              <li>Admission: Through NEET-MDS and state counseling</li>
              <li>Eligibility: BDS degree + 1 year internship completion required</li>
              <li>All five specialities are permitted by the National Dental Commission for 2026-27 (18 seats)</li>
              <li>Stipend may be provided to MDS students as per norms</li>
              <li>Excellent clinical exposure with 200+ dental chairs</li>
              <li>Research facilities and dissertation support available</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Moved up 2026-10-21 (marketing audit L4): the form sits right under the fee tables. */}
      {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser cannot POST there */}
      {/* directly - the endpoint sends no Access-Control-Allow-Origin header. */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
          <div className="max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14">
              <div>
<h2 className="text-white font-semibold text-2xl lg:text-[38px] leading-[1.18] tracking-[-0.018em] text-balance mb-2 lg:mb-4">Want the full cost for your quota?</h2>
              <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-[1.65] text-pretty mb-6 lg:mb-0">Leave your number, then call or WhatsApp our admission team for the year-by-year cost.</p>
</div>
              <DentalEnquiryForm sourcePage="fees-structure" />
          </div>
      </section>

      {/* Payment Information */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Payment Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Payment Modes */}
            <div className="p-5 sm:p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <h3 className="text-xl font-bold text-[#0b6d41] mb-4 flex items-center gap-2">
                <svg className="shrink-0 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Accepted Payment Modes
              </h3>
              <ul className="space-y-3 text-[#46564d]">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Demand Draft (DD) in favor of "JKKN Dental College"</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Online Bank Transfer (NEFT/RTGS)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Payment at College Office (Cash/Card)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>UPI and Digital Payment Options</span>
                </li>
              </ul>
            </div>

            {/* Installment Options */}
            <div className="p-5 sm:p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <h3 className="text-xl font-bold text-[#0b6d41] mb-4 flex items-center gap-2">
                <svg className="shrink-0 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Installment Facility
              </h3>
              <p className="text-[#46564d] mb-4">
                Fee payment can be made in installments. Contact the admission office for available installment plans:
              </p>
              <ul className="space-y-3 text-[#46564d]">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Semester-wise payment options</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Custom payment plans available</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Every fee component is listed on this page; deposits are refundable</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* A-08. These four questions were already declared in faqSchema and shown to nobody -
          the page emitted FAQPage markup with no visible question or answer anywhere on it,
          which Google's FAQPage guidelines do not allow. The block below RENDERS faqSchema
          itself rather than a copy of it, so the markup and what a reader sees are the same
          strings by construction and cannot drift. */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Fee questions parents ask
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Answered with the 2026&ndash;27 fees. {collegeFacts.nextYearFeeNote} For a figure specific
            to your quota and course, call the admissions office.
          </p>
          <div className="space-y-5">
            {faqSchema.mainEntity.map((f) => (
              <div
                key={f.name}
                className="p-5 sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc]"
              >
                <h3 className="font-semibold text-[#032816] text-base sm:text-lg mb-2">
                  {f.name}
                </h3>
                <p className="faq-answer text-[#46564d] text-sm sm:text-base leading-relaxed">
                  {f.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact for Fee Queries */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Have Questions About Fees?
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Our admission office is here to provide accurate fee information and answer all your queries.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
              <svg className="w-10 h-10 text-[#0b6d41] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <h3 className="text-[#032816] font-bold mb-2">Call Us</h3>
              <p className="text-[#46564d]">+91 93458 55001</p>
            </div>

            <div className="p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
              <svg className="w-10 h-10 text-[#0b6d41] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <h3 className="text-[#032816] font-bold mb-2">Email Us</h3>
              <p className="text-[#46564d]">dental@jkkn.ac.in</p>
            </div>

            <div className="p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
              <svg className="w-10 h-10 text-[#0b6d41] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h3 className="text-[#032816] font-bold mb-2">Visit Us</h3>
              <p className="text-[#46564d]">Komarapalayam, Tamil Nadu</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/admission-process" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors inline-block text-center font-bold">
              View Admission Process
            </Link>
            <Link href="/contact" className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors inline-block text-center border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white">
              Contact Admission Office
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
