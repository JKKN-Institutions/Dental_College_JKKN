import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/finance-committee/' },
  title: 'Finance Committee | JKKN Dental College',
  description: 'Managing financial operations and oversight at JKKN Dental College. View committee members and their responsibilities.',
  keywords: 'finance committee, financial management, budget oversight, college finance, committee members, JKKN dental college, financial operations',
  openGraph: {
    title: 'Finance Committee | JKKN Dental College',
    description: 'Managing financial operations and oversight at JKKN Dental College. View committee members and their responsibilities.',
    url: 'https://dental.jkkn.ac.in/committee/finance-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function FinanceCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/finance-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Finance Committee - JKKN Dental College',
    description: 'Managing financial operations and oversight at JKKN Dental College. View committee members and their responsibilities.',
    url: 'https://dental.jkkn.ac.in/committee/finance-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Finance Committee | JKKN Dental College',
    description: 'Managing financial operations and oversight at JKKN Dental College. View committee members and their responsibilities.',
    url: 'https://dental.jkkn.ac.in/committee/finance-committee/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            FINANCE COMMITTEE
          </h1>
          <h2 className="text-base font-semibold text-[#46564d] sm:text-lg mb-1">
            JKKN DENTAL COLLEGE AND HOSPITAL
          </h2>
          <h3 className="text-base font-semibold text-[#46564d] sm:text-lg">
            FINANCE COMMITTEE
          </h3>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-[900px]">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Finance Committee of JKKN DENTAL COLELGE AND HOSPITAL is constituted with the following members
            </p>
          </div>
        </div>
      </section>

      {/* Committee Members Table */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
              <thead>
                <tr>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    S.NO
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    NAME
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    DESIGNATION
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    RESPONISIBILITY
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="phone-num px-4 sm:px-5 py-3 align-top text-[#46564d]">1</td>
                  <td className="phone-title px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">DR B DHANASEKAR</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">PRINCIPAL</td>
                  <td data-label="RESPONISIBILITY" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">CHAIRMAN</td>
                </tr>
                <tr>
                  <td className="phone-num px-4 sm:px-5 py-3 align-top text-[#46564d]">2</td>
                  <td className="phone-title px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">MRS. ISVARYALAKSHMI O</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">TREASURER</td>
                  <td data-label="RESPONISIBILITY" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
                <tr>
                  <td className="phone-num px-4 sm:px-5 py-3 align-top text-[#46564d]">3</td>
                  <td className="phone-title px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">DR J. V. KARUNAKARAN</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">HEAD OF THE DEPARTMENT</td>
                  <td data-label="RESPONISIBILITY" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
                <tr>
                  <td className="phone-num px-4 sm:px-5 py-3 align-top text-[#46564d]">4</td>
                  <td className="phone-title px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">MR. VELAYUDHAM</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">FINANCE OFFICER</td>
                  <td data-label="RESPONISIBILITY" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
