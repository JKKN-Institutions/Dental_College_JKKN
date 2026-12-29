import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { BookOpen, FileText, Megaphone, Phone, Siren, Users } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/anti-ragging-committee/' },
  title: 'Anti Ragging Committee | JKKN Dental College',
  description: 'JKKN Dental College maintains zero-tolerance towards ragging. View committee members, UGC guidelines, and helpline for a safe campus.',
  keywords: 'anti ragging committee, ragging free campus, student safety, UGC guidelines, zero tolerance policy, JKKN dental college, anti ragging helpline',
  openGraph: {
    title: 'Anti Ragging Committee | JKKN Dental College',
    description: 'JKKN Dental College maintains zero-tolerance towards ragging. View committee members, UGC guidelines, and helpline for a safe campus.',
    url: 'https://dental.jkkn.ac.in/committee/anti-ragging-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function AntiRaggingCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/anti-ragging-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Anti Ragging Committee - JKKN Dental College',
    description: 'JKKN Dental College maintains zero-tolerance towards ragging. View committee members, UGC guidelines, and helpline for a safe campus.',
    url: 'https://dental.jkkn.ac.in/committee/anti-ragging-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Anti Ragging Committee | JKKN Dental College',
    description: 'JKKN Dental College maintains zero-tolerance towards ragging. View committee members, UGC guidelines, and helpline for a safe campus.',
    url: 'https://dental.jkkn.ac.in/committee/anti-ragging-committee/',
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
            ANTI RAGGING COMMITTEE
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-2">
            Anti-Ragging Committee
          </h2>
          <p className="text-base text-[#46564d] sm:text-lg">
            Creating a Safe, Respectful, and Inclusive Campus for All
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-[900px]">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px] mb-4">
              At <span className="font-bold">JKKN Dental College &amp; Hospital</span>, we uphold the highest standards of learner welfare, dignity, and discipline. In line with the directives of the University Grants Commission (UGC) and National Dental Commission (formerly Dental Council of India), our college maintains a strict zero-tolerance policy towards ragging in any form.
            </p>
            <p className="text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              The Anti-Ragging Committee has been constituted to ensure a ragging-free environment on campus, actively monitor learner interactions, and take swift action in case of any violations. We are committed to maintaining a culture of respect, safety, and academic excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div>
            <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4 flex items-center gap-3">
              <Users className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Members of the Anti-Ragging Committee
            </h3>
            <p className="text-[#46564d] text-base leading-relaxed mb-6">
              Click the link below to view the current members of the Anti-Ragging Committee:
            </p>
            <a
              href="/pdf/ANTI-RAGGING-COMMITTEE-ViewCommitteeMembers.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              VIEW COMMITTEE MEMBERS
            </a>
          </div>
        </div>
      </section>

      {/* Public Disclosure */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4 flex items-center gap-3">
            <Megaphone className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Public Disclosure as per UGC Guidelines
          </h3>
          <p className="text-[#46564d] text-base leading-relaxed mb-6">
            In compliance with UGC regulations, the following measures are in place to prevent and address ragging:
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 mb-8">
            {[
              'Display of anti-ragging posters across campus and hostels.',
              'Mandatory anti-ragging undertakings by all learners and learning partners at the time of admission.',
              'Orientation programs sensitizing learners about ragging and its consequences.',
              'Round-the-clock availability of anti-ragging helpline numbers and email.',
              'Immediate disciplinary action against offenders, including suspension or expulsion as per UGC rules.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{item}</p>
              </div>
            ))}
          </div>
          <a
            href="/pdf/ANTI-RAGGING-COMMITTEE-PublicDisclosures.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
          >
            <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            DOWNLOAD UGC PUBLIC DISCLOSURE
          </a>
        </div>
      </section>

      {/* UGC Guidelines */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4 flex items-center gap-3">
            <BookOpen className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> UGC Guidelines on Ragging
          </h3>
          <p className="text-[#46564d] text-base leading-relaxed mb-6">
            The UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions, 2009 provide a comprehensive framework to prevent and penalize ragging. Highlights include:
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 mb-8">
            {[
              'Definition and forms of ragging.',
              'Preventive measures for institutions.',
              'Role and responsibilities of the Anti-Ragging Committee and Squad.',
              'Procedures for lodging and addressing complaints.',
              'Punishments ranging from warning to rustication and legal prosecution.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{item}</p>
              </div>
            ))}
          </div>
          <a
            href="/pdf/ANTI-RAGGING-COMMITTEE-UGC-Guideliness.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
          >
            <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            READ FULL UGC GUIDELINES
          </a>
        </div>
      </section>

      {/* Helpline */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6 flex items-center gap-3">
            <Phone className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Anti-Ragging Helpline
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {[
              { label: 'College Helpline:', value: '' },
              { label: 'UGC National Anti-Ragging Helpline:', value: '1800-180-5522' },
              { label: 'Email:', value: 'helpline@antiragging.in' },
              { label: 'Website:', value: 'www.antiragging.in' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  {label}{value && <span className="font-semibold text-[#032816]"> {value}</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Ragging */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-4 flex items-center gap-3">
            <Siren className="h-6 w-6 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /> Report Ragging
          </h3>
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            If you or someone you know is experiencing ragging, do not stay silent. Report immediately using the helpline or contact any senior learner member of the Anti-Ragging Committee. All reports will be handled with strict confidentiality and urgency.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
