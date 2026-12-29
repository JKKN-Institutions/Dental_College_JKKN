import type { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Accessibility, Ambulance, BedDouble, Bus, DoorOpen, FlaskConical, HeartPulse, Landmark, Library, MonitorPlay, Presentation, Theater, Trophy, UtensilsCrossed, Wifi } from 'lucide-react';
import collegeFacts from '@/data/collegeFacts';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/' },
  title: 'Facilities at JKKN Dental College | Campus & Hospital',
  description: 'World-class facilities at JKKN Dental College — 200+ dental chairs, digital labs, hostel, library, sports complex, Wi-Fi campus. Komarapalayam, Tamil Nadu.',
  openGraph: {
    title: 'Facilities at JKKN Dental College | Campus & Hospital',
    description: 'World-class facilities at JKKN Dental College — 200+ dental chairs, digital labs, hostel, library, sports complex, Wi-Fi campus. Komarapalayam, Tamil Nadu.',
    url: 'https://dental.jkkn.ac.in/facilities/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

// Schema #4f: BreadcrumbList – /facilities Page
const facilitiesBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://dental.jkkn.ac.in/" },
    { "@type": "ListItem", "position": 2, "name": "Facilities", "item": "https://dental.jkkn.ac.in/facilities/" }
  ]
};

export default function FacilitiesPage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Facilities | JKKN Dental College & Hospital',
    description: 'Explore world-class facilities at JKKN Dental College & Hospital — 200+ dental chairs, fully equipped labs, hostel, library, sports complex and more.',
    url: 'https://dental.jkkn.ac.in/facilities/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <>
      <StructuredData data={facilitiesBreadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />
      <main className="min-h-screen bg-[#f3f9f5]">
        {/* Until 2026-10-21 this page rendered nothing but schema - a blank screen from the main menu
            (marketing audit L7). Hospital figures: data/collegeFacts.ts (college office, 2026-09-18). */}
        <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto">
            <p className="mb-3 text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#0b6d41]">Campus &amp; Hospital</p>
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">Facilities at JKKN Dental College &amp; Hospital</h1>
            <p className="hero-description text-[#46564d] mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
              Learners train in the college&apos;s own dental hospital &mdash; {collegeFacts.dentalChairs}+ dental chairs,
              {' '}{collegeFacts.hospitalBeds}+ beds and about {collegeFacts.dailyPatients} patients a day across
              {' '}{collegeFacts.totalDepartments}{' '}departments &mdash; on the JKKN campus at Komarapalayam on NH-544.
            </p>
          </div>
        </section>

        <article className="px-4 py-12 sm:px-6 sm:py-16 lg:py-[72px]">
          <div className="mx-auto max-w-7xl space-y-10 sm:space-y-14">
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="mb-4 sm:mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">{g.title}</h2>
              <ul className="card-grid m-0 list-none p-0">
                {g.items.map((i) => (
                  <li key={i.href}>
                    <Link
                      href={i.href}
                      className="flex h-full items-start gap-4 rounded-[14px] border border-[#d9e4dc] bg-white p-4 transition-colors hover:border-[#0b6d41] sm:p-5"
                    >
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                        <i.icon className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[17px] font-semibold leading-snug text-[#0b6d41]">{i.label}</span>
                        <span className="mt-1 block text-[15px] leading-[1.55] text-[#46564d]">{i.desc}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        </article>
        {/* No page form here (user's call 2026-11-13): a facility list, not an admission page. The
            header "Enquire Now" button still opens the form. */}
      </main>
      <Footer />
    </>
  );
}

const groups = [
  {
    title: 'Clinical training and learning',
    items: [
      { icon: FlaskConical, href: '/facilities/labs/', label: 'Dental Labs', desc: 'Pre-clinical and clinical laboratories.' },
      { icon: MonitorPlay, href: '/facilities/digital-class-room/', label: 'Digital Classrooms', desc: 'Smart classrooms for lectures and case discussion.' },
      { icon: Library, href: '/facilities/library/', label: 'Library', desc: 'Dental textbooks, journals and e-resources.' },
      { icon: Presentation, href: '/facilities/seminar-hall/', label: 'Seminar Hall', desc: 'Seminars, CDE programmes and presentations.' },
      { icon: Theater, href: '/facilities/auditorium/', label: 'Auditorium', desc: 'Lectures, conferences and cultural events.' },
    ],
  },
  {
    title: 'Living on campus',
    items: [
      { icon: BedDouble, href: '/facilities/hostel/', label: 'Hostels', desc: 'Separate boys and girls hostels with mess.' },
      { icon: UtensilsCrossed, href: '/facilities/food-court/', label: 'Food Court', desc: 'Meals and snacks on campus.' },
      { icon: Bus, href: '/facilities/transport/', label: 'Transport', desc: 'College buses for day scholars.' },
      { icon: Wifi, href: '/facilities/wi-fi-campus/', label: 'Wi-Fi Campus', desc: 'Internet across the campus.' },
      { icon: Landmark, href: '/facilities/bank-and-post-office/', label: 'Bank & Post Office', desc: 'ATM, banking and post office on campus.' },
      { icon: Trophy, href: '/facilities/sports-club/', label: 'Sports', desc: 'Grounds, indoor stadium and gym.' },
    ],
  },
  {
    title: 'Health, safety and access',
    items: [
      { icon: HeartPulse, href: '/facilities/health-facilities/', label: 'Health Facilities', desc: 'Medical care for learners and staff.' },
      { icon: Ambulance, href: '/facilities/ambulance-services/', label: 'Ambulance', desc: 'Emergency transport.' },
      { icon: Accessibility, href: '/facilities/accessibility-and-inclusion-at-jkkndch/', label: 'Accessibility & Inclusion', desc: 'Access for learners, patients and visitors with disabilities.' },
      { icon: DoorOpen, href: '/facilities/barrier-free-environment/', label: 'Barrier-Free Campus', desc: 'The barrier-free environment policy.' },
    ],
  },
];