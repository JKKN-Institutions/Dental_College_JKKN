import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Phone, Mail, MapPin, Lightbulb, TrendingUp, Users, Network, Cpu, FileText, Award, BookOpen } from 'lucide-react';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/start-up/' },
  title: 'Startup Hub & Entrepreneurship | JKKN Dental College',
  description: 'Empowering dental entrepreneurs with incubation support, mentorship, and funding for innovative healthcare solutions and startups.',
  keywords: 'dental startups, healthcare entrepreneurship, incubation hub, digital dentistry, AI diagnostics, dental innovation, JKKN startup',
  openGraph: {
    title: 'Startup Hub & Entrepreneurship | JKKN Dental College',
    description: 'Empowering dental entrepreneurs with incubation support, mentorship, and funding for innovative healthcare solutions and startups.',
    url: 'https://dental.jkkn.ac.in/research/start-up/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function StartUp() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Startup Hub & Entrepreneurship | JKKN Dental College',
    description: 'Empowering dental entrepreneurs with incubation support, mentorship, and funding for innovative healthcare solutions and startups.',
    url: 'https://dental.jkkn.ac.in/research/start-up/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'Start-Up', url: 'https://dental.jkkn.ac.in/research/start-up/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            START-UP
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-2">
            Startups at JKKN Dental College &amp; Hospital
          </h2>
          <p className="mb-4 text-base font-medium text-[#032816] sm:text-lg">
            Empowering Future Dental Entrepreneurs &amp; Professionals
          </p>
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            At JKKN Dental College &amp; Hospital, we believe that innovation and entrepreneurship are key drivers of progress in healthcare. To bridge the gap between research, technology, and clinical practice, we have established a startup ecosystem that nurtures groundbreaking ideas, fosters innovation, and supports entrepreneurial ventures in dentistry and healthcare.
          </p>
        </div>
      </section>

      {/* Our Vision for Startups */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 sm:mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Our Vision for Startups
          </h2>
          <p className="-mt-2 mb-6 text-base text-[#46564d] sm:text-lg">
            The JKKN Startup Hub is designed to:
          </p>

          <div className="card-grid">
            <div className="p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-3 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Lightbulb className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Encourage Innovation</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Support the development of novel dental technologies, digital healthcare solutions, and advanced treatment modalities.
              </p>
            </div>

            <div className="p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-3 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <TrendingUp className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Bridge Research &amp; Market Needs</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Transform research-driven discoveries into commercially viable solutions.
              </p>
            </div>

            <div className="p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-3 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Users className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Support Learner &amp; Senior Learner Entrepreneurs</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Provide mentorship, funding assistance, and incubation opportunities for innovative ideas.
              </p>
            </div>

            <div className="p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-3 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Network className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Promote Industry Collaborations</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Partner with healthcare industries, technology firms, and investors to accelerate startup growth.
              </p>
            </div>

            <div className="p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-3 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Cpu className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Foster Interdisciplinary Research</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Integrate AI, biotechnology, nanotechnology, and material sciences into dental healthcare solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Startup Support & Resources */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 sm:mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Startup Support &amp; Resources
          </h2>

          <div className="card-grid">
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Innovation &amp; Incubation Center</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                A dedicated space for ideation, prototyping, and technology development.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Mentorship &amp; Training</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Expert guidance from leading entrepreneurs, researchers, and industry professionals.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Funding &amp; Investment Opportunities</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Support through grants, seed funding, and venture partnerships.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Collaboration &amp; Networking</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Access to national and international startup networks, healthcare professionals, and business accelerators.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <h3 className="mb-2 text-lg font-semibold leading-snug text-[#032816]">Technology &amp; Infrastructure Support</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                State-of-the-art research learning labs and advanced dental facilities for product development and testing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 sm:mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Focus Areas of Startups
          </h2>

          <div className="card-grid">
            {[
              'Digital Dentistry & AI-based Diagnostics',
              'Innovative Dental Biomaterials & 3D Printing',
              'Tele-Dentistry & Remote Patient Care Solutions',
              'Bioconvergence & Regenerative Dentistry',
              'Preventive & Community Oral Healthcare Innovations',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <span className="text-base font-semibold leading-snug text-[#032816]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 sm:mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Join the Future of Dental Innovation!
          </h2>
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] text-pretty">
            If you are a learner, researcher, or entrepreneur with a vision to revolutionize dental healthcare, the JKKN Startup Hub is your launchpad to success. We invite you to collaborate, innovate, and transform ideas into impactful solutions that shape the future of dentistry.
          </p>
        </div>
      </section>

      {/* Contact & Downloads */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 sm:mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Explore, Learn, and Build Your Future with JKKN
          </h2>

          <div className="mb-8 grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-3">
            <div className="flex items-start gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <MapPin className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <div>
                <p className="mb-0.5 text-base font-semibold text-[#032816]">Location:</p>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  JKKN Dental College &amp; Hospital, Natarajapuram, NH-544 (Salem to Coimbatore National Highway), Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Phone className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <div>
                <p className="mb-0.5 text-base font-semibold text-[#032816]">Contact:</p>
                <p className="text-[15px] leading-[1.6] text-[#46564d] break-words">Dr Nivethitha, 9080063924</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Mail className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <div>
                <p className="mb-0.5 text-base font-semibold text-[#032816]">E mail:</p>
                <p className="text-[15px] leading-[1.6] text-[#46564d] break-words">dental@jkkn.ac.in</p>
              </div>
            </div>
          </div>

          <p className="mb-5 text-base text-[#46564d] sm:text-lg">
            Join us in revolutionizing the world of dentistry through education, research, and start-up ventures!
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            <a
              href="/pdf/LIST-OF-START-UPS-.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              List Of Start Ups
            </a>
            <a
              href="/pdf/National-Innovation-and-Startup-Policy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              National Innovation And Startup Policy
            </a>
            <a
              href="/pdf/STARTUP-AWARDS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <Award className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              Startup Awards
            </a>
            <a
              href="/pdf/Tamil-Nadu-Startup-and-Innovation-Policy-2023.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              Tamil nadu startup and innovation policy-2023
            </a>
            <a
              href="/pdf/NIF-START-UP-POLICY.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <FileText className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              Nif Start Up Policy
            </a>
            <a
              href="/pdf/START-UP-EVENTS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              <BookOpen className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              Start Up Events
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
