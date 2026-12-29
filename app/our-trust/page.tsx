'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Our Trust | JKKN Dental College",
  "url": "https://dental.jkkn.ac.in/our-trust/",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".hero-description", "article p"],
  },
};

export default function OurTrust() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Our Trust', url: 'https://dental.jkkn.ac.in/our-trust/' },
      ]} />
      <Header />

      {/* Hero Section */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <div className="relative h-[180px] w-[180px] flex-shrink-0 overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] sm:h-[220px] sm:w-[220px] lg:h-[260px] lg:w-[260px]">
            <Image
              src="/images/Our_Trust.webp"
              alt="Shri. J.K.K. Nattraja"
              width={300}
              height={300}
              className="h-full w-full object-contain"
              priority
            />
          </div>

          <div>
            {/* Title */}
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
              SHRI. J.K.K. NATTRAJA
            </h1>

            {/* Subtitle */}
            <h2 className="mt-3 text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41]">
              Founder J.K.K. Rangammal Charitable Trust
            </h2>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">

          <article className="space-y-5 sm:space-y-6">
            <p className="max-w-[860px] text-base leading-[1.75] text-[#46564d] sm:text-lg sm:leading-[1.7]">
              In the 1960s, female children in Komarapalayam had to walk 2.5 km to the nearby town of Bhavani for schooling. Some parents hesitated to send their daughters, while others ceased their children&apos;s education altogether, resulting in them staying at home or working in handlooms and dyeing industries. Recognizing the need for women&apos;s education, Shri J.K.K. Nattraja, a visionary philanthropist of the area, initiated a girls&apos; school in the town in 1965, four years before the inception of the trust.
            </p>

            <p className="max-w-[860px] text-base leading-[1.75] text-[#46564d] sm:text-lg sm:leading-[1.7]">
              The Trust, J.K.K. Rangammal Charitable Trust (Reg No: 33), was established in 1969 with the mission of providing literacy and empowering women, aiming to upgrade the socio-economic status of the community. Following in her father&apos;s footsteps, Smt. N. Sendamaraai, Managing Trustee, expanded the service to offer multi-disciplinary education to both genders. Now, under the umbrella of the Trust, there are ten institutions, including Dental, Pharmacy, Nursing, Education, Engineering, Arts, and Science colleges, as well as a Government-Aided Girls&apos; School and Matriculation schools.
            </p>

            <p className="max-w-[860px] text-base leading-[1.75] text-[#46564d] sm:text-lg sm:leading-[1.7]">
              The Trust actively engages in various social service activities, including health-oriented services like free dental camps, treatments, surgeries, blood donation drives, and motivational and entrepreneurship awareness camps. It also extends its charitable efforts to provide medical support to the impoverished, assist the destitute, offer natural calamity support, grant educational scholarships to underprivileged students, and foster cultural enrichment. Since its inception, the Trust&apos;s service to society has covered both education and community welfare.
            </p>
          </article>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
