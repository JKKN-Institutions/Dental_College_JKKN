import { Metadata } from 'next';

export const metadata: Metadata = {
  // 2026-12-02 (GL6-401): the one-word spelling leads the searches (mds college in tamilnadu 36 mobile impr
  // @ 6.97, mds colleges in tamilnadu 29 @ 6.48); same change as the BDS list title on 2026-11-30.
  title: { absolute: 'MDS Colleges in Tamilnadu — All 19 Affiliated Colleges, Seats & NIRF Ranks 2025-26 | JKKN' },
  description:
    'Every MDS college in Tamil Nadu (Tamilnadu) affiliated to the TN Dr M.G.R. Medical University — 19 colleges, 435 seats, location, government or self-financing, speciality-wise intake for 2025-26, plus the 9 Tamil Nadu institutions in the NIRF 2025 dental top 40.',
  keywords:
    'mds colleges in tamilnadu, mds college in tamilnadu, mds dental colleges in tamilnadu, list of mds colleges in tamil nadu, dental colleges in tamilnadu for mds, government mds colleges in tamilnadu',
  alternates: {
    canonical: '/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/',
  },
  openGraph: {
    title: 'MDS Colleges in Tamilnadu — All 19 Affiliated Colleges, Seats & NIRF Ranks 2025-26',
    description:
      '19 affiliated MDS colleges, 435 seats, location and speciality-wise intake, from the university’s own matrix.',
    url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/',
    siteName: 'JKKN Dental College & Hospital',
    images: [
      {
        url: '/images/og-jkkn-dental-clinical-training.jpg',
        width: 1200,
        height: 630,
        alt: 'MDS colleges in Tamil Nadu 2025-26',
      },
    ],
    type: 'article',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MDS Colleges in Tamilnadu — All 19 Affiliated Colleges, Seats & NIRF Ranks 2025-26',
    description: '19 affiliated MDS colleges, 435 seats, location and speciality-wise intake.',
    images: ['/images/og-jkkn-dental-clinical-training.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
