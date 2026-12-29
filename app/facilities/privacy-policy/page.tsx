import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User, FileText, Share2, ShieldCheck, Clock, CheckCircle, RefreshCw, Phone } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/privacy-policy/' },
  title: 'Privacy Policy - JKKN Dental Data Protection & Security',
  description: 'JKKN Dental College privacy policy outlines personal data collection, usage, protection, and your rights regarding information security and confidentiality.',
  keywords: 'privacy policy JKKN, data protection dental college, personal information security, JKKN privacy statement, data confidentiality, user privacy rights',
  openGraph: {
    title: 'Privacy Policy - JKKN Dental Data Protection & Security',
    description: 'JKKN Dental College privacy policy outlines personal data collection, usage, protection, and your rights regarding information security and confidentiality.',
    url: 'https://dental.jkkn.ac.in/facilities/privacy-policy/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function PrivacyPolicy() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/privacy-policy');
  const webPageSchema = generateWebPageSchema({
    title: 'Privacy Policy - JKKN Dental Data Protection & Security',
    description: 'JKKN Dental College privacy policy outlines personal data collection, usage, protection, and your rights regarding information security and confidentiality.',
    url: 'https://dental.jkkn.ac.in/facilities/privacy-policy/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Privacy Policy - JKKN Dental Data Protection & Security',
    description: 'JKKN Dental College privacy policy outlines personal data collection, usage, protection, and your rights regarding information security and confidentiality.',
    url: 'https://dental.jkkn.ac.in/facilities/privacy-policy/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            PRIVACY POLICY
          </h1>
          
        </div>
      </section>

      {/* Intro Paragraph */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            At JKKN Dental College &amp; Hospital, we respect the privacy of our website visitors and are committed to protecting the personal information you share with us. This Privacy Policy outlines our practices with respect to the collection, use, and disclosure of personal information on our website.
          </p>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">

          {/* Personal Information We Collect */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <User className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Personal Information We Collect</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">We may collect the following personal information from you when you visit our website:</p>
            <ul className="flex flex-col gap-2">
              {[
                'Name, email address, postal address, and phone number',
                'Academic qualifications and work experience',
                'Any other information you voluntarily provide to us through our website, such as when you fill out a contact form or send us an email',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#0b6d41] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Use of Personal Information */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <FileText className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Use of Personal Information</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">We may use your personal information for the following purposes:</p>
            <ul className="flex flex-col gap-2">
              {[
                'To respond to your inquiries and provide you with information about our programs, services, and events',
                'To process and evaluate your application for admission to our college or for employment',
                'To communicate with you about news, events, and other updates related to JKK Nattraja Dental College & Hospital',
                "To improve the content and functionality of our website and to better understand our website visitors' interests and preferences",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#0b6d41] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Disclosure of Personal Information */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Share2 className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Disclosure of Personal Information</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">We do not disclose your personal information to third parties without your consent, except in the following circumstances:</p>
            <ul className="flex flex-col gap-2">
              {[
                'When required by law or legal process',
                'To protect the rights or property of JKK Nattraja Dental College & Hospital or our website users',
                'To contractors or service providers who assist us in the operation of our website or in the provision of our programs, services, or events',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#0b6d41] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Security of Personal Information */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <ShieldCheck className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Security of Personal Information</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no security measures are perfect or impenetrable, and we cannot guarantee the security of your personal information.
            </p>
          </div>

          {/* Retention of Personal Information */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Clock className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Retention of Personal Information</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, unless a longer retention period is required by law or regulation.
            </p>
          </div>

          {/* Your Rights */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <CheckCircle className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Your Rights</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              You have the right to access and correct your personal information, and to request that we delete your personal information. To exercise these rights, please contact us using the contact information below.
            </p>
          </div>

          {/* Updates to Privacy Policy */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <RefreshCw className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Updates to Privacy Policy</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              We may update this Privacy Policy from time to time. Any changes to this Privacy Policy will be posted on our website with the updated effective date.
            </p>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Phone className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Contact Us</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              If you have any questions or concerns about this Privacy Policy, please contact us at JKKN Dental College &amp; Hospital
            </p>
            <div className="text-sm leading-relaxed text-[#46564d] flex flex-col gap-1 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p>Call: +91 93458 55001</p>
              <p>Email: info@jkkn.ac.in</p>
              <p>Address: JKKN Dental College &amp; Hospital , Natarajapuram, NH-544 (Salem To Coimbatore National Highway), Komarapalayam (TK), Namakkal (DT). Tamil Nadu. 638183.</p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
