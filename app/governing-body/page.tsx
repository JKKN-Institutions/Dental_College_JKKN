import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Check } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/governing-body/' },
  title: 'Governing Body | JKKN Dental College',
  description: 'Explore the Governing Body of JKKN Dental College, guiding excellence in dental education, healthcare, and institutional governance.',
  keywords: 'Governing Body, JKKN Dental College, governance, institutional policies, dental education governance, academic excellence, healthcare leadership',
  openGraph: {
    title: 'Governing Body | JKKN Dental College',
    description: 'Explore the Governing Body of JKKN Dental College, guiding excellence in dental education, healthcare, and institutional governance.',
    url: 'https://dental.jkkn.ac.in/governing-body/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema('/governing-body/');
const speakableSchema = generateSpeakableWebPageSchema({
  title: 'Governing Body | JKKN Dental College',
  description: 'Explore the Governing Body of JKKN Dental College, guiding excellence in dental education, healthcare, and institutional governance.',
  url: 'https://dental.jkkn.ac.in/governing-body/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

export default function GoverningBody() {
  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <main className="overflow-x-hidden w-full">
        <Header />

        {/* Hero Section */}
        <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
              GOVERNING BODY
            </h1>
          </div>
        </section>

        {/* Intro Section */}
        <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
          <div className="max-w-7xl mx-auto">
            <div>
              <div>
                <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4">
                  Guiding Excellence in Dental Education &amp; Healthcare
                </h2>
                <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-lg">
                  The <span className="font-bold text-[#032816]">Governing Body of JKKN Dental College &amp; Hospital</span> is dedicated to upholding the highest standards of <span className="font-bold text-[#032816]">academic excellence, research innovation, and patient care</span>. Comprising distinguished professionals from academia, healthcare, and administration, the governing body plays a pivotal role in <span className="font-bold text-[#032816]">strategic planning, policy formulation, and institutional growth</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Role & Responsibilities */}
        <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            <div>
              <div>
                <div className="mb-5">
                  <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    Role &amp; Responsibilities
                  </h3>
                </div>
                <p className="mb-5 text-base leading-[1.65] text-[#46564d] sm:text-lg">
                  The Governing Body provides <span className="font-bold text-[#032816]">visionary leadership</span> and ensures the smooth functioning of the institution by:
                </p>
                <div className="space-y-3">
                  {[
                    { title: 'Setting Institutional Policies', desc: 'Defining governance frameworks to enhance academic and operational efficiency.' },
                    { title: 'Ensuring Quality Education', desc: 'Overseeing learning framework development, senior learner recruitment, and learner welfare initiatives.' },
                    { title: 'Advancing Research & Innovation', desc: 'Supporting scientific research, collaborations, and technological advancements.' },
                    { title: 'Upholding Ethical Standards', desc: 'Ensuring compliance with regulatory authorities, accreditation bodies, and ethical guidelines.' },
                    { title: 'Strengthening Community Engagement', desc: 'Promoting outreach programs, public health initiatives, and social responsibility.' },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3 rounded-[14px] border border-[#d9e4dc] bg-white px-4 py-3.5 sm:px-5">
                      <Check className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                      <p className="text-base leading-[1.6] text-[#46564d]">
                        <span className="font-bold text-[#032816]">{item.title}</span> – {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Council Members Table */}
        <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            <div>
              <div>
                <div className="mb-5">
                  <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    GOVERNING COUNCIL MEMBERS 2025-26
                  </h3>
                </div>
                <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
                  <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
                    <thead>
                      <tr>
                        <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                          S.NO
                        </th>
                        <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                          DESIGNATION
                        </th>
                        <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                          NAME OF THE MEMBER
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { no: '1.', designation: 'CHAIRPERSON', name: 'SMT.N.SENDAMARAAI' },
                        { no: '2.', designation: 'MANAGING DIRECTOR', name: 'MR. S.OMMSHARRAVANA' },
                        { no: '3.', designation: 'MANAGEMENT MEMBER-TRUSTEE', name: 'MRS. O.ISVARYA LAKSHMI' },
                        { no: '4.', designation: 'MANAGEMENT MEMBER- CHIEF ADMINISTRATIVE OFFICER', name: 'MR.RAJENDIRAN' },
                        { no: '5.', designation: 'PRINCIPAL-MEMBER SECRETARY', name: 'DR.DHANASEKAR BALAKRISHNAN' },
                        { no: '6.', designation: 'VICE PRINCIPAL', name: 'DR. B SASIREKHA' },
                        { no: '7.', designation: 'FACULTY MEMBER-ACADEMICS', name: '1.DR.J.V.KARUNAKARAN, 2.DR.G.PRANAVADHYANI, 3.DR.C.DHINESH KUMAR' },
                        { no: '8.', designation: 'EXPERTISE IN HEALTH CARE AND PUBLIC HEALTH', name: '1.DR.NAVEEN RAJ' },
                        { no: '9.', designation: 'EXTERNAL EXPERT-EDUCATIONALIST', name: 'PROFESSOR.DR.H.THAMIZHCHELVAN' },
                      ].map((row) => (
                        <tr key={row.no}>
                          <td className="phone-num px-4 sm:px-5 py-3 align-top text-[#46564d]">
                            {row.no}
                          </td>
                          <td className="phone-title px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">
                            {row.designation}
                          </td>
                          <td data-label="NAME OF THE MEMBER" className="[overflow-wrap:anywhere] px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">
                            {row.name}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Commitment to Excellence */}
        <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            <div>
              <div>
                <div className="mb-5">
                  <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    Commitment to Excellence
                  </h3>
                </div>
                <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-lg">
                  The <span className="font-bold text-[#032816]">Governing Body of JKKN Dental College &amp; Hospital</span> is committed to fostering a <span className="font-bold text-[#032816]">progressive learning environment, innovative research, and high-quality patient care</span>. By ensuring efficient governance, the institution continues to make a significant impact in <span className="font-bold text-[#032816]">dental education, healthcare, and community service</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <FloatingWhatsApp />
      </main>
    </>
  );
}
