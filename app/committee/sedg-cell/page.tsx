import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { BookOpen, Target, Users, Settings2, GraduationCap, Phone } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/sedg-cell/' },
  title: 'SEDG Cell | JKKN Dental College',
  description: 'Supporting marginalized and economically weaker students with scholarships, mentoring, and inclusive academic opportunities as per NEP 2020.',
  keywords: 'SEDG cell, socio-economic support, disadvantaged groups, scholarships, inclusive education, NEP 2020, UGC guidelines, JKKN dental',
  openGraph: {
    title: 'SEDG Cell | JKKN Dental College',
    description: 'Supporting marginalized and economically weaker students with scholarships, mentoring, and inclusive academic opportunities as per NEP 2020.',
    url: 'https://dental.jkkn.ac.in/committee/sedg-cell/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function SEDGCell() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/sedg-cell');
  const webPageSchema = generateWebPageSchema({
    title: 'SEDG Cell | JKKN Dental College',
    description: 'Supporting marginalized and economically weaker students with scholarships, mentoring, and inclusive academic opportunities as per NEP 2020.',
    url: 'https://dental.jkkn.ac.in/committee/sedg-cell/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'SEDG Cell | JKKN Dental College',
    description: 'Supporting marginalized and economically weaker students with scholarships, mentoring, and inclusive academic opportunities as per NEP 2020.',
    url: 'https://dental.jkkn.ac.in/committee/sedg-cell/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            SEDG CELL
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41]">
            Socio-Economically Disadvantaged Groups (SEDG) Cell
          </h2>
        </div>
      </section>

      {/* About the Cell */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <BookOpen className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> About the Cell
          </h3>
          <div className="max-w-[900px]">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Socio-Economically Disadvantaged Groups (SEDG) Cell at JKK N Dental College &amp; Hospital is committed to fostering an inclusive academic and social environment for learners from marginalized, underprivileged, and economically weaker sections. Guided by the principles of equity and inclusion under NEP 2020 and UGC Guidelines, the Cell strives to ensure that every learner has equal access to academic resources, support services, and growth opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <Target className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Objectives
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">To identify learners from SEDGs and assess their academic and non-academic support needs.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">To implement initiatives that improve access, equity, and outcomes for disadvantaged learners.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">To promote inclusive practices in teaching, learning, and evaluation.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">To monitor and evaluate welfare schemes such as scholarships, mentoring, and skill development.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">To address grievances related to access, discrimination, or equity gaps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Committee Members */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <Users className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Committee Members
          </h3>
          <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
              <thead>
                <tr>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    NAME
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    DESIGNATION
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-4 sm:px-5 py-3 align-bottom text-sm font-semibold text-[#032816]">
                    ROLE IN THE CELL
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">DR./PROF. DHANASEKAR</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">PRINCIPAL</td>
                  <td data-label="ROLE IN THE CELL" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">CHAIRPERSON</td>
                </tr>
                <tr>
                  <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">DR./PROF. RAMYA</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">HEAD OF THE DEPARTMENT - ORTHODONTICS</td>
                  <td data-label="ROLE IN THE CELL" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">CONVENOR</td>
                </tr>
                <tr>
                  <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">DR. KARKUZHALI</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">FACULTY - MICROBIOLOGY</td>
                  <td data-label="ROLE IN THE CELL" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
                <tr>
                  <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">DR. K.M. RAJENDRAN</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">ADMINISTRATIVE STAFF - CAO</td>
                  <td data-label="ROLE IN THE CELL" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
                <tr>
                  <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">MR./MS. GAYATHRI.P</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">STUDENT REPRESENTATIVE (UG - CRRI)</td>
                  <td data-label="ROLE IN THE CELL" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
                <tr>
                  <td className="px-4 sm:px-5 py-3 align-top font-semibold text-[#032816]">MR./MS. KRISHNIKA.S</td>
                  <td data-label="DESIGNATION" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">STUDENT REPRESENTATIVE (UG - SECOND YEAR)</td>
                  <td data-label="ROLE IN THE CELL" className="phone-line px-4 sm:px-5 py-3 align-top text-[#46564d]">MEMBER</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] italic text-[#46564d]">
            (Constituted as per UGC Guidelines for Equitable Opportunity to SEDGs in HEIs)
          </p>
        </div>
      </section>

      {/* Functions */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <Settings2 className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Functions
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Organize orientation and sensitization programs on inclusion and equity.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Coordinate with departments to track academic performance and offer remedial support.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Facilitate access to scholarships, internships, and funding opportunities.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Act as a nodal point for addressing concerns and feedback from SEDG learners.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Collaborate with other institutional bodies like Equal Opportunity Cell, SC/ST Cell, and Women&apos;s Cell.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <GraduationCap className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Support Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Remedial Coaching</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Career Guidance and Skill Development</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Access to Digital Learning Resources</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Scholarship and Financial Aid Support</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#46564d]">Mentorship Programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <Phone className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Contact Us
          </h3>
          <div className="p-8 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
            <p className="text-[#032816] font-bold text-base mb-3">
              Dr Ramya
            </p>
            <p className="text-[#032816] text-base mb-1">
              SEDG Cell,
            </p>
            <p className="text-[#032816] font-bold text-base mb-4">
              JKKN Dental College &amp; Hospital, Natarajapuram, NH-544 (Salem To Coimbatore National Highway), Komarapalayam (TK), Namakkal (DT), Tamil Nadu. 638183.
            </p>
            <p className="text-[#032816] text-base mb-1">
              Email: dental@jkkn.ac.in
            </p>
            <p className="text-[#032816] text-base mb-1">
              Phone: <span className="font-bold text-[#032816]">+91 93458 55001</span>
            </p>
            <p className="text-[#032816] text-base [overflow-wrap:anywhere]">
              Website: https://dental.jkkn.ac.in/sedg-cell/
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
