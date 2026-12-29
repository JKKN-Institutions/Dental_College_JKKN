import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Phone, MapPin, Mail } from 'lucide-react';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/institutions-innovation-council-iic/' },
  title: 'Institution\'s Innovation Council (IIC) | JKKN Dental College',
  description: 'MIC-AICTE supported innovation council fostering entrepreneurship, IPR, and startup culture in dental education at JKKN Dental College.',
  keywords: 'Innovation Council, IIC, dental entrepreneurship, startup culture, IPR, AICTE innovation, Ministry of Education, dental innovation',
  openGraph: {
    title: 'Institution\'s Innovation Council (IIC) | JKKN Dental College',
    description: 'MIC-AICTE supported innovation council fostering entrepreneurship, IPR, and startup culture in dental education at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/research/institutions-innovation-council-iic/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const visionItems = [
  {
    label: 'Foster Innovation Culture –',
    text: 'To cultivate a dynamic environment that encourages creativity, research, and innovation in dental education and healthcare.',
  },
  {
    label: 'Promote Entrepreneurship –',
    text: 'To nurture entrepreneurial thinking among learners and senior learners, enabling them to develop innovative healthcare solutions and dental start-ups.',
  },
  {
    label: 'Encourage Research & Development –',
    text: 'To support research-driven problem-solving in dentistry and allied health sciences, addressing real-world challenges.',
  },
  {
    label: 'Enhance Industry Collaboration –',
    text: 'To establish strong partnerships with industries, research organizations, and incubation centers to facilitate technology transfer and commercialization of ideas.',
  },
  {
    label: 'Support Intellectual Property & Start-ups –',
    text: 'To guide learners and senior learners in patenting innovations, protecting intellectual property, and transforming ideas into viable business ventures.',
  },
  {
    label: 'Strengthen Pre-incubation & Incubation Activities –',
    text: 'To provide necessary mentorship, infrastructure, and funding support for budding innovators and start-ups.',
  },
  {
    label: 'Contribute to Societal Impact –',
    text: 'To develop innovative dental solutions that improve oral healthcare access, affordability, and quality for the community.',
  },
];

const pdfLinks = [
  {
    href: '/pdf/IIC-APPRECIATION-LETTER.pdf',
    label: 'IIC APPRECIATION LETTER',
  },
  {
    href: '/pdf/INNOVATION-AND-ENTREPREUNERSHIP-AWARDS-IIC.pdf',
    label: 'INNOVATION AND ENTREPREUNERSHIP AWARDS',
  },
];

