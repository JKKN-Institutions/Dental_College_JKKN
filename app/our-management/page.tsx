'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Our Management | JKKN Dental College",
  "url": "https://dental.jkkn.ac.in/our-management/",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".hero-description", "article p"],
  },
};

export default function OurManagement() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Our Management', url: 'https://dental.jkkn.ac.in/our-management/' },
      ]} />
      <Header />

      {/* Page title */}
      <div className="bg-white px-4 sm:px-6 pt-8 pb-8 md:pt-12 lg:pb-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance lg:text-[46px]">
            Our Management
          </h1>
        </div>
      </div>


      {/* Management Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

            {/* Chairperson Card */}
            <div className="bg-white rounded-[20px] overflow-hidden border border-[#d9e4dc]">
              <div className="p-5 sm:p-8 flex flex-col items-start">

                {/* Portrait */}
                <div className="relative mb-6">
                  <div className="w-[200px] h-[200px] md:w-[240px] md:h-[240px] rounded-[14px] overflow-hidden border border-[#d9e4dc]">
                    <Image
                      src="/images/Our_Management-1.webp"
                      alt="Smt.N.Sendamaraai"
                      width={260}
                      height={260}
                      className="w-full h-full object-contain bg-[#f3f9f5]"
                      priority
                    />
                  </div>
                </div>

                {/* Name */}
                <h2 className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-[-0.01em] text-[#032816] mb-2">
                  SMT.N.<wbr />SENDAMARAAI
                </h2>

                {/* Position Badge */}
                <span className="inline-block bg-[#e4f3ea] text-[#0b6d41] text-sm font-semibold px-3.5 py-1.5 rounded-full mb-6">
                  Chairperson - JKKN Institutions
                </span>

                {/* Divider */}
                <div className="w-full h-px bg-[#d9e4dc] mb-6" />

                {/* Description */}
                <div className="space-y-4">
                  <p className="text-sm md:text-base text-[#46564d] leading-[1.7]">
                    As the Chairperson of JKKN Institutions, I am honoured to shoulder this immense responsibility, and I take great pride in our exceptional progress. We have earned the status of one of the most prestigious colleges in the region. &quot;Leadership and Excellence&quot; is not merely our motto but the foundation of our values, a testament to our state-of-the-art infrastructure and the exceptional quality of our community.
                  </p>
                  <p className="text-sm md:text-base text-[#46564d] leading-[1.7]">
                    Our institution provides the necessary infrastructure along with a team of qualified and highly motivated senior learners all under one roof for the benefit of our learners. Beyond offering world-class education, we instil a progressive attitude, fostering innovation for the betterment of society. The synergy of academic excellence and industrial relevance distinguishes JKKN Institutions, setting us apart. I warmly welcome you to our lush, green campus!
                  </p>
                </div>
              </div>
            </div>

            {/* Director Card */}
            <div className="bg-white rounded-[20px] overflow-hidden border border-[#d9e4dc]">
              <div className="p-5 sm:p-8 flex flex-col items-start">

                {/* Portrait */}
                <div className="relative mb-6">
                  <div className="w-[200px] h-[200px] md:w-[240px] md:h-[240px] rounded-[14px] overflow-hidden border border-[#d9e4dc]">
                    <Image
                      src="/images/Our_Management-2.webp"
                      alt="Mr.S.Ommsharravana"
                      width={260}
                      height={260}
                      className="w-full h-full object-contain bg-[#f3f9f5]"
                      priority
                    />
                  </div>
                </div>

                {/* Name */}
                <h2 className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-[-0.01em] text-[#032816] mb-2">
                  MR.S.<wbr />OMMSHARRAVANA
                </h2>

                {/* Position Badge */}
                <span className="inline-block bg-[#e4f3ea] text-[#0b6d41] text-sm font-semibold px-3.5 py-1.5 rounded-full mb-6">
                  Director - JKKN Institutions
                </span>

                {/* Divider */}
                <div className="w-full h-px bg-[#d9e4dc] mb-6" />

                {/* Description */}
                <div className="space-y-4">
                  <p className="text-sm md:text-base text-[#46564d] leading-[1.7]">
                    I extend my heartfelt congratulations to the college for its fervent and focused dedication to shaping skilled, caring dental surgeons and specialists of distinction. At JKKN, we are committed to innovative education methodologies that enable quality learning, foster independent thinking, and facilitate the development of well-rounded personalities. Our mission empowers learners to contribute their best to society and the nation.
                  </p>
                  <p className="text-sm md:text-base text-[#46564d] leading-[1.7]">
                    Together, we strive to make JKKN a temple of learning, guiding and inspiring learners in their unique paths. Our aim is to cultivate top-notch professionals who excel in their fields, with their flags of success flying high in this vibrant world of competition.
                  </p>
                </div>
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
