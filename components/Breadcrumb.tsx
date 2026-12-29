'use client';

import Link from 'next/link';
import { cleanCrumbs } from '@/lib/breadcrumbs';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** 'onLight' renders the trail visibly on a pale hero. Omit it and the markup is unchanged. */
  variant?: 'default' | 'onLight';
}

export default function Breadcrumb({ items, variant = 'default' }: BreadcrumbProps) {
  const onLight = variant === 'onLight';
  // Generate JSON-LD structured data for Google
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // cleanCrumbs: no 404 hub links, final trailing-slash URLs (measured 2026-09-18)
    "itemListElement": cleanCrumbs(items).map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": item.url,
    })),
  };

  return (
    <>
      {/* Visual breadcrumb navigation for users */}
      <nav
        aria-label="Breadcrumb"
        className={
          onLight
            ? 'text-[13px] sm:text-sm text-[#46564d] mb-5'
            : 'hidden text-xs sm:text-sm text-gray-600 mb-4 px-4 sm:px-6 lg:px-8 pt-5 pb-2'
        }
      >
        <ol className="flex flex-wrap items-center gap-1 sm:gap-2">
          {items.map((item, i) => (
            <li key={i} className="flex items-center">
              {i > 0 && (
                <span
                  className={onLight ? 'mx-1 sm:mx-2 text-[#5f6b66]' : 'mx-1 sm:mx-2 text-gray-400'}
                  aria-hidden="true"
                >
                  &gt;
                </span>
              )}
              {i === 0 ? (
                <Link
                  href={item.url}
                  className={
                    onLight
                      ? '-my-3 inline-block py-3 text-[#0b6d41] hover:underline transition-colors'
                      : 'text-primary-600 hover:text-primary-800 hover:underline transition-colors'
                  }
                >
                  {item.name}
                </Link>
              ) : i === items.length - 1 ? (
                <span
                  className={onLight ? 'text-[#032816] font-medium' : 'text-gray-900 font-medium'}
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <span className={onLight ? 'text-[#46564d]' : 'text-gray-600'}>
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* JSON-LD structured data for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
