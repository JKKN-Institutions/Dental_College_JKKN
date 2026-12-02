import { Metadata } from 'next';
import { faqPageSchema } from '@/lib/faq';
import { dentalOrganizationSchema, dentalOrgRef, DENTAL_COURSE_URLS } from '@/lib/schema/organization';
import { faqs } from './faqs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// 2026-12-02 (GL6-401): plural 'Dental Colleges ... Compared' - the page now carries the official compare table.
export const metadata: Metadata = {
  title: { absolute: 'Dental Colleges near Trichy — BDS & MDS Compared (2026) | JKKN Dental' },
  description: 'Dental colleges near Trichy, compared from official university seat lists. JKKN Dental at Komarapalayam: ~145 km via NH-44, 100 BDS + 18 MDS seats, NAAC A.',
  keywords: 'dental college in trichy, dental college near trichy, bds colleges in trichy, trichy dental college, mds college trichy, jkkn dental trichy',
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
  alternates: {
    canonical: 'https://dental.jkkn.ac.in/trichy/',
  },
  openGraph: {
    title: 'Dental Colleges near Trichy — BDS & MDS Compared (2026) | JKKN Dental',
    description: 'Dental colleges near Trichy, compared from official university seat lists. JKKN Dental at Komarapalayam: ~145 km via NH-44, 100 BDS + 18 MDS seats, NAAC A.',
    url: 'https://dental.jkkn.ac.in/trichy/',
    siteName: 'JKKN Dental College & Hospital',
    images: [
      {
        url: 'https://dental.jkkn.ac.in/images/og-jkkn-dental-clinical-training.jpg',
        width: 1200,
        height: 630,
        alt: 'JKKN Dental College & Hospital — Dental College near Trichy, Tamil Nadu'
      }
    ],
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dental Colleges near Trichy — BDS & MDS Compared (2026) | JKKN Dental',
    description: 'Dental colleges near Trichy, compared from official university seat lists. JKKN Dental at Komarapalayam: ~145 km via NH-44, 100 BDS + 18 MDS seats, NAAC A.',
    images: ['https://dental.jkkn.ac.in/images/og-jkkn-dental-clinical-training.jpg'],
    site: '@jaborejkkn',
  },
};

const faqSchema = faqPageSchema(faqs);


const courseSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${DENTAL_COURSE_URLS.bds}#course`,
    "url": DENTAL_COURSE_URLS.bds,
    "name": "BDS (Bachelor of Dental Surgery)",
    "description": "4-year undergraduate dental programme with 1-year internship. NDC approved, 100 seats. NEET qualified admission.",
    "provider": dentalOrgRef,
    "educationalLevel": "Undergraduate",
    "timeRequired": "P5Y",
    "occupationalCategory": "Dentist"
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${DENTAL_COURSE_URLS.mds}#course`,
    "url": DENTAL_COURSE_URLS.mds,
    "name": "MDS (Master of Dental Surgery)",
    "description": "3-year postgraduate dental programme in the five sanctioned specialisations: Conservative Dentistry & Endodontics, Orthodontics & Dentofacial Orthopaedics, Prosthodontics & Crown and Bridge, Oral Medicine & Radiology, and Periodontics.",
    "provider": dentalOrgRef,
    "educationalLevel": "Postgraduate",
    "timeRequired": "P3Y",
    "occupationalCategory": "Dental Specialist"
  }
];


const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://dental.jkkn.ac.in/" },
    { "@type": "ListItem", "position": 2, "name": "Dental College near Trichy", "item": "https://dental.jkkn.ac.in/trichy/" },
  ],
};

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Dental Colleges near Trichy — BDS & MDS Compared (2026) | JKKN Dental",
  "url": "https://dental.jkkn.ac.in/trichy/",
  "dateModified": "2026-12-02",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".snippet-answer", ".voice-answer"],
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Reach JKKN Dental College from Trichy",
  "description": "Step-by-step travel directions from Trichy to JKKN Dental College & Hospital at Komarapalayam, Namakkal via NH-44 and NH-544.",
  "totalTime": "PT3H30M",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Start from Trichy", "text": "Head north-west from Trichy Central Bus Stand or Tiruchchirappalli Junction on NH-44 towards Namakkal." },
    { "@type": "HowToStep", "position": 2, "name": "Travel on NH-44 to Namakkal", "text": "Follow NH-44 for approximately 90 km to reach Namakkal." },
    { "@type": "HowToStep", "position": 3, "name": "Continue towards Komarapalayam", "text": "From Namakkal, continue for approximately 55 km via the Namakkal–Tiruchengode road to reach Komarapalayam on NH-544." },
    { "@type": "HowToStep", "position": 4, "name": "Arrive at JKKN Dental College", "text": "JKKN Dental College & Hospital is located at Natarajapuram on NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183. Total distance: approximately 145 km, travel time: 3 to 3.5 hours." }
  ]
};

export default function TrichyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dentalOrganizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <Header />
      {children}
      <Footer />
    </>
  );
}
