import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/institutional-ethical-committee/' },
  title: 'Institutional Ethics Committee (IEC) | JKKN Dental College',
  description: 'JKKN IEC ensures ethical research standards, protecting participant rights and promoting responsible biomedical research practices.',
  keywords: 'institutional ethics committee, IEC, research ethics, biomedical research, participant protection, DHR registration, JKKN Dental College',
  openGraph: {
    title: 'Institutional Ethics Committee (IEC) | JKKN Dental College',
    description: 'JKKN IEC ensures ethical research standards, protecting participant rights and promoting responsible biomedical research practices.',
    url: 'https://dental.jkkn.ac.in/research/institutional-ethical-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const responsibilities = [
  {
    label: 'Reviews & Approves Research Proposals –',
    text: 'Evaluates research studies to ensure they adhere to ethical principles, scientific validity, and participant welfare.',
  },
  {
    label: 'Protects Participant Rights & Well-being –',
    text: 'Ensures informed consent, confidentiality, and risk minimization in all research activities.',
  },
  {
    label: 'Monitors Ongoing Research –',
    text: 'Conducts periodic reviews and audits to ensure ethical compliance throughout the research process.',
  },
  {
    label: 'Guides Researchers on Ethical Conduct –',
    text: 'Provides support and training on ethical guidelines, regulatory requirements, and best practices.',
  },
  {
    label: 'Upholds Institutional & National Research Ethics –',
    text: 'Ensures that all research conducted at JKKN adheres to the regulations set forth by the Indian Council of Medical Research (ICMR) and other governing bodies.',
  },
];

export default function InstitutionalEthicalCommittee() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Institutional Ethics Committee (IEC) | JKKN Dental College',
    description: 'JKKN IEC ensures ethical research standards, protecting participant rights and promoting responsible biomedical research practices.',
    url: 'https://dental.jkkn.ac.in/research/institutional-ethical-committee/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'Institutional Ethical Committee', url: 'https://dental.jkkn.ac.in/research/institutional-ethical-committee/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5 uppercase">
            INSTITUTIONAL ETHICAL COMMITTEE
          </h1>
          
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            The JKKN Institutional Ethics Committee (IEC) is dedicated to ensuring the highest ethical standards in research involving human participants. As a multidisciplinary committee, the IEC plays a critical role in safeguarding the rights, safety, and well-being of research participants while promoting ethical and responsible research practices within JKKN.
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* Official Recognition & Compliance */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Official Recognition &amp; Compliance
              </h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                The JKKN IEC is registered with the Department of Health Research (DHR), Government of India, in compliance with the National Ethical Guidelines for Biomedical and Health Research Involving Human Participants. This registration underscores our commitment to ethical research practices, aligning with national and international standards to ensure research integrity and participant protection.
              </p>
            </div>
          </div>

          {/* Role & Responsibilities */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Role &amp; Responsibilities
              </h2>
            </div>
            <div className="px-5 pt-5 sm:px-7 sm:pt-6">
              <p className="mb-4 text-base font-semibold text-[#032816]">
                The IEC serves as an independent body that:
              </p>
            </div>
            <ul className="space-y-4 px-5 pb-5 sm:px-7 sm:pb-7">
              {responsibilities.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[13px] font-bold bg-[#0b6d41] text-white">
                    {i + 1}
                  </div>
                  <p className="text-base leading-[1.7] text-[#46564d]">
                    <span className="font-bold text-[#0b6d41]">{item.label}</span>{' '}
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Commitment to Ethical Research */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Commitment to Ethical Research
              </h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-5">
              <p className="text-base leading-[1.7] text-[#46564d]">
                By fostering a culture of ethical research, the JKKN IEC strengthens public trust, promotes academic excellence, and ensures that scientific advancements are conducted with integrity and accountability. Our institution remains committed to upholding ethical research practices that contribute to societal well-being while respecting participant dignity and rights. For inquiries or research proposal submissions, please contact
              </p>

              {/* Contact Box */}
              <div className="p-5 space-y-1 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <p className="break-words text-base font-semibold leading-[1.6] text-[#032816]">Dr T Dinesh Kumar</p>
                <p className="break-words text-base font-semibold leading-[1.6] text-[#032816]">Member Secretary</p>
                <p className="break-words text-base font-semibold leading-[1.6] text-[#032816]">JKKN Institutional Ethics Committee</p>
                <p className="break-words text-base font-semibold leading-[1.6] text-[#032816]">E mail Id: iec@jkkn.ac.in</p>
                <p className="break-words text-base font-semibold leading-[1.6] text-[#032816]">Contact No. 8610365007</p>
              </div>
            </div>
          </div>

          {/* PDF Button */}
          <div>
            <a
              href="/pdf/INSTITUTIONAL-ETHICS-COMMITTEE-Provisional-Certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              PROVISIONAL CERTIFICATE
            </a>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
