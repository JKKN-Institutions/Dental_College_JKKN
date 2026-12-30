import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { ClipboardList, Cog, Star, Target, Users } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/iqac/' },
  title: 'IQAC | Internal Quality Assurance Cell | JKKN Dental College',
  description: 'IQAC at JKKN Dental College ensures continuous quality improvement in academics, research, administration, and infrastructure as per NAAC guidelines.',
  keywords: 'IQAC, quality assurance, internal quality cell, academic quality, NAAC IQAC',
  openGraph: {
    title: 'IQAC | Internal Quality Assurance Cell | JKKN Dental College',
    description: 'IQAC at JKKN Dental College ensures continuous quality improvement in academics, research, administration, and infrastructure as per NAAC guidelines.',
    url: 'https://dental.jkkn.ac.in/iqac/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function IQAC() {
  const breadcrumbSchema = generateBreadcrumbSchema('/iqac');
  const webPageSchema = generateWebPageSchema({
    title: 'IQAC | Internal Quality Assurance Cell | JKKN Dental College',
    description: 'IQAC at JKKN Dental College ensures continuous quality improvement in academics, research, administration, and infrastructure as per NAAC guidelines.',
    url: 'https://dental.jkkn.ac.in/iqac/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'IQAC | Internal Quality Assurance Cell | JKKN Dental College',
    description: 'IQAC at JKKN Dental College ensures continuous quality improvement in academics, research, administration, and infrastructure as per NAAC guidelines.',
    url: 'https://dental.jkkn.ac.in/iqac/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Page Content */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">

          {/* Page Title */}
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            INTERNAL QUALITY ASSURANCE CELL (IQAC)
          </h1>

          {/* About IQAC Section */}
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-3">
            About IQAC
          </h2>

          <p className="mb-4 max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
            The <span className="font-bold">Internal Quality Assurance Cell (IQAC)</span> was established at JKKN Dental College & Hospital as per the guidelines of the National Assessment and Accreditation Council (NAAC) to develop a system for conscious, consistent, and catalytic improvement in the overall performance of the institution.
          </p>

          <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
            IQAC ensures quality enhancement and sustenance through institutionalizing good practices in teaching-learning, research, administration, and infrastructure development. It acts as a nodal agency to coordinate quality-related activities and promotes a culture of excellence throughout the institution.
          </p>

          </div>
      </section>

      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 sm:gap-6 lg:grid-cols-2">
          <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-7">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
              <Target className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
              Objectives of IQAC
            </h3>

          <ul className="list-outside list-disc space-y-2.5 break-words pl-5 text-base leading-[1.6] text-[#46564d] marker:text-[#0b6d41]">
            <li>
              To ensure timely, efficient, and progressive performance of academic, administrative, and financial tasks.
            </li>
            <li>
              To promote measures for institutional functioning towards quality enhancement through internalization of quality culture and institutionalization of best practices.
            </li>
            <li>
              To develop a system for conscious, consistent, and catalytic action to improve the academic and administrative performance of the institution.
            </li>
            <li>
              To channelize all efforts and measures of the institution towards promoting quality education.
            </li>
            <li>
              To facilitate the creation of a learner-centric environment conducive to quality education and senior learner growth.
            </li>
            <li>
              To arrange for feedback responses from learners, learning partners, and other stakeholders on quality-related institutional processes.
            </li>
            <li>
              To disseminate information on various quality parameters to all stakeholders.
            </li>
            <li>
              To organize workshops, seminars, and awareness programs on quality-related themes and promotion of quality culture.
            </li>
          </ul>

          </div>
          <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-7">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
              <Cog className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
              Functions of IQAC
            </h3>

          <ul className="list-outside list-disc space-y-2.5 break-words pl-5 text-base leading-[1.6] text-[#46564d] marker:text-[#0b6d41]">
            <li>
              Development and application of quality benchmarks/parameters for various academic and administrative activities.
            </li>
            <li>
              Facilitating the creation of a learner-centric environment for quality education.
            </li>
            <li>
              Collection and analysis of feedback from all stakeholders on quality-related institutional processes.
            </li>
            <li>
              Dissemination of information on quality parameters and best practices.
            </li>
            <li>
              Organization of inter and intra institutional workshops, seminars on quality-related themes.
            </li>
            <li>
              Documentation of various programs/activities leading to quality improvement.
            </li>
            <li>
              Preparation of Annual Quality Assurance Report (AQAR) as per guidelines and parameters of NAAC.
            </li>
            <li>
              Development and maintenance of institutional database for quality-related activities.
            </li>
          </ul>

          </div>
        </div>
      </section>

      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <h3 className="mb-4 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            IQAC Composition
          </h3>

          <p className="mb-6 max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
            The IQAC comprises of the following members as per NAAC guidelines:
          </p>

          <ul className="mb-8 grid max-w-[1000px] list-outside list-disc gap-x-10 gap-y-2.5 pl-5 text-base leading-[1.6] text-[#46564d] marker:text-[#0b6d41] sm:grid-cols-2">
            <li>
              Chairperson - Principal/Head of the Institution
            </li>
            <li>
              Senior faculty members from various departments
            </li>
            <li>
              IQAC Coordinator
            </li>
            <li>
              Management Representative
            </li>
            <li>
              External experts from academia and industry
            </li>
            <li>
              Stakeholder representatives (Alumni, Learners)
            </li>
          </ul>

          {/* View IQAC Document */}
          <div>
            <a
              href="/pdf/IQAC.pdf"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              VIEW IQAC DOCUMENT
            </a>
          </div>

          </div>
      </section>

      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto grid max-w-7xl items-start gap-3 sm:gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-7">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
              <ClipboardList className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
              Key Activities
            </h3>

          <ul className="list-outside list-disc space-y-2.5 break-words pl-5 text-base leading-[1.6] text-[#46564d] marker:text-[#0b6d41]">
            <li>
              Conducting regular IQAC meetings and maintaining minutes
            </li>
            <li>
              Preparation and submission of Annual Quality Assurance Report (AQAR)
            </li>
            <li>
              Organizing senior learner development programs and quality enhancement initiatives
            </li>
            <li>
              Collecting and analyzing feedback from learners, senior learners, and stakeholders
            </li>
            <li>
              Monitoring academic and administrative quality parameters
            </li>
            <li>
              Coordinating with NAAC for accreditation and quality assurance processes
            </li>
            <li>
              Promoting research, innovation, and best practices in dental education
            </li>
            <li>
              Maintaining institutional database and documentation for quality initiatives
            </li>
          </ul>

          </div>
          <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-7">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
              <Star className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
              Quality Initiatives
            </h3>

          <p className="text-base leading-[1.65] text-[#46564d]">
            JKKN Dental College & Hospital, through IQAC, continuously strives for excellence in dental education by implementing innovative teaching methodologies, promoting research culture, ensuring infrastructure development, and fostering industry-academia collaboration. Our commitment to quality assurance reflects in our NAAC accreditation and continuous improvement in NIRF rankings.
          </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
