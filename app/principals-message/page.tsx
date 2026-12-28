import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/principals-message/' },
  title: "Principal's Message | JKKN Dental College",
  description: 'Read the inspiring message from Dr. Dhanasekar Balakrishnan, Principal of JKKN Dental College, on our vision for dental education excellence.',
  keywords: "Principal's Message, Dr. Dhanasekar Balakrishnan, JKKN Dental College, dental education vision, academic leadership, dental college principal",
  openGraph: {
    title: "Principal's Message | JKKN Dental College",
    description: 'Read the inspiring message from Dr. Dhanasekar Balakrishnan, Principal of JKKN Dental College, on our vision for dental education excellence.',
    url: 'https://dental.jkkn.ac.in/principals-message/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema('/principals-message/');
const speakableSchema = generateSpeakableWebPageSchema({
  title: "Principal's Message | JKKN Dental College",
  description: 'Read the inspiring message from Dr. Dhanasekar Balakrishnan, Principal of JKKN Dental College, on our vision for dental education excellence.',
  url: 'https://dental.jkkn.ac.in/principals-message/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

export default function PrincipalsMessage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
    <main className="overflow-x-hidden w-full">
      <Header />

      {/* Page title */}
      <div className="bg-white px-4 sm:px-6 pt-8 pb-8 md:pt-12 lg:pb-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            PRINCIPAL&apos;S MESSAGE
          </h2>
        </div>
      </div>


      {/* Principal Profile Card */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[20px] overflow-hidden border border-[#d9e4dc]">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 p-5 sm:p-8">

              {/* Photo */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-[200px] rounded-[14px] overflow-hidden border border-[#d9e4dc]">
                    <img
                      src="/images/dental-principal-message.webp"
                      alt="Dr. Dhanasekar Balakrishnan"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col items-start gap-3">
                <h1 className="text-2xl lg:text-[28px] font-semibold tracking-[-0.01em] text-[#032816]">
                  Dr. Dhanasekar Balakrishnan
                </h1>
                <p className="text-sm md:text-base text-[#46564d] leading-relaxed">
                  BDS, MDS, FDS RCS (England), MDTFEd (Edinburgh), MFDS RCPS (Glasgow), MFDS RCS (Edinburgh)
                </p>
                <span className="inline-block bg-[#e4f3ea] text-[#0b6d41] text-sm font-semibold px-3.5 py-1.5 rounded-full">
                  Principal- JKKN Dental College &amp; Hospital
                </span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Message Content */}
      <section className="bg-white px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto">

          <div className="space-y-5 text-[#46564d] text-base leading-[1.7] max-w-[860px] lg:max-w-none lg:columns-2 lg:gap-x-14 lg:[&>*]:break-inside-avoid">
            <p className="font-semibold text-[#032816]">
              Greetings to all learners, learning partners, Senior Learners, and stakeholders,
            </p>

            <p>
              It is a profound responsibility and a true privilege to serve as the Principal of JKKN Dental College &amp; Hospital, an institution devoted to shaping the future of dental education, healthcare, and research. Guided by a vision to empower individuals through education and a mission to nurture skilled, compassionate, and innovative dental professionals, JKKN stands as a beacon of excellence and inspiration in the field
            </p>

            <p>
              At JKKN Dental College &amp; Hospital, we believe in providing a holistic education that balances academic rigor with real-world application. By integrating cutting-edge technology, advanced clinical training, and a learning framework rooted in design thinking, we prepare our learners to address the evolving needs of the dental profession with creativity, empathy, and a solutions-oriented mindset.
            </p>

            <p>
              Our institution fosters an environment that encourages research, innovation, and entrepreneurship. We empower our learners and senior learners to think beyond traditional boundaries, contribute meaningfully to dentistry, and lead transformative changes in oral healthcare.
            </p>

            <p>
              Community service is central to our mission. Through our well-equipped hospital, we provide accessible, high-quality dental care to those in need. We are committed to improving oral health in our region, ensuring that our services reflect the values of compassion, excellence, and inclusivity.
            </p>

            <p>
              As an institution, we are dedicated to creating leaders who inspire and excel. With our facilities, a team of expert senior learners, and a culture of continuous learning, we strive to build a future where education drives progress, healthcare is a right for all, and innovation becomes a way of life.
            </p>

            <p>
              I extend my heartfelt gratitude to our learners, senior learners, learning partners, and stakeholders for their trust and unwavering support on our journey. Together, let us continue to transform education and healthcare, upholding the legacy of JKKN as a hub of excellence and a catalyst for societal impact.
            </p>

            <div className="mt-8 pt-6 border-t border-[#d9e4dc]">
              <p className="font-semibold">Warm regards,</p>
              <p className="font-bold text-[#032816] mt-2">Dhanasekar Balakrishnan</p>
              <p className="text-sm">
                BDS, MDS, FDS RCS (England), MDTFEd (Edinburgh), MFDS RCPS (Glasgow), MFDS RCS (Edinburgh)
              </p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
    </>
  );
}
