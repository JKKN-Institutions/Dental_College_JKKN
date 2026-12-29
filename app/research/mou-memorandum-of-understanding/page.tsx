import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Check, FileText, Phone, User } from 'lucide-react';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/mou-memorandum-of-understanding/' },
  title: 'MOU - Memorandum of Understanding | JKKN Dental College',
  description: 'Strategic partnerships with academic institutions, hospitals, and healthcare organizations advancing dental education and research excellence.',
  keywords: 'memorandum of understanding, MOU, academic partnerships, healthcare collaborations, dental education, research collaborations, JKKN partnerships',
  openGraph: {
    title: 'MOU - Memorandum of Understanding | JKKN Dental College',
    description: 'Strategic partnerships with academic institutions, hospitals, and healthcare organizations advancing dental education and research excellence.',
    url: 'https://dental.jkkn.ac.in/research/mou-memorandum-of-understanding/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function MOUPage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'MOU - Memorandum of Understanding | JKKN Dental College',
    description: 'Strategic partnerships with academic institutions, hospitals, and healthcare organizations advancing dental education and research excellence.',
    url: 'https://dental.jkkn.ac.in/research/mou-memorandum-of-understanding/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'MoU', url: 'https://dental.jkkn.ac.in/research/mou-memorandum-of-understanding/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            MOU (Memorandum of Understanding)
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-2">
            Memorandum of Understanding (MOU)
          </h2>
          <p className="mb-4 text-base font-medium text-[#032816] sm:text-lg">
            Fostering Strategic Collaborations for Excellence
          </p>
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            <span className="font-bold text-[#032816]">At JKKN Dental College &amp; Hospital,</span> we believe that collaboration is the key to academic and research excellence. Our Memorandums of Understanding (MOUs) serve as formal agreements that establish strategic partnerships with leading academic institutions, research organizations, healthcare industries, and other stakeholders. These partnerships enable us to create a dynamic environment for learning, innovation, and professional growth.
          </p>
        </div>
      </section>

      {/* Purpose & Benefits */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="mb-2 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Purpose &amp; Benefits of MOUs
          </h3>
          <h4 className="mb-6 text-base font-semibold text-[#46564d] sm:text-lg">
            Through MOUs, we aim to:
          </h4>

          <div className="mb-6 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
            <div className="flex items-start gap-4 p-5 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Check className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Enhance Educational Opportunities – Facilitate senior learner and learner exchange programs, specialized training, and workshops.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Check className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Strengthen Research Collaborations – Enable joint research projects, resource sharing, and knowledge exchange with reputed institutions.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Check className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Promote Industry-Academia Linkages – Bridge the gap between academic learning and practical industry applications.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Check className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Encourage Skill Development &amp; Innovation – Provide hands-on experience, internships, and exposure to cutting-edge dental technologies.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 transition-colors md:col-span-2 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Check className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Expand Global &amp; National Networks – Establish strong relationships with universities, research centers, and healthcare organizations worldwide. Our Commitment to Excellence By forging meaningful collaborations, <span className="font-bold text-[#032816]">JKKN Dental College is committed to:</span>
              </p>
            </div>
          </div>

          {/* Commitment Points */}
          <div className="max-w-[900px]">
            <p className="text-[15px] leading-[1.6] text-[#46564d] mb-2">
              Advancing dental education through shared expertise.&nbsp;&nbsp;&nbsp;&nbsp;Promoting ethical and impactful research.
            </p>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              Driving innovative solutions in oral healthcare. Through these strategic alliances, we continue to broaden our horizons, drive meaningful change, and make a lasting impact in the field of dentistry.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="inline-block w-full bg-[#f3f9f5] p-5 sm:w-auto sm:p-6 rounded-[14px] border border-[#d9e4dc]">
            <p className="mb-4 text-lg font-semibold leading-snug text-[#032816]">
              ◆◆ For partnership inquiries or more details on our MOUs, Please contact
            </p>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <User className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-base font-semibold text-[#032816]">Dr T Dinesh Kumar</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Phone className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <p className="text-base font-semibold text-[#032816]">Contact No. 8610365007</p>
            </div>
          </div>
        </div>
      </section>

      {/* MOU Image Cards */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            <div className="overflow-hidden transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="border-b border-[#d9e4dc] p-4 sm:p-5 md:min-h-[110px]">
                <h4 className="text-[15px] font-semibold leading-snug text-[#032816]">
                  MEMORUNDUM OF UNDERSTANDING WITH SENTHIL MULTISPECIALITY HOSPITAL
                </h4>
              </div>
              <div className="p-4">
                <img
                  src="/images/mou-1.png"
                  alt="MOU with Senthil Multispeciality Hospital"
                  className="h-auto w-full rounded-[10px]"
                />
              </div>
            </div>

            <div className="overflow-hidden transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="border-b border-[#d9e4dc] p-4 sm:p-5 md:min-h-[110px]">
                <h4 className="text-[15px] font-semibold leading-snug text-[#032816]">
                  MEMORUNDUM OF UNDERSTANDING WITH NANDHA DENTAL College &amp; Hospital
                </h4>
              </div>
              <div className="p-4">
                <img
                  src="/images/mou-2.png"
                  alt="MOU with Nandha Dental College & Hospital"
                  className="h-auto w-full rounded-[10px]"
                />
              </div>
            </div>

            <div className="overflow-hidden transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="border-b border-[#d9e4dc] p-4 sm:p-5 md:min-h-[110px]">
                <h4 className="text-[15px] font-semibold leading-snug text-[#032816]">
                  MEMORUNDUM OF UNDERSTANDING WITH AROKYA HOSPITAL SALEM
                </h4>
              </div>
              <div className="p-4">
                <img
                  src="/images/mou-3.png"
                  alt="MOU with Arokya Hospital Salem"
                  className="h-auto w-full rounded-[10px]"
                />
              </div>
            </div>
          </div>

          {/* Download Buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <a
              href="/pdf/AROKYA-HOSPITAL-SALEM-MOU.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              AROKYA HOSPITAL SALEM MOU
            </a>
            <a
              href="/pdf/DHANVANTHRI-MOU.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              DHANVANTHRI MOU
            </a>
            <a
              href="/pdf/NANDHA-COLLEGE-MOU.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              NANDHA COLLEGE MOU
            </a>
            <a
              href="/pdf/SENTHIL-MULTI-SPECIALIT-HOSPITAL-MOU.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              SENTHIL MULTI SPECIALIT HOSPITAL- MOU- 06.03.2025
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
