import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import EnquirySection from '@/components/lead/EnquirySection';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  title: 'Scholarships for 2027-28 Admission | JKKN Dental College',
  description: 'Scholarship details for BDS students at JKKN Dental College. PMSS, Maintenance, First Graduate, Community, Trust, and Naan Mudhalvan scholarships available for eligible students.',
  alternates: {
    canonical: '/scholarships/',
  },
  openGraph: {
    title: 'Scholarships for 2027-28 Admission | JKKN Dental College',
    description: 'Scholarship details for BDS students at JKKN Dental College. PMSS, Maintenance, First Graduate, Community, Trust, and Naan Mudhalvan scholarships available for eligible students.',
    url: 'https://dental.jkkn.ac.in/scholarships/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scholarships for 2027-28 Admission | JKKN Dental College',
    description: 'Scholarship details for BDS students at JKKN Dental College.',
  },
};

export default function ScholarshipsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema('/scholarships');
  const webPageSchema = generateWebPageSchema({
    title: 'Scholarships for 2027-28 Admission | JKKN Dental College',
    description: 'Scholarship details for BDS students at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/scholarships/',
    dateModified: '2026-04-27',
  });

  return (
    <main className="overflow-x-hidden">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />

      <Header />

      {/* Hero Section */}
      <section className="relative bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Scholarship <span className="text-[#0b6d41]">Details</span>
          </h1>
          <p className="max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            Government and institutional scholarships available for eligible BDS learners at JKKN Dental College &amp; Hospital.
          </p>
        </div>
      </section>

      {/* Scholarship Table */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">

          {/* SC/SCA/ST/BC-CC */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4">
              SC / SCA / ST / BC-CC
            </h2>
            <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
              <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6] lg:table-fixed">
                <thead>
                  <tr>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[38%]">Scholarship</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[14%]">Course</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[24%]">GQ</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">MQ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">PMSS (Community Scholarship)</td>
                    <td data-label="Course" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">BDS</td>
                    <td data-label="GQ" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">As Per Government Norm</td>
                    <td data-label="MQ" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">&#8377;6L / Yr</td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">Maintenance Scholarship</td>
                    <td data-label="Course" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">BDS</td>
                    <td data-label="GQ" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">&#8377;5K–10K / Yr</td>
                    <td data-label="MQ" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* BC/MBC/DNC/BCM */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4">
              BC / MBC / DNC / BCM
            </h2>
            <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
              <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6] lg:table-fixed">
                <thead>
                  <tr>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[38%]">Scholarship</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[14%]">Course</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[24%]">GQ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">First Graduate</td>
                    <td data-label="Course" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">BDS</td>
                    <td data-label="GQ" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">&#8377;40K / Yr</td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">Community Scholarship</td>
                    <td data-label="Course" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">BDS</td>
                    <td data-label="GQ" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">&#8377;5K–10K / Yr</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* All Community – Tamil Medium */}
          <div>
            <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-1">
              All Community
            </h2>
            <p className="mb-4 text-base leading-[1.6] text-[#46564d]">
              Govt / Govt Aided School (6 to 12 Std) — Tamil Medium
            </p>
            <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
              <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6] lg:table-fixed">
                <thead>
                  <tr>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[38%]">Scholarship</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[14%]">Course</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816] lg:w-[24%]">Amount</th>
                    <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">Quota</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">Trust Scholarship (Merit Based)</td>
                    <td data-label="Course" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">BDS</td>
                    <td data-label="Amount" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">—</td>
                    <td data-label="Quota" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MQ / GQ</td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">Naan Mudhalvan Scholarship</td>
                    <td data-label="Course" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">BDS</td>
                    <td data-label="Amount" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">&#8377;1,000 / month</td>
                    <td data-label="Quota" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">Boys &amp; Girls</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Have Questions About Scholarships?
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Contact our admission office for eligibility details and application process.
          </p>
          <div className="grid gap-3 md:grid-cols-2 md:gap-5">
            <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Call Us</h3>
              <p className="text-base text-[#46564d]">+91 93458 55001</p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Email Us</h3>
              <p className="text-base text-[#46564d]">dental@jkkn.ac.in</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry form (user's call 2026-11-13): scholarship readers are fee-minded parents and the page
          had no form. */}
      <EnquirySection clean sourcePage="scholarships" heading="Ask About Scholarships and Fees" />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
