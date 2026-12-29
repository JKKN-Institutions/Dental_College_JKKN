import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Check, Building2, Car, Megaphone, Stethoscope, Wrench, Pin, Phone } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/accessibility-and-inclusion-at-jkkndch/' },
  title: 'Accessibility & Inclusion at JKKNDCH - Barrier-Free',
  description: 'JKKN Dental College ensures accessibility for all with wheelchair access, Braille signage, priority services, and inclusive facilities for patients and visitors.',
  keywords: 'accessibility JKKN dental college, inclusive dental hospital, barrier-free environment, RPWD Act 2016, UGC accessibility guidelines, disability accommodations, wheelchair access dental college',
  openGraph: {
    title: 'Accessibility & Inclusion at JKKNDCH - Barrier-Free',
    description: 'JKKN Dental College ensures accessibility for all with wheelchair access, Braille signage, priority services, and inclusive facilities for patients and visitors.',
    url: 'https://dental.jkkn.ac.in/facilities/accessibility-and-inclusion-at-jkkndch/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function AccessibilityInclusion() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/accessibility-and-inclusion-at-jkkndch');
  const webPageSchema = generateWebPageSchema({
    title: 'Accessibility & Inclusion at JKKNDCH - Barrier-Free',
    description: 'JKKN Dental College ensures accessibility for all with wheelchair access, Braille signage, priority services, and inclusive facilities for patients and visitors.',
    url: 'https://dental.jkkn.ac.in/facilities/accessibility-and-inclusion-at-jkkndch/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Accessibility & Inclusion at JKKNDCH - Barrier-Free',
    description: 'JKKN Dental College ensures accessibility for all with wheelchair access, Braille signage, priority services, and inclusive facilities for patients and visitors.',
    url: 'https://dental.jkkn.ac.in/facilities/accessibility-and-inclusion-at-jkkndch/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            ACCESSIBILITY &amp; INCLUSION AT JKKNDCH
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41]">
            Accessibility &amp; Inclusion at JKKN Dental College &amp; Hospital
          </h2>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Commitment to a Barrier-Free and Inclusive Environment
          </h3>
          <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="hero-description text-[#46564d] text-base leading-[1.65] mb-6">
              At JKKN Dental College &amp; Hospital, we recognize our responsibility to create a welcoming, inclusive, and accessible environment for all individuals—including patients, visitors, and the public. Although there are currently no learners with disabilities enrolled, we actively implement accessibility measures across our healthcare and administrative services in accordance with:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>Rights of Persons with Disabilities (RPWD) Act, 2016</strong></p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>UGC Accessibility Guidelines for Higher Education Institutions (2022)</strong></p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d]"><strong>National Education Policy (NEP) 2020</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility Measures */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Check className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
              Accessibility Measures in Place (For Patients and Visitors)
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2">

            {/* Physical Infrastructure */}
            <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Building2 className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h4 className="text-lg font-semibold leading-snug text-[#032816]">Physical Infrastructure</h4>
              </div>
              <div className="space-y-3">
                {[
                  'Barrier-free wheelchair access to hospital entrances, OPD, and treatment areas.',
                  'Accessible ramps, wide corridors, and non-slip flooring in patient areas.',
                  'Separate accessible washrooms in public areas.',
                  'Clear Braille and high-contrast signage for navigation.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                    <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{item}</strong></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobility and Transportation */}
            <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Car className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h4 className="text-lg font-semibold leading-snug text-[#032816]">Mobility and Transportation</h4>
              </div>
              <div className="space-y-3">
                {[
                  'Dedicated accessible parking slots near hospital entrances.',
                  'Availability of wheelchairs and assistive mobility devices on request.',
                  'Battery-operated cart for internal transport (on-call basis).',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                    <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{item}</strong></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Communication & Support */}
            <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Megaphone className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h4 className="text-lg font-semibold leading-snug text-[#032816]">Communication &amp; Support</h4>
              </div>
              <div className="space-y-3">
                {[
                  'Priority registration and queue system for patients with disabilities.',
                  'Screen-reading software installed in the reception.',
                  'Printed materials available in large font or digital formats upon request.',
                  'Team members trained in basic inclusive communication practices.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                    <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{item}</strong></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical and Therapeutic Services */}
            <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Stethoscope className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h4 className="text-lg font-semibold leading-snug text-[#032816]">Clinical and Therapeutic Services</h4>
              </div>
              <div className="space-y-3">
                {[
                  'Dental chairs and equipment designed to accommodate diverse mobility needs.',
                  'Assistance team members available to support patients with special needs.',
                  'Mental health counselling and psycho-social support services available.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                    <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{item}</strong></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ongoing Improvements */}
            <div className="p-6 md:col-span-2 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Wrench className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h4 className="text-lg font-semibold leading-snug text-[#032816]">Ongoing Improvements</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  'Periodic accessibility audits of physical and digital infrastructure.',
                  'Inclusion of accessibility standards in hospital upgrades and expansions.',
                  'Team member sensitization on inclusion and disability awareness.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                    <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{item}</strong></p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Note */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Pin className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h4 className="text-xl font-semibold leading-snug text-[#032816]">Note</h4>
            </div>
            <p className="text-[#46564d] text-base leading-relaxed">
              JKKN Dental College remains committed to supporting any future learners with disabilities by providing the necessary academic, infrastructural, and technological accommodations as outlined in our official Accessibility &amp; Inclusion Policy.
            </p>
          </div>
        </div>
      </section>

      {/* Contact for Accessibility Support */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Phone className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
              Contact for Accessibility Support
            </h3>
          </div>
          <p className="text-[#032816] text-base mb-6">
            For queries or requests related to accessibility or disability accommodations, please contact:
          </p>
          <div className="p-6 mb-8 space-y-3 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
            <div className="flex items-start gap-3">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#032816]"><strong className="text-[#032816]">Email:</strong> dental@jkkn.ac.in</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#032816]"><strong className="text-[#032816]">Phone:</strong> +91 93458 55001</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
              <p className="text-[15px] leading-[1.6] text-[#032816]"><strong className="text-[#032816]">Office:</strong> Principal&apos;s Office / Patient Support Desk</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/pdf/Guidelines-Accessibility-Guidelines-and-Standards-for-Higher-Education-Institutions-and-Universities.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] py-3 px-6 rounded-[10px] transition-colors text-base text-center font-bold"
            >
              Accessibility Guidelines and Standards for Higher Education Institutions and Universities
            </a>
            <a
              href="/pdf/DIVYANJAN.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] py-3 px-6 rounded-[10px] transition-colors text-base text-center font-bold"
            >
              DIVYANJAN
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
