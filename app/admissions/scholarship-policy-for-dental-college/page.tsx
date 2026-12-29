import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import EnquirySection from '@/components/lead/EnquirySection';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/admissions/scholarship-policy-for-dental-college/' },
  title: 'Scholarships & Aid | JKKN Dental College',
  description: 'Explore JKKN Dental College scholarship programs for academic excellence, sports achievements, and special circumstances. Apply for financial aid.',
  keywords: 'dental college scholarship, JKKN scholarship policy, academic scholarship, sports quota scholarship, single parent scholarship, NEET scholarship, financial aid',
  openGraph: {
    title: 'Scholarships & Aid | JKKN Dental College',
    description: 'Explore JKKN Dental College scholarship programs for academic excellence, sports achievements, and special circumstances. Apply for financial aid.',
    url: 'https://dental.jkkn.ac.in/admissions/scholarship-policy-for-dental-college/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What scholarships are available at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JKKN Dental College offers several scholarship categories: Academic Achievement Scholarships (based on rural area background and NEET mark percentage), Sports Quota Scholarships (for state-level winners or runners-up in sports including Wrestling, Volleyball, Basketball, Kho Kho, Kabaddi, and Badminton), Single Parent Scholarship, JKKN Student Scholarship, Recommendation Letter from Governing Body scholarship, Gold Medal achievement scholarship, and Government scholarships as per government norms (SC/ST, OBC, minority categories)."
      }
    },
    {
      "@type": "Question",
      "name": "Who is eligible for scholarships at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Eligibility for scholarships at JKKN Dental College varies by category. Academic Achievement Scholarships are awarded based on rural area background (villages, tribal areas, underdeveloped towns) and NEET mark percentage. Sports Quota Scholarships are for learners who have achieved winner or runner-up positions in state-level tournaments. The Single Parent Scholarship requires documentation of single-parent status. Government scholarships follow standard government eligibility norms for SC/ST, OBC, and minority communities."
      }
    },
    {
      "@type": "Question",
      "name": "How to apply for a scholarship at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To apply for a scholarship at JKKN Dental College, approach the admission officer who will verify your eligibility and provide the application form. Fill out the form and submit it with required supporting documents. For Sports Quota Scholarships, provide documentation of sports achievements. For the Single Parent Scholarship, submit relevant proof of single-parent status. For government scholarships, apply through the appropriate government scholarship portal. Contact the admissions office at +91 9345855001 for assistance."
      }
    },
    {
      "@type": "Question",
      "name": "How is the scholarship amount awarded at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At JKKN Dental College, scholarship amounts are directly reduced from the learner's tuition fees — meaning eligible learners pay a reduced fee amount rather than receiving a cash award. Scholarship amounts vary by category. Note that scholarships at JKKN Dental are not renewable (one-time benefit). Sports Quota Scholarship recipients must additionally fulfil mandatory conditions including daily practice and participation in all tournaments."
      }
    },
    {
      "@type": "Question",
      "name": "Are there government scholarships for dental learners at JKKN?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, JKKN Dental College facilitates government scholarships as per government norms. Eligible learners from SC/ST, OBC, and minority communities can apply for state and central government scholarship schemes. Learners are advised to apply through official government scholarship portals such as the National Scholarship Portal (NSP) and Tamil Nadu state scholarship schemes. The admissions office can guide learners on available government scholarship options."
      }
    }
  ]
};

const tocItems = [
  { label: 'Purpose', indent: false },
  { label: 'Academic Achievement Scholarships:', indent: false },
  { label: 'Sports Quota Scholarships:', indent: false },
  { label: 'Important Note', indent: true },
  { label: 'Application Process', indent: false },
  { label: 'Other Scholarships:', indent: false },
  { label: 'Single Parent Scholarship', indent: true },
  { label: 'JKKN Student Scholarship', indent: true },
  { label: 'Recommendation Letter from Governing Body', indent: true },
  { label: 'Acquired Gold medal', indent: true },
  { label: 'Government scholarship', indent: false },
  { label: 'Application Process:', indent: false },
  { label: 'Steps to Apply', indent: true },
  { label: 'Academic Achievement Scholarships', indent: true },
  { label: 'Sports Quota Scholarships', indent: true },
  { label: 'Single Parent Scholarship', indent: true },
  { label: 'JKKN Student Scholarship', indent: true },
  { label: 'Award Details', indent: false },
  { label: 'Renewal and Compliance:', indent: false },
  { label: 'Scholarship Renewal', indent: true },
  { label: 'Compliance for Sports Quota Scholarship', indent: true },
  { label: 'Policy Review', indent: false },
];

