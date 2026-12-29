import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Check } from 'lucide-react';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/information-center/right-to-information-rti/' },
  title: 'Right to Information (RTI) - JKKN Dental College',
  description: 'Access RTI information at JKKN Dental College & Hospital. Learn how to file RTI applications and contact CPIO for transparency and accountability.',
  keywords: 'RTI JKKN dental, right to information, RTI Act 2005, CPIO contact, RTI application, transparency, public information officer, UGC guidelines, RTI online, information access',
  openGraph: {
    title: 'Right to Information (RTI) - JKKN Dental College',
    description: 'Access RTI information at JKKN Dental College & Hospital. Learn how to file RTI applications and contact CPIO for transparency and accountability.',
    url: 'https://dental.jkkn.ac.in/information-center/right-to-information-rti/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function RightToInformation() {
  const webPageSchema = generateWebPageSchema({
    title: 'Right to Information (RTI) - JKKN Dental College',
    description: 'Access RTI information at JKKN Dental College & Hospital. Learn how to file RTI applications and contact CPIO for transparency and accountability.',
    url: 'https://dental.jkkn.ac.in/information-center/right-to-information-rti/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Right to Information (RTI) - JKKN Dental College',
    description: 'Access RTI information at JKKN Dental College & Hospital. Learn how to file RTI applications and contact CPIO for transparency and accountability.',
    url: 'https://dental.jkkn.ac.in/information-center/right-to-information-rti/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Information Center', url: 'https://dental.jkkn.ac.in/information-center/' },
        { name: 'Right to Information', url: 'https://dental.jkkn.ac.in/information-center/right-to-information-rti/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            RIGHT TO INFORMATION (RTI)
          </h1>
          
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41]">
            Right to Information (RTI) – JKKN Dental College &  Hospital
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* Ensuring Transparency & Accountability */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Ensuring Transparency & Accountability
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                At JKKN Dental College &  Hospital, we are committed to maintaining transparency, accountability, and openness in accordance with the Right to Information (RTI) Act, 2005, as per the University Grants Commission (UGC) guidelines. We ensure that all stakeholders, including learners, senior learners, and the public, have access to information about our institution&apos;s administration, policies, and functioning.
              </p>
            </div>
          </div>

          {/* About the RTI Act, 2005 */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                About the RTI Act, 2005
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                The Right to Information (RTI) Act, 2005, empowers citizens to seek information from public institutions to promote transparency and good governance. As a higher education institution, JKKN Dental College &amp; Hospital complies with this act by providing timely and relevant information to the public.
              </p>
            </div>
          </div>

          {/* Information Available Under RTI */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Information Available Under RTI
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d] mb-4">
                As per UGC guidelines, the following information is accessible under RTI:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p className="text-base leading-[1.7] text-[#46564d]">Institutional Details – Vision, mission, organizational structure, and accreditation status.</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p className="text-base leading-[1.7] text-[#46564d]">Academic Information – Courses offered, senior learner details, admission procedures, and academic regulations.</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p className="text-base leading-[1.7] text-[#46564d]">Financial Transparency – Fees structure, scholarships, grants, and financial statements.</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p className="text-base leading-[1.7] text-[#46564d]">Administrative Policies – Rules, regulations, recruitment policies, and decision-making processes.</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p className="text-base leading-[1.7] text-[#46564d]">Research &amp; Development – Ongoing projects, publications, and collaborations.</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p className="text-base leading-[1.7] text-[#46564d]">Hospital Services – Healthcare facilities, patient services, and public health initiatives.</p>
                </div>
              </div>
            </div>
          </div>

          {/* How to File an RTI Application? */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                How to File an RTI Application?
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                Individuals seeking information under the RTI Act can submit a formal request in writing to the Central Public Information Officer (CPIO) of JKKN Dental College & Hospital.
              </p>
            </div>
          </div>

          {/* RTI Application Process */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                RTI Application Process:
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <p className="text-base leading-[1.7] text-[#46564d]">Step 1: Draft a request mentioning the specific information required.</p>
              </div>
              <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <p className="text-base leading-[1.7] text-[#46564d]">Step 2: Address the application to the Central Public Information Officer (CPIO).</p>
              </div>
              <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <p className="text-base leading-[1.7] text-[#46564d]">Step 3: Pay the prescribed RTI fee as per government norms.</p>
              </div>
              <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <p className="text-base leading-[1.7] text-[#46564d]">Step 4: Submit the application in person, via post, or email (if applicable).</p>
              </div>
              <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <p className="text-base leading-[1.7] text-[#46564d]">Step 5: Await a response within 30 days, as mandated by the RTI Act.</p>
              </div>
            </div>
          </div>

          {/* RTI Contact Details */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                RTI Contact Details
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              <div>
                <p className="text-[#032816] font-bold text-base mb-2">
                  <strong>CENTRE:</strong>
                </p>
                <p className="text-[#46564d] text-base mb-2">
                  Central Public Information Officer (CPIO) <span className="font-semibold text-[#0b6d41]">CPIO DETAILS</span>
                </p>
                <p className="text-[#46564d] text-base">
                  RTI ONLINE <span className="font-semibold text-[#0b6d41]">RTI Online :: Home | Submit RTI Request | Submit RTI First Appeal | View RTI Status | RTI FAQ</span>
                </p>
              </div>
              <div className="border-t border-[#d9e4dc] pt-4">
                <p className="text-[#032816] font-bold text-base mb-2">
                  <strong>STATE, TAMILNADU:</strong>
                </p>
                <p className="text-[#46564d] text-base mb-2">
                  <span className="font-semibold text-[#0b6d41]">RTI Online :: Online RTI Information System</span>
                </p>
                <p className="text-[#46564d] text-base mb-2">
                  Public Information Officers & Appellate Authorities
                </p>
                <p className="text-[#46564d] text-base mb-4">
                  <span className="font-semibold text-[#0b6d41]">Public Information Officers and Appellate Authorities – Right to Information Act, Tamil Nadu</span>
                </p>
                <p className="text-[#46564d] font-semibold text-base mb-3">
                  Health and Family Welfare Department
                </p>
                <div className="space-y-2 ml-4">
                  <p className="text-[#46564d] text-base">
                    Public Information Officers of Health and Family Welfare Department, Secretariat  <span className="font-semibold text-[#0b6d41]">[English Version] [Tamil Version]</span>
                  </p>
                  <p className="text-[#46564d] text-base">
                    Appellate Authorities of Health and Family Welfare Department, Secretariat  [English Version] [Tamil Version]
                  </p>
                  <p className="text-[#46564d] text-base">
                    PIOs and Appellate Authorities of Directorate of Public Health and Preventive Medicine  <span className="font-semibold text-[#0b6d41]">[English Version] [Tamil Version]</span>
                  </p>
                  <p className="text-[#46564d] text-base">
                    PIOs and Appellate Authorities of Directorate of Medical Education
                  </p>
                  <p className="text-[#46564d] text-base">
                    PIOs and Appellate Authorities in the Government Medical Institutions under the control of Director of Medical and Rural Health Services
                  </p>
                  <p className="text-[#46564d] text-base">
                    PIOs and Appellate Authorities of Directorate of Family Welfare  <span className="font-semibold text-[#0b6d41]">[English Version] [Tamil Version]</span>
                  </p>
                  <p className="text-[#46564d] text-base">
                    PIOs and Appellate Authorities of Department of Drug Control Administration  <span className="font-semibold text-[#0b6d41]">[English Version] [Tamil Version]</span>
                  </p>
                  <p className="text-[#46564d] text-base">
                    <span className="font-semibold text-[#0b6d41]">PIOs and Appellate Authorities of Tamil Nadu Health Systems Project</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Exemptions Under RTI */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Exemptions Under RTI
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              <p className="text-base leading-[1.7] text-[#46564d]">
                As per the RTI Act, certain information is exempt from disclosure, including:
              </p>
              <p className="text-base leading-[1.7] text-[#46564d]">
                Personal and confidential information of learners, senior learners, or patients.
              </p>
              <p className="text-base leading-[1.7] text-[#46564d] ml-4">
                Information that affects national security, public safety, or ongoing legal proceedings.
              </p>
              <p className="text-base leading-[1.7] text-[#46564d] ml-4">
                Intellectual property, research data, and internal deliberations.
              </p>
            </div>
          </div>

          {/* Commitment to Transparency */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Commitment to Transparency
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                At JKKN Dental College & Hospital, we uphold the principles of good governance, transparency, and public accountability. Through the RTI framework, we ensure that relevant information is accessible, accurate, and timely to all stakeholders.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-6 items-start pt-4">
            <a
              href="/pdf/RTI-guide-for-cpio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              RTI-guide-for-cpio
            </a>
            <a
              href="/pdf/RTI-Act-2005-Amended-English-Version.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              RTI Act, 2005 (Amended)-English Version
            </a>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
