'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export default function OurInstitutions() {
  const breadcrumbSchema = generateBreadcrumbSchema('/about/our-institutions');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Our Institutions | JKKN Group of Institutions',
    description: 'Explore JKKN Group of Institutions at Komarapalayam, Namakkal. State-of-the-art campus with advanced labs, hospitals, hostels and placement support for holistic education.',
    url: 'https://dental.jkkn.ac.in/about/our-institutions/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Breadcrumb strip */}
      <nav aria-label="Breadcrumb" className="border-b border-[#d9e4dc] bg-white px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <a href="/" className="text-[#46564d] hover:text-[#0b6d41] transition-colors">Home</a>
            </li>
            <li className="text-[#46564d] select-none">/</li>
            <li>
              <span className="text-[#46564d]">About</span>
            </li>
            <li className="text-[#46564d] select-none">/</li>
            <li className="font-medium text-[#032816]" aria-current="page">Our Institutions</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section — image with gradient overlay + H1 */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:gap-8">
          <div className="relative order-last aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#e4f3ea] sm:aspect-[21/9] sm:rounded-[20px]">
            <Image
              src="/images/Our_Institution.webp"
              alt="Our Institution Campus"
              fill
              sizes="(max-width: 1327px) 100vw, 1280px"
              className="object-cover"
              priority
            />
          </div>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            Our Institutions
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto space-y-6">

          {/* Paragraph 1 — lead card with left accent border */}
          <div>
            <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
              At JKKN Institutions, our core teaching objective is to empower learners with technical knowledge and essential skills to meet the growing challenges of today&apos;s competitive world. We implement cutting-edge teaching <span className="font-semibold">practice, laying a robust foundation for holistic education.</span>
            </p>
          </div>

          {/* Paragraphs 2–5 — grouped card */}
          <div className="space-y-5 rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-8">

            {/* Paragraph 2 */}
            <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              Our state-of-the-art campus features meticulously designed academic blocks, advanced learning lab facilities, operation centres, knowledge-rich learning commons, and comprehensive sports infrastructure. We also provide separate accommodations for boys and girls, as well as general and dental hospitals for healthcare services and practices. Our proactive Placement Cell ensures <span className="font-semibold">successful placement opportunities for all our learners.</span>
            </p>

            <hr className="border-[#d9e4dc]" />

            {/* Paragraph 3 */}
            <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              With contemporary facilities designed for the continuous enhancement of both learners and senior learners, we maintain tie-ups with leading manufacturing and commercial enterprises. These connections facilitate valuable industrial and corporate exposure, aligning our educational experiences with real-world applications.
            </p>

            <hr className="border-[#d9e4dc]" />

            {/* Paragraph 4 */}
            <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              Situated in Komarapalayam, 18 km from Erode bus stand in Tamil Nadu, India, we are easily accessible via Erode railway station and Salem/Coimbatore airports.
            </p>

            <hr className="border-[#d9e4dc]" />

            {/* Paragraph 5 */}
            <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              JKKN Institutions are home to some of the region&apos;s leading institutes of higher learning. We foster a culture that emphasises commitment, transparency, and teamwork. Our continuing success is marked by our reputation as a knowledge centre, generating and nurturing exceptional levels of opportunity and initiative.
            </p>

          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