const otherScholarships = [
  'Single Parent Scholarship:',
  'JKKN Student Scholarship:',
  'Recommendation Letter from Governing Body',
  'Acquired Gold medal',
];

const applicationSteps = [
  'All applicants must approach the admission officer , who will verify their eligibility and provide the admission form',
  'The applicant must fill out the application form and submit to the concerned person with the supporting documents.',
  'Sports Quota Scholarships: Applicants must provide documentation of their sports achievements and participation.',
  'Single Parent Scholarship: Applicants must provide relevant documentation proving single-parent status.',
  'JKKN Student Scholarship: No additional application is required for this category.',
  'Recommendation Letter from Governing Body:Applicants must provide relevant recommendation letter from governing Body.',
  'Acquired Gold medal:Applicants must provide documentation of their Gold medals.',
];

const awardDetails = [
  'Scholarship amounts will be directly reduced by the learner\'s tuition fees.',
];

const renewalItems = [
  'All categories of Scholarships are not renewable.',
  'Sports Quota Scholarship recipients must adhere to the mandatory conditions mentioned in the sports quota section.',
];

export default function ScholarshipPolicy() {
  const breadcrumbSchema = generateBreadcrumbSchema('/admissions/scholarship-policy-for-dental-college');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Scholarships & Aid | JKKN Dental College',
    description: 'Explore JKKN Dental College scholarship programs for academic excellence, sports achievements, and special circumstances. Apply for financial aid.',
    url: 'https://dental.jkkn.ac.in/admissions/scholarship-policy-for-dental-college/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-[#46564d]">
            <span>Home</span>
            <span>›</span>
            <span className="text-[#032816]">SCHOLARSHIP POLICY FOR DENTAL COLLEGE</span>
          </div>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5 uppercase">
            SCHOLARSHIP POLICY FOR DENTAL COLLEGE
          </h1>
          
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* Table of Contents */}
          <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]">Contents</p>
            <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2">
              {tocItems.map((item, index) => (
                <li
                  key={index}
                  className={`flex items-start gap-2 text-base leading-snug text-[#46564d] ${item.indent ? 'pl-6' : ''}`}
                >
                  
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Section 1: Purpose */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">1</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Purpose:</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                The Dental College Scholarship Program aims to provide financial assistance to learners who exhibit exceptional academic performance, sports achievements, and special circumstances. This policy outlines the eligibility criteria, application process, and award details for various scholarship categories.
              </p>
            </div>
          </div>

          {/* Section 2: Academic Achievement Scholarships */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">2</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Academic Achievement Scholarships:</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                The following scholarships will be awarded based on the applicant's rural area ( villages, Tribal areas, underdeveloped towns, hamlets, and farms) and NEET mark percentage
              </p>
            </div>
          </div>

          {/* Section 3: Sports Quota Scholarships */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">3</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Sports Quota Scholarships:</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              <p className="text-base leading-[1.7] text-[#46564d]">
                A tuition fee scholarship will be provided to learners who have achieved winner or runner-up positions in state-level tournaments in the following sports: Wrestling, Volleyball, Basketball, Kho Kho, Kabaddi, and Badminton.
              </p>
              {/* Important Note */}
              <div className="p-4 bg-[#f3f9f5] sm:p-5 rounded-[14px] border border-[#d9e4dc]">
                <p className="mb-3 text-base font-semibold text-[#032816]">*Important Note</p>
                <ul className="space-y-2">
                  {['A minimum of two learners is required for admission', 'Daily Practice Compulsory', 'Participating in All Tournaments is compulsory.'].map((note, i) => (
                    <li key={i} className="flex items-start gap-3 text-base leading-[1.6] text-[#46564d]">
                      <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section 4: Other Scholarships */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">4</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Other Scholarships:</h2>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              {otherScholarships.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-base leading-[1.6] text-[#46564d]">
                  
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Section 5: Government Scholarships */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">5</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Government scholarships:</h2>
            </div>
            <div className="px-5 pt-5 sm:px-7 sm:pt-6">
              <p className="mb-4 text-base leading-[1.7] text-[#46564d]">
                The following government scholarships are available for BDS learners as per eligibility:
              </p>
            </div>
            <div className="px-5 pb-5 sm:px-7 sm:pb-7">
              <table className="phone-cards phone-split w-full overflow-hidden rounded-[14px] border border-[#d9e4dc] text-left text-[15px] leading-[1.5] text-[#46564d] sm:border-separate sm:border-spacing-0 [&_td]:align-top sm:[&_td]:border-t sm:[&_td]:border-[#e3ece6]">
                <thead>
                  <tr>
                    <th scope="col" className="bg-[#e4f3ea] px-4 py-3 text-sm font-semibold text-[#032816] sm:px-5">Category</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 py-3 text-sm font-semibold text-[#032816] sm:px-5">Scholarship</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 py-3 text-sm font-semibold text-[#032816] sm:px-5">GQ</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 py-3 text-sm font-semibold text-[#032816] sm:px-5">MQ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="phone-group px-4 py-3 font-semibold text-[#032816] sm:border-r sm:px-5" rowSpan={2}>SC / SCA / ST / BC-CC</td>
                    <td className="phone-title px-4 py-3 sm:px-5">PMSS (Community Scholarship)</td>
                    <td data-label="GQ" className="phone-line px-4 py-3 font-semibold text-[#0b6d41] sm:px-5">As Per Government Norm</td>
                    <td data-label="MQ" className="phone-line px-4 py-3 font-semibold text-[#0b6d41] sm:px-5">6L / Yr</td>
                  </tr>
                  <tr>
                    <td className="phone-title px-4 py-3 sm:px-5">Maintenance Scholarship</td>
                    <td data-label="GQ" className="phone-line px-4 py-3 font-semibold text-[#0b6d41] sm:px-5">5K &lt; 10K / Yr</td>
                    <td data-label="MQ" className="phone-line px-4 py-3 text-[#46564d] sm:px-5">—</td>
                  </tr>
                  <tr>
                    <td className="phone-group px-4 py-3 font-semibold text-[#032816] sm:border-r sm:px-5" rowSpan={3}>BC / MBC / DNC / BCM</td>
                    <td className="phone-title px-4 py-3 sm:px-5">First Graduate</td>
                    <td data-label="GQ" className="phone-line px-4 py-3 font-semibold text-[#0b6d41] sm:px-5">40K / Yr</td>
                    <td data-label="MQ" className="phone-line px-4 py-3 text-[#46564d] sm:px-5">—</td>
                  </tr>
                  <tr>
                    <td className="phone-title px-4 py-3 sm:px-5">Community Scholarship</td>
                    <td data-label="GQ" className="phone-line px-4 py-3 font-semibold text-[#0b6d41] sm:px-5">5K &lt; 10K / Yr</td>
                    <td data-label="MQ" className="phone-line px-4 py-3 text-[#46564d] sm:px-5">—</td>
                  </tr>
                  <tr>
                    <td className="phone-title px-4 py-3 sm:px-5">Trust Scholarship (Merit Based)</td>
                    <td data-label="GQ" className="phone-line px-4 py-3 text-[#46564d] sm:px-5">—</td>
                    <td data-label="MQ" className="phone-line px-4 py-3 text-[#46564d] sm:px-5">—</td>
                  </tr>
                  <tr>
                    <td className="phone-group px-4 py-3 font-semibold text-[#032816] sm:border-r sm:px-5">
                      All Community<br />
                      <span className="text-sm font-normal text-[#46564d]">(Govt / Govt Aided School 6 to 12 Std, Tamil Medium)</span>
                    </td>
                    <td className="phone-title px-4 py-3 sm:px-5">Naan Mudhalvan Scholarship</td>
                    <td data-label="GQ, MQ" className="phone-line px-4 py-3 font-semibold text-[#0b6d41] sm:px-5" colSpan={2}>₹1,000 / month (Boys &amp; Girls)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 6: Application Process */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">6</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Application Process:</h2>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              {applicationSteps.map((step, i) => (
                <li key={i} className={`flex items-start gap-3 text-base leading-[1.6] text-[#46564d] ${i >= 5 ? 'pl-4' : ''}`}>
                  
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Section 7: Award Details */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">7</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Award Details:</h2>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              {awardDetails.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-base leading-[1.6] text-[#46564d]">
                  
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Section 8: Renewal and Compliance */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">8</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Renewal and Compliance:</h2>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              {renewalItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-base leading-[1.6] text-[#46564d]">
                  
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Section 9: Policy Review */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">9</div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Policy Review:</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                This scholarship policy will be reviewed quarterly by the relevant Committee to ensure its relevance and effectiveness.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Enquiry form (user's call 2026-11-13): a parent reading the scholarship policy is close to
          applying, and this page had no form (75 India views 2026-05-12..11-11, GA4). */}
      <EnquirySection clean sourcePage="scholarship-policy" heading="Ask About Scholarships and Fees" />

      <FaqAccordion clean tight schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
