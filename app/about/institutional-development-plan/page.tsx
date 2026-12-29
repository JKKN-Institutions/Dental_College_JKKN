import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/about/institutional-development-plan/' },
  title: 'Institutional Development Plan | JKKN Dental College IDP',
  description: 'JKKN Dental College IDP aligned with NEP 2020, UGC guidelines & SDGs. Strategic goals for academic excellence, research & community health.',
  keywords: 'institutional development plan, IDP, NEP 2020, UGC guidelines, strategic planning',
  openGraph: {
    title: 'Institutional Development Plan | JKKN Dental College IDP',
    description: 'JKKN Dental College IDP aligned with NEP 2020, UGC guidelines & SDGs. Strategic goals for academic excellence, research & community health.',
    url: 'https://dental.jkkn.ac.in/about/institutional-development-plan/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function InstitutionalDevelopmentPlan() {
  const breadcrumbSchema = generateBreadcrumbSchema('/about/institutional-development-plan');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Institutional Development Plan | JKKN Dental College IDP',
    description: 'JKKN Dental College IDP aligned with NEP 2020, UGC guidelines & SDGs. Strategic goals for academic excellence, research & community health.',
    url: 'https://dental.jkkn.ac.in/about/institutional-development-plan/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Breadcrumb strip */}
      <nav aria-label="Breadcrumb" className="border-b border-[#d9e4dc] bg-white px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <ol className="flex items-center gap-2 text-sm">
            <li><a href="/" className="text-[#46564d] hover:text-[#0b6d41] transition-colors">Home</a></li>
            <li className="text-[#46564d] select-none">/</li>
            <li><span className="text-[#46564d]">About</span></li>
            <li className="text-[#46564d] select-none">/</li>
            <li className="font-medium text-[#032816]" aria-current="page">Institutional Development Plan</li>
          </ol>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance uppercase">
            INSTITUTIONAL DEVELOPMENT PLAN
          </h1>
          
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* H2 */}
          <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance pb-2">
            Institutional Development Plan (IDP)
          </h2>

          {/* Commitment card */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Commitment to Academic Excellence and National Educational Goals
              </h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                At <strong>JKKN Dental College & Hospital</strong>, we are deeply committed to holistic institutional growth guided by the University Grants Commission (UGC) framework for Institutional Development Plans (IDPs). Our IDP is designed to reflect the principles of NEP 2020, ensuring academic innovation, community engagement, digital transformation, and sustainable development.
              </p>
              <div>
                <p className="mb-4 text-base font-semibold text-[#032816]">
                  We affirm that our Institutional Development Plan:
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                    <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                    Adheres to the UGC Guidelines for IDPs for Higher Educational Institutions (HEIs).
                  </li>
                  <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                    <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                    Aligns with National Education Policy (NEP) 2020, Sustainable Development Goals (SDGs), and the National Credit Framework (NCrF).
                  </li>
                  <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                    <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                    Is tailored to our vision of producing competent, ethical dental professionals while contributing meaningfully to society and global healthcare.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Vision quote card */}
          <div className="rounded-[14px] border border-[#d9e4dc] bg-white px-5 py-5 sm:px-7 sm:py-6">
            <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Our Vision</h3>
            <p className="max-w-[860px] text-lg italic leading-[1.6] text-[#46564d]">
              &ldquo;To be a Leading Global Innovative Solution Provider for the Ever-Changing Needs of Society.&rdquo;
            </p>
          </div>

          {/* Institutional Documents card */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Institutional Documents</h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-6">
              <p className="text-base leading-[1.7] text-[#46564d]">
                We are proud to share our strategic development plans and UGC regulatory framework as a part of our commitment to transparency and quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/pdf/Download-UGC-IDP-Guidelines.pdf"
                  download
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
                >
                  DOWNLOAD UGC IDP GUIDELINES
                </a>
                <a
                  href="/pdf/Download-JKKN-IDP-Document.pdf"
                  download
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
                >
                  DOWNLOAD JKKN IDP DOCUMENT
                </a>
              </div>
            </div>
          </div>

          {/* Highlights card */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Highlights of JKKN IDP</h3>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                Strategic goals focused on academic excellence, research, community health, and financial sustainability.
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                Robust senior learner development and interdisciplinary learning initiatives.
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                Comprehensive community engagement through dental camps and outreach programs.
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                Integration of digital technologies in learning and administration.
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                Environmentally responsible infrastructure upgrades with green campus initiatives.
              </li>
            </ul>
          </div>

          {/* In Alignment With card */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">In Alignment With</h3>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                University Grants Commission (UGC)
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                National Dental Commission (NDC), formerly the Dental Council of India
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                Tamil Nadu Dr. M.G.R. Medical University
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                National Education Policy 2020 (NEP)
              </li>
              <li className="flex gap-3 text-base leading-[1.6] text-[#46564d]">
                <span className="mt-2 shrink-0 w-2 h-2 rounded-full bg-[#0b6d41]" />
                NAAC Accreditation Framework
              </li>
            </ul>
          </div>

          {/* Contact card */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Contact for More Information</h3>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              <p className="text-base leading-[1.7] text-[#46564d]">
                For queries related to the Institutional Development Plan, please contact:
              </p>
              <div className="space-y-2 text-[#46564d] [&>p]:text-base">
                <p><strong>Email:</strong> dental@jkkn.ac.in</p>
                <p><strong>Phone:</strong> +91 93458 55001</p>
                <p><strong>Office:</strong> Principal&apos;s Office, JKKN Dental College &amp; Hospital</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
