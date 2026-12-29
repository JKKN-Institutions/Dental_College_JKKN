import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/research-proposal-and-consent-forms/' },
  title: 'Research Proposal & Consent Forms | JKKN Dental College',
  description: 'Download research proposal templates, informed consent documents, and ethical committee forms for PG dissertation submissions at JKKN.',
  keywords: 'research proposal forms, informed consent, IEC forms, dissertation proposal, clinical research forms, ethics committee, JKKN research',
  openGraph: {
    title: 'Research Proposal & Consent Forms | JKKN Dental College',
    description: 'Download research proposal templates, informed consent documents, and ethical committee forms for PG dissertation submissions at JKKN.',
    url: 'https://dental.jkkn.ac.in/research/research-proposal-and-consent-forms/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const forms = [
  {
    title: 'FORMAT FOR SUBMITTING PG DISSERTATION PROPOSAL',
    href: '/pdf/FORMAT-FOR-SUBMITTING-PG-DISSERTATION-PROPOSAL-RPCF.pdf',
  },
  {
    title: 'Assent form to participate in a clinical research',
    href: '/pdf/Assent-form-to-participate-in-a-clinical-research-RPCF.pdf',
  },
  {
    title: '(For Institute Ethics Committee (IEC)-Human Studies)',
    href: '/pdf/For-Institute-Ethics-Committee-(IEC)-Human Studies-RPCF.pdf',
  },
  {
    title: 'Application form for requesting waiver of consent',
    href: '/pdf/Application-form-for-requesting-waiver-of-consent-RPCF.pdf',
  },
  {
    title: 'INFORMED CONSENT DOCUMENT (ICD) PART-I',
    href: '/pdf/INFORMED-CONSENT-DOCUMENT-(ICD)-PART-I-RPCF.pdf',
  },
  {
    title: 'REVIEW EXEMPTION APPLICATION FORM',
    href: '/pdf/REVIEW-EXEMPTION-APPLICATION-FORM-RPCF.pdf',
  },
  {
    title: 'INFORMED CONSENT DOCUMENT (ICD) PART-2',
    href: '/pdf/INFORMED-CONSENT-DOCUMENT-(ICD)-PART-2-RPCF.pdf',
  },
  {
    title: 'CHECK LIST',
    href: '/pdf/CHECK-LIST-RPCF.pdf',
  },
];

export default function ResearchProposalAndConsentForms() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Research Proposal & Consent Forms | JKKN Dental College',
    description: 'Download research proposal templates, informed consent documents, and ethical committee forms for PG dissertation submissions at JKKN.',
    url: 'https://dental.jkkn.ac.in/research/research-proposal-and-consent-forms/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'Research Proposal & Consent Forms', url: 'https://dental.jkkn.ac.in/research/research-proposal-and-consent-forms/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-[#46564d]">
            <span>Home</span>
            <span>›</span>
            <span className="text-[#032816]">RESEARCH PROPOSAL AND CONSENT FORMS</span>
          </div>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5 uppercase">
            RESEARCH PROPOSAL AND CONSENT FORMS
          </h1>
          
        </div>
      </section>

      {/* Forms Grid */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2">
            {forms.map((form, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-4 p-5 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
              >
                <h2 className="flex-1 text-base font-semibold leading-snug text-[#032816] sm:text-lg">
                  {form.title}
                </h2>
                <a
                  href={form.href}
                  download
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  </svg>
                  &quot;Download&quot;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
