import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import { Users, Utensils, Leaf } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/food-court/' },
  title: 'Campus Food Court - Diverse Cuisine at JKKN Dental College',
  description: 'JKKN food court offers diverse, healthy, affordable meals with sustainable practices, quality ingredients, and a vibrant social hub for students and faculty.',
  keywords: 'JKKN food court, campus cafeteria, student dining, healthy food options, affordable meals, sustainable dining, college canteen, nutritious food',
  openGraph: {
    title: 'Campus Food Court - Diverse Cuisine at JKKN Dental College',
    description: 'JKKN food court offers diverse, healthy, affordable meals with sustainable practices, quality ingredients, and a vibrant social hub for students and faculty.',
    url: 'https://dental.jkkn.ac.in/facilities/food-court/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function FoodCourt() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/food-court');
  const webPageSchema = generateWebPageSchema({
    title: 'Campus Food Court - Diverse Cuisine at JKKN Dental College',
    description: 'JKKN food court offers diverse, healthy, affordable meals with sustainable practices, quality ingredients, and a vibrant social hub for students and faculty.',
    url: 'https://dental.jkkn.ac.in/facilities/food-court/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Campus Food Court - Diverse Cuisine at JKKN Dental College',
    description: 'JKKN food court offers diverse, healthy, affordable meals with sustainable practices, quality ingredients, and a vibrant social hub for students and faculty.',
    url: 'https://dental.jkkn.ac.in/facilities/food-court/',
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
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            Food Court
          </h1>
        </div>
      </section>

      {/* Images + Intro */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1 mb-8 sm:mb-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/foodcourt-1.webp"
                alt="JKKN Dental College food court exterior view at Komarapalayam campus"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/foodcourt-2.webp"
                alt="Students and faculty dining at JKKN campus food court seating area"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/foodcourt-3.webp"
                alt="Diverse food options available at JKKN Dental College campus dining hall"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
          <p className="hero-description max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
              <strong>At JKKN Institutions, we recognize that success transcends the learning studio, extending into overall well-being and campus life. In the heart of our campus is our state-of-the-art food court, a culinary haven designed not only to tantalize your taste buds but also to fuel your academic pursuits.</strong>
            </p>
        </div>
      </section>

      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl card-grid">
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Users className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">A Hub for Social Interaction:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>Our food court serves as a bustling social nexus where learners, senior learners, and guests can gather, connect, and rejuvenate. With comfortable seating and an inviting ambiance, it&apos;s more than a place for meals; it&apos;s a venue for camaraderie and relaxation.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Utensils className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Cuisine That Celebrates Diversity:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>Indulge in an array of dishes catering to various dietary preferences. From fresh and nourishing salads to warm and hearty meals, we offer something for every palate. Quality, taste, and health are at the core of our culinary philosophy.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Leaf className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Commitment to Sustainability:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>We embrace an eco-conscious approach, utilizing sustainable packaging and collaborating with local suppliers. Our dedication to green practices ensures that every meal is a step towards a healthier planet.</strong>
              </p>
            </div>
        </div>
      </section>

      {/* Why Choose Our Food Court */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Why Choose Our Food Court?
          </h2>
          <div className="card-grid mb-8">
            {[
              'Diverse Menu: Explore flavors and cuisines that cater to every appetite.',
              'Quality Ingredients: Savor meals crafted from fresh and ethically sourced ingredients.',
              'Healthy Options: Enjoy balanced choices that align with your wellness goals.',
              'Affordable Prices: Delight in gourmet quality without breaking the bank.',
              'Hygiene and Safety: Trust in our stringent standards that prioritize your well-being.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-[#f3f9f5] p-4 sm:p-5 rounded-[14px] border border-[#d9e4dc]">
                <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]" />
                <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{item}</strong></p>
              </div>
            ))}
          </div>
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
              <strong>At the heart of JKKN&apos;s vibrant community, our food court stands as a testament to our belief in holistic education. Experience culinary excellence, community, and comfort. Your table is ready!</strong>
            </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
