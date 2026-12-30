import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, Clock } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import KeepTogether from '@/components/KeepTogether';
import { generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { blogFromMyJkkn, listAllPosts } from '@/lib/blog/myjkkn';

export const metadata: Metadata = {
  title: 'Blog | JKKN Dental College & Hospital',
  description: 'Latest articles, news & insights from JKKN Dental College & Hospital. Dental education tips, admission guides, campus updates & career advice.',
  alternates: {
    canonical: '/blog/',
  },
  openGraph: {
    title: 'Blog | JKKN Dental College & Hospital',
    description: 'Latest articles, news & insights from JKKN Dental College & Hospital. Dental education tips, admission guides, campus updates & career advice.',
    url: 'https://dental.jkkn.ac.in/blog/',
    siteName: 'JKKN Dental College & Hospital',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | JKKN Dental College & Hospital',
    description: 'Latest articles, news & insights from JKKN Dental College & Hospital. Dental education tips, admission guides, campus updates & career advice.',
  },
};

export const dynamic = 'force-dynamic';

const blogBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://dental.jkkn.ac.in/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://dental.jkkn.ac.in/blog/" }
  ]
};

const blogWebPageSchema = generateWebPageSchema({
  title: 'Blog | JKKN Dental College & Hospital',
  description: 'Latest articles, news & insights from JKKN Dental College & Hospital. Dental education tips, admission guides, campus updates & career advice.',
  url: 'https://dental.jkkn.ac.in/blog/',
  datePublished: '2024-10-01',
  dateModified: '2026-03-18',
});

const blogSpeakableSchema = generateSpeakableWebPageSchema({
  title: 'Blog | JKKN Dental College & Hospital',
  description: 'Latest articles, news & insights from JKKN Dental College & Hospital. Dental education tips, admission guides, campus updates & career advice.',
  url: 'https://dental.jkkn.ac.in/blog/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

/** What a blog card needs; both sources give this shape. */
interface CardPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  author_name: string | null;
  category: string | null;
  cover_image_url: string | null;
  published_at: string | null;
  created_at: string;
  read_time: string | null;
}

export default async function BlogPage() {
  // BLOG_SOURCE=myjkkn: posts are written in MyJKKN (Website Blog) and read from its API.
  // Otherwise: this site's own `blogs` table, as before.
  let campusPosts: CardPost[];
  if (blogFromMyJkkn()) {
    // Same count as below. The API gives at most 50 a call, so the pages are joined.
    campusPosts = (await listAllPosts()).slice(0, 100);
  } else {
    // Fetch admin-created posts from Supabase
    const supabase = await createClient();
    const collegeId = process.env.NEXT_PUBLIC_COLLEGE_ID!;
    const { data } = await supabase
      .from('blogs')
      .select('id, title, slug, excerpt, author_name, category, cover_image_url, published_at, created_at, read_time')
      .eq('college_id', collegeId)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .limit(100);
    campusPosts = data ?? [];
  }

  const hasCampusPosts = campusPosts.length > 0;

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  return (
    <div className="min-h-screen bg-white">
      <StructuredData data={blogBreadcrumbSchema} />
      <StructuredData data={blogWebPageSchema} />
      <StructuredData data={blogSpeakableSchema} />
      <Header />

      {/* Hero. The photo is for tablets and laptops only: on a phone the articles come first. */}
      <section className="bg-white px-4 py-9 sm:px-6 sm:py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[1.2fr_0.8fr] lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="mb-3 text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#0b6d41]">
              JKKN Dental College &amp; Hospital
            </p>
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">Our Blog</h1>
            <p className="mt-4 max-w-xl text-base leading-[1.6] text-[#46564d] sm:text-lg">
              Latest articles, insights and updates on dental education, campus life, and careers.
            </p>
          </div>
          <div className="relative hidden aspect-[16/9] overflow-hidden rounded-[20px] bg-[#e4f3ea] md:block">
            <Image
              src="/images/library-2.webp"
              alt="Dental students reading in the library at JKKN Dental College"
              fill
              sizes="(max-width: 1023px) 40vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Coming Soon — shown when no posts exist ── */}
      {!hasCampusPosts && (
        <section className="flex min-h-[60vh] flex-col items-center justify-center border-t border-[#d9e4dc] bg-[#f3f9f5] px-4 text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#d4e9dd]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#0b6d41]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h1 className="mb-3 text-[28px] font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] sm:text-[34px]">Blog Coming Soon</h1>
          <p className="max-w-md text-base leading-[1.6] text-[#46564d]">
            We&apos;re working on articles and insights about dental education, campus life, and careers. Check back soon!
          </p>
        </section>
      )}

      {/* ── Campus News (Admin Posts) Section — shown only when posts exist ── */}
      {hasCampusPosts && (
        <section className="border-t border-[#d9e4dc] bg-[#f3f9f5] px-4 py-10 sm:px-6 sm:py-14 lg:py-[72px]">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 sm:mb-10">
              <h2 className="text-[clamp(23px,6.4vw,28px)] font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] sm:text-[30px] md:text-[34px] lg:text-[42px]">
                Latest Articles
              </h2>
              <p className="mt-2 text-base leading-[1.6] text-[#46564d]">
                Expert insights on dental education and careers
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {campusPosts.map((post) => {
                const cat = post.category || 'General';
                const authorInitials = (post.author_name ?? 'JE').split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();
                const authorShort = post.author_name
                  ? post.author_name.length > 10
                    ? post.author_name.slice(0, 9) + '...'
                    : post.author_name
                  : 'JKKN Team';
                const readMins = post.read_time
                  ? post.read_time.replace(/[^0-9]/g, '') || '5'
                  : '5';

                return (
                  <a
                    key={post.id}
                    href={`/blog/campus/${post.slug}`}
                    className="group flex flex-col overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white transition-colors hover:border-[#0b6d41]"
                  >
                    {/* Only a real cover image takes room; a post without one starts with its title. */}
                    {post.cover_image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.cover_image_url}
                        alt={post.title}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover"
                      />
                    )}

                    {/* Card body */}
                    <div className="flex flex-1 flex-col p-5 lg:p-6">
                      {/* Category badge */}
                      <span className="mb-3 self-start rounded-full bg-[#e4f3ea] px-3 py-1 text-[13px] font-semibold text-[#0b6d41]">
                        {cat}
                      </span>
                      <h3 className="mb-2 text-[18px] font-semibold leading-[1.35] text-[#032816] transition-colors group-hover:text-[#0b6d41] lg:text-[19px]">
                        <KeepTogether text={post.title} />
                      </h3>
                      {post.excerpt && (
                        <p className="mb-5 text-[15px] leading-[1.6] text-[#46564d] line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}

                      {/* Footer */}
                      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#e3ece6] pt-4 text-[13px] text-[#5f6b66]">
                        {/* Author */}
                        <div className="flex flex-shrink-0 items-center gap-1.5">
                          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#d4e9dd]">
                            <span className="text-xs font-bold text-[#0b6d41]">{authorInitials}</span>
                          </div>
                          <span>{authorShort}</span>
                        </div>

                        {/* Date */}
                        <div className="flex flex-shrink-0 items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#0b6d41]" aria-hidden="true" />
                          <span>{formatDate(post.published_at ?? post.created_at)}</span>
                        </div>

                        {/* Read time */}
                        <div className="flex flex-shrink-0 items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#0b6d41]" aria-hidden="true" />
                          <span>{readMins} min</span>
                        </div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
