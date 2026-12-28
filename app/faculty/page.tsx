import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import { facultyDepartments, facultyGroups } from '@/data/facultyDirectory';

const PAGE_URL = 'https://dental.jkkn.ac.in/faculty/';
const TITLE = 'Faculty by Department | JKKN Dental College & Hospital';
const DESCRIPTION =
  'Department-wise faculty list of JKKN Dental College & Hospital, Komarapalayam: MDS and BDS departments with designation and qualification.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/faculty/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'JKKN Dental College & Hospital',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const webPageSchema = generateSpeakableWebPageSchema({
  title: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  speakableCssSelectors: ['h1', '.hero-description'],
});

export default function FacultyHubPage() {
  return (
    <main className="bg-[#f3f9f5]">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
          { name: 'Faculty', url: PAGE_URL },
        ]}
      />
      <StructuredData data={webPageSchema} />
      <Header />

      <section className="bg-white border-b border-[#d9e4dc] px-4 sm:px-6 pt-6 pb-10 md:pt-8 lg:pb-14">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-3 text-xs text-[#46564d] sm:text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-[#0b6d41] hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">&gt;</li>
              <li>
                <span aria-current="page">Faculty</span>
              </li>
            </ol>
          </nav>
          <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance lg:text-[46px]">Our Faculty by Department</h1>
          <p className="hero-description mt-3 max-w-[680px] text-base leading-[1.65] text-[#46564d] lg:text-lg">
            Choose a department to view its official faculty list.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 xl:px-0 py-12 lg:py-16 lg:space-y-20">
        {facultyGroups.map((group) => {
          const departments = facultyDepartments.filter((d) => d.group === group.id);
          return (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-28">
              <h2 id={`${group.id}-heading`} className="text-2xl font-semibold tracking-[-0.01em] text-[#032816] sm:text-[28px]">
                {group.label}
              </h2>
              <p className="mt-1 text-sm text-[#46564d] sm:text-base">{group.description}</p>

              <ul className="mt-6 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {departments.map((dept) => (
                  <li key={dept.slug}>
                    <Link
                      href={`/faculty/${dept.slug}/`}
                      className="group flex h-full flex-col rounded-[14px] border border-[#d9e4dc] bg-white p-5 transition-colors hover:border-[#0b6d41]"
                    >
                      <span className="inline-flex w-fit rounded-[8px] bg-[#e4f3ea] px-2.5 py-1 text-xs font-bold tracking-wider text-[#0b6d41]">
                        {dept.code}
                      </span>
                      <span className="mt-3 text-lg font-semibold leading-snug text-[#032816]">{dept.name}</span>
                      <span className="mt-1 text-sm text-[#46564d]">
                        Faculty list &middot; {dept.members.length}{' '}
                        {dept.members.length === 1 ? 'member' : 'members'}
                      </span>
                      <span className="mt-4 inline-flex min-h-[44px] items-center gap-1 pt-2 text-sm font-semibold text-[#0b6d41] group-hover:underline">
                        View faculty <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
