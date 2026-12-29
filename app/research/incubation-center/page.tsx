import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/incubation-center/' },
  title: 'Nattraja Incubation Forum (NIF) | JKKN Dental College',
  description: 'A bioconvergence incubation center fostering healthcare innovation, startups and research at JKKN.',
  keywords: 'Nattraja Incubation Forum, NIF, bioconvergence incubation, healthcare innovation, startup incubation, dental technology, JKKN research',
  openGraph: {
    title: 'Nattraja Incubation Forum (NIF) | JKKN Dental College',
    description: 'A bioconvergence incubation center fostering healthcare innovation, startups and research at JKKN.',
    url: 'https://dental.jkkn.ac.in/research/incubation-center/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const nifOutcomes = [
  'Incubate at least 100 startups in bio convergence: We provide a supportive environment that empowers startups to reach their full potential.',
  'Create at least 10,000 jobs in bio convergence: Through the success of our incubated startups, we actively contribute to economic growth and job creation.',
  'Generate at least $1 billion in revenue from bio convergence: We support startups in achieving commercial success, thereby contributing significantly to the global bio convergence industry.',
  'File at least 500 patents in bio convergence: NIF encourages and assists startups in protecting their intellectual property, resulting in a significant number of patents in the field.',
  'Publish at least 1000 papers in bioconvergence: We foster research and development, actively contributing to the academic discourse in bioconvergence, and leading to a substantial number of published papers.',
];

export default function IncubationCenter() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: "Nattraja Incubation Forum (NIF) | JKKN Dental College",
    description: "A bioconvergence incubation center fostering healthcare innovation, startups and research at JKKN.",
    url: 'https://dental.jkkn.ac.in/research/incubation-center/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'Incubation Center', url: 'https://dental.jkkn.ac.in/research/incubation-center/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance uppercase mb-4">
            INCUBATION CENTER
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-2">
            Nattraja Incubation Forum
          </h2>
          <p className="mb-4 text-base font-medium text-[#032816] sm:text-lg">
            India&apos;s Bioconvergence Focused Incubation Center
          </p>
          
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            Nattraja Incubation Forum (NIF), also known as NLB Nattraja Launchpad for Bioconvergence, is an incubation center at JKKN dedicated to the field of bioconvergence. Affectionately referred to as the NLB Nattraja Launchpad, NIF, within the esteemed JKKN Group Institution, is an incubation center committed to healthcare innovation. Thriving on transformation and innovation, NIF is a dynamic space where minds unite to push boundaries in healthcare and technology. More than a physical space, NIF is a crucible of ideas, a sanctuary for pioneers, and a haven for those who dream beyond boundaries. As the dawn of bioconvergence unfolds, Nattraja Incubation Forum stands as India&apos;s commitment to shaping the future of healthcare through innovation.
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* About NIF */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">About Nattraja Incubation Forum (NIF)</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="max-w-[1000px] text-base leading-[1.7] text-[#46564d]">
                Nurturing Innovation at the Crossroads of Bioconvergence Welcome to Nattraja Incubation Forum (NIF), the vanguard of innovation in the field of bioconvergence. At NIF, we believe in the power of ideas, the potential of startups, and the transformative impact of bridging biology, technology, and healthcare. Our mission is clear: to drive innovation, create jobs, foster academic discourse, and contribute significantly to the global bio convergence industry.
              </p>
            </div>
          </div>

          {/* Our Vision */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Our Vision</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="max-w-[1000px] text-base leading-[1.7] text-[#46564d]">
                Nurturing Tomorrow&apos;s Leaders in Bioconvergence NIF, also known as NLB Nattraja Launchpad for Bioconvergence, is an incubation center dedicated to the exciting and emerging realm of bioconvergence. Our vision is ambitious, yet firmly rooted in our commitment to shaping the future of healthcare and technology.
              </p>
            </div>
          </div>

          {/* Our Goals */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Our Goals</h2>
            </div>
            <div className="px-5 pt-5 sm:px-7 sm:pt-6">
              <p className="text-base leading-[1.7] text-[#46564d] mb-5">
                Nurturing Innovation, Transforming Industries Welcome to the forefront of ingenuity and progress, where innovation is nurtured to transform industries.  we are dedicated to fostering a culture of creativity and forward-thinking that propels us beyond the boundaries of conventional practices. Our commitment to nurturing innovation is the driving force behind our transformative impact on diverse industries.
              </p>
              <p className="mb-4 text-[15px] font-bold uppercase tracking-[0.04em] text-[#0b6d41]">
                NIF aims to achieve the following outcomes:
              </p>
            </div>
            <ul className="space-y-3 px-5 pb-5 sm:px-7 sm:pb-7">
              {nifOutcomes.map((item, i) => (
                <li key={i} className="flex items-start gap-4 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[13px] font-bold bg-[#0b6d41] text-white">
                    {i + 1}
                  </div>
                  <p className="max-w-[1000px] text-base leading-[1.7] text-[#46564d]">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Commitment */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Our Commitment</h2>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="max-w-[1000px] text-base leading-[1.7] text-[#46564d]">
                At NIF, we are more than just a physical space; we are a community of innovators, pioneers, and dreamers who dare to push the boundaries of what&apos;s possible in healthcare and technology. Our incubation center serves as a crucible of ideas, a sanctuary for startups, and a catalyst for groundbreaking advancements.
              </p>
            </div>
          </div>

          {/* CTA / Contact */}
          <div className="p-6 md:p-8 bg-white rounded-[14px] border border-[#d9e4dc]">
            <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
              Call Us Now+919688232957
            </h3>
            <p className="mb-5 max-w-[860px] text-base text-[#46564d]">
              For more details visit our Website Welcome to Nattraja Incubation Forum
            </p>
            <a
              href="/pdf/NIF-Nattraja-Launchpad-for-Bioconvergence-INCUBATION-CENTER.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#ffde59] px-6 py-2.5 text-center text-base font-bold text-[#032816] transition-colors hover:bg-[#e6c64d]"
            >
              Nattraja Launchpad for Bioconvergence
            </a>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
