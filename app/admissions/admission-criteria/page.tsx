import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import EnquirySection from '@/components/lead/EnquirySection';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { JKKN_BDS_CUTOFF_2026_ANSWER } from '@/data/tnBdsCutoff2026';

export const metadata: Metadata = {
  alternates: { canonical: '/admissions/admission-criteria/' },
  title: 'Admission Criteria | BDS & MDS Eligibility | JKKN Dental',
  description: 'JKKN Dental College admission criteria for BDS and MDS. NEET eligibility, qualifying marks, age limits, and selection process for dental courses.',
  keywords: 'admission criteria, eligibility, NEET requirements, BDS eligibility, MDS eligibility, admission requirements',
  openGraph: {
    title: 'Admission Criteria | BDS & MDS Eligibility | JKKN Dental',
    description: 'JKKN Dental College admission criteria for BDS and MDS. NEET eligibility, qualifying marks, age limits, and selection process for dental courses.',
    url: 'https://dental.jkkn.ac.in/admissions/admission-criteria/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema('/admissions/admission-criteria/');

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the eligibility criteria for BDS admission at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To be eligible for BDS admission at JKKN Dental College, candidates must have passed 10+2 (Class 12) with Physics, Chemistry, and Biology, securing a minimum of 50% marks in these subjects taken together. Candidates must also have qualified in the NEET-UG examination. The BDS program is a 5-year course (4 years academic + 1 year CRRI internship) with 100 seats affiliated to TN Dr. MGR Medical University and approved by the National Dental Commission (NDC), formerly the Dental Council of India."
      }
    },
    {
      "@type": "Question",
      "name": "What is the NEET cutoff for JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": JKKN_BDS_CUTOFF_2026_ANSWER
      }
    },
    {
      "@type": "Question",
      "name": "Is there management quota admission at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, JKKN Dental College admits BDS candidates under both government quota, allotted through Tamil Nadu state counselling, and management quota. Management quota admissions are conducted by the college through the official admission portal after NEET-UG qualification. Candidates must still qualify in NEET-UG to be eligible for management quota seats."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are required for BDS admission at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Candidates seeking BDS admission at JKKN Dental College typically need to submit the following documents: NEET-UG scorecard and rank letter, Class 10 and Class 12 mark sheets and pass certificates, transfer certificate from last institution, community/caste certificate (if applicable), nativity certificate, conduct and character certificate, passport-size photographs, Aadhaar card or government-issued photo ID, and medical fitness certificate. Contact the admissions office for the complete and most current document checklist."
      }
    },
    {
      "@type": "Question",
      "name": "How to apply for MDS admission at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For MDS admission at JKKN Dental College, candidates must hold a BDS degree from a NDC-recognized dental college and have completed a 1-year mandatory internship. Admission is based on NEET-MDS (NEET-PG) scores. JKKN Dental College offers MDS in specializations including Prosthodontics & Oral Implantology, Conservative Dentistry & Endodontics, Orthodontics & Dentofacial Orthopedics, Periodontics, and Oral Medicine & Radiology. Apply through the state counseling process or contact the admissions office at +91 9345855001."
      }
    }
  ]
};

const speakableSchema = generateSpeakableWebPageSchema({
  title: 'Admission Criteria | BDS & MDS Eligibility | JKKN Dental',
  description: 'JKKN Dental College admission criteria for BDS and MDS. NEET eligibility, qualifying marks, age limits, and selection process for dental courses.',
  url: 'https://dental.jkkn.ac.in/admissions/admission-criteria/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

export default function AdmissionCriteria() {
  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
    <main>
      <Header />

      {/* Page Content */}
      <div className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Page Title */}
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            ADMISSION CRITERIA
          </h1>

          {/* Content */}
          <div className="max-w-[900px] space-y-3 text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65] sm:[&>p]:text-[17px]">
            <p>
              Candidate must have obtained 50% marks in Physics, Chemistry and Biology taken together also should have compulsorily qualified from NEET-UG examination.
            </p>

            <p>
              The minimum eligibility for MDS is a BDS degree with a one year mandatory internship from a dental college recognized by the National Dental Commission.
            </p>

            <p>
              The score in the NEET- MDS will be the basis of selection in MDS course.
            </p>

            <p className="!mt-9 !text-xl font-semibold !leading-snug text-[#032816] sm:!text-2xl">
              BDS ADMISSION
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              PROGRAM -BDS
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              ELIGIBILITY CRITERIA-50% marks taken together in 12th physics, chemistry, biology with NEET-UG qualified
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              DURATION-5 years (4 years +1 year CRRI)
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              SEAT METRIX-GOVERNMENT:35
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              MANAGEMENT:65
            </p>

            <p className="!mt-9 !text-xl font-semibold !leading-snug text-[#032816] sm:!text-2xl">
              MDS ADMISSION
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              PROGRAM-MDS
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              ELIGIBILITY CRITERIA-BDS degree from NDC recognized dental college + NEET-PG qualified
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              SPECIALIZATION AND DURATION-
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              PROSTHODONTICS & ORAL IMPLANTOLOGY-3 years
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              CONSERVATIVE DENTISTRY & ENDODONTICS-3 years
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              ORTHODONTICS & DENTOFACIAL ORTHOPEDICS-3 years
            </p>

            <p className="border-t border-[#e3ece6] pt-3 text-[#032816]">
              PERIODONTICS-3 years
            </p>
          </div>

        </div>
      </div>

      {/* Enquiry form (user's call 2026-11-13): eligibility readers are deciding, and the page had no form. */}
      <EnquirySection clean sourcePage="admission-criteria" />

      <FaqAccordion clean tight schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
    </>
  );
}
