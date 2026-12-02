import { Metadata } from 'next';

export const metadata: Metadata = {
  // 2026-12-02 (GL6-401): "seat matrix" led this page's searches (mds seat matrix tamilnadu, 46 mobile
  // impr @ 3.74) but was not in the title. The 2025-26 figures stay - the university had published no
  // 2026-27 matrix (data/tnMdsSeatMatrixStatus.ts).
  title: { absolute: 'MDS Seat Matrix Tamil Nadu 2025-26 — Total 435 Seats, College-wise | JKKN' },
  description:
    'Total MDS seats in Tamil Nadu: 435 in 19 affiliated dental colleges, 2025-26. Official MDS seat matrix, college-wise, with PDF and 2026-27 counselling links.',
  keywords:
    'mds seats in tamilnadu, total mds seats in tamilnadu, how many mds seats in tamilnadu, mds seat matrix tamilnadu, tamilnadu mds seat matrix 2025, mds seat matrix, government mds seats in tamilnadu',
  alternates: {
    canonical: '/academics/details-of-academic-programs/mds/seats-in-tamil-nadu/',
  },
  openGraph: {
    title: 'MDS Seat Matrix Tamil Nadu 2025-26 — Total 435 Seats, College-wise',
    description:
      '435 sanctioned MDS seats across 19 affiliated dental colleges and 9 specialities. Official seat matrix, college by college.',
    url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/seats-in-tamil-nadu/',
    siteName: 'JKKN Dental College & Hospital',
    images: [
      {
        url: '/images/og-jkkn-dental-clinical-training.jpg',
        width: 1200,
        height: 630,
        alt: 'MDS seat matrix for Tamil Nadu 2025-26',
      },
    ],
    type: 'article',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MDS Seat Matrix Tamil Nadu 2025-26 — Total 435 Seats, College-wise',
    description:
      '435 sanctioned MDS seats across 19 affiliated dental colleges and 9 specialities. Official seat matrix.',
    images: ['/images/og-jkkn-dental-clinical-training.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