export default function InstitutionsInnovationCouncilIIC() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: "Institution's Innovation Council (IIC) | JKKN Dental College",
    description: 'MIC-AICTE supported innovation council fostering entrepreneurship, IPR, and startup culture in dental education at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/research/institutions-innovation-council-iic/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'IIC', url: 'https://dental.jkkn.ac.in/research/institutions-innovation-council-iic/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-[#46564d]">
            <span>Home</span>
            <span>›</span>
            <span className="text-[#032816]">INSTITUTION&apos;S INNOVATION COUNCIL ( IIC )</span>
          </div>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5 uppercase">
            INSTITUTION&apos;S INNOVATION COUNCIL ( IIC )
          </h1>
          
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* Certificate Image */}
          <div className="flex">
            <div className="w-full max-w-3xl p-3 sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
              <img
                src="/images/INSTITUTIONS-INNOVATION-COUNCIL.png"
                alt="IIC Certificate of Establishment"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* About IIC */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">About IIC</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              <p className="text-base leading-[1.7] text-[#46564d]">
                In the academic year 2021-22, JKKN Dental College &amp; Hospital established the Institution&apos;s Innovation Council (IIC) under the guidance of the Ministry of Education&apos;s Innovation Cell (MIC) in collaboration with AICTE. The IIC at JKKN aims to systematically foster a culture of innovation and entrepreneurship within the institution by engaging senior learners, learners, and team members in various activities such as ideation, problem-solving, Proof of Concept development, Design
              </p>
              <p className="text-base leading-[1.7] text-[#46564d]">
                Thinking, Intellectual Property Rights (IPR), and project management at the Pre- incubation/Incubation stage. By integrating these initiatives, the IIC model at JKKN Dental
              </p>
              <p className="text-base leading-[1.7] text-[#46564d]">
                College &amp; Hospital strives to create a robust innovation ecosystem, addressing challenges in dental education and research while promoting start-up culture among learners and senior learners.
              </p>
            </div>
          </div>

          {/* Vision of IIC */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">VISION OF IIC</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 p-4 sm:gap-4 sm:p-6 md:grid-cols-2">
              {visionItems.map((item, i) => (
                <div
                  key={i}
                  className="p-4 transition-colors bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
                >
                  <p className="text-base leading-[1.7] text-[#46564d]">
                    <span className="font-bold text-[#0b6d41]">{item.label}</span>{' '}
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Trained Human Resources */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">TRAINED HUMAN RESOURCES ON IIC</h2>
            </div>
            <div className="p-3 sm:p-6">
              <img
                src="/images/TRAINED-HUMAN-RESOURCES-ON-IIC.png"
                alt="Trained Human Resources on IIC"
                className="w-full h-auto rounded-[14px]"
              />
            </div>
          </div>

          {/* Learning Modules */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">LEARNING MODULES</h2>
            </div>
            <div className="flex p-3 sm:p-6">
              <div className="w-full max-w-4xl">
                <img
                  src="/images/LEARNING-MODULES.webp"
                  alt="Learning Modules - Innovation Council Activities"
                  className="w-full h-auto rounded-[14px]"
                />
              </div>
            </div>
          </div>

          {/* Join the Future CTA */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Join the Future of Dental Innovation with IIC - JKKN Dental College &amp; Hospital!
              </h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              <p className="text-base leading-[1.7] text-[#46564d]">
                Are you a learner, researcher, or aspiring entrepreneur passionate about transforming dental healthcare? The Institution&apos;s Innovation Council (IIC) at JKKN Dental College &amp; Hospital is your gateway to innovation and success. We invite you to collaborate, ideate, and innovate, turning visionary ideas into impactful solutions that redefine the future of dentistry and oral healthcare.
              </p>
              <p className="text-base leading-[1.7] text-[#46564d]">
                Be a part of our thriving innovation and startup ecosystem—where research meets entrepreneurship, and ideas turn into reality!
              </p>

              {/* Contact Box */}
              <div className="p-5 space-y-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <h3 className="mb-3 text-lg font-semibold leading-snug text-[#032816]">
                  Explore, Learn, and Build Your Future with JKKN
                </h3>
                <div className="flex items-start gap-3 text-[#46564d] [&>p]:min-w-0 [&>p]:break-words [&>p]:text-base">
                  <MapPin className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p>
                    <span className="font-semibold">Location:</span> JKKN Dental College &amp; Hospital, Natarajapuram, NH-544 (Salem to Coimbatore National Highway), Komarapalayam (TK), Namakkal (DT), Tamil Nadu – 638183.
                  </p>
                </div>
                <div className="flex items-start gap-3 text-[#46564d] [&>p]:min-w-0 [&>p]:break-words [&>p]:text-base">
                  <Phone className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p><span className="font-semibold">Contact:</span> Dr.Radhika, 7708611112</p>
                </div>
                <div className="flex items-start gap-3 text-[#46564d] [&>p]:min-w-0 [&>p]:break-words [&>p]:text-base">
                  <Mail className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                  <p><span className="font-semibold">E mail:</span> dental@jkkn.ac.in</p>
                </div>
              </div>

              <p className="text-base leading-[1.7] text-[#46564d]">
                Join us in revolutionizing the world of dentistry through education, research, and innovation ventures!
              </p>
            </div>
          </div>

          {/* PDF Buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {pdfLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-[14px] border border-[#d9e4dc] bg-white p-4 text-[#032816] transition-colors hover:border-[#0b6d41] hover:text-[#0b6d41]"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <svg className="h-6 w-6 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="text-base font-semibold leading-snug">{link.label}</span>
              </a>
            ))}
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
