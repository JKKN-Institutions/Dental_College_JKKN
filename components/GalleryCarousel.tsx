'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface GalleryCarouselProps {
  title?: string;
  images: GalleryImage[];
  /** The first row on the page: its first photo loads at once, the rest when they come near. */
  first?: boolean;
}

const PER_PAGE = 3;

// Until 2026-12-29 every photo went out as the original file (up to 6,960 px wide and 2.1 MB) for a
// picture that is at most 380 px wide on screen. next/image sends the same photo in the width the
// screen needs. A photo from a host that next.config does not allow would make next/image throw, so
// it keeps the plain tag.
const RESIZABLE = /^(\/|https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\/)/;
const SIZES =
  '(max-width: 639px) calc(100vw - 136px), (max-width: 767px) calc(50vw - 100px), (max-width: 1279px) calc(33vw - 60px), 380px';

export default function GalleryCarousel({ title, images, first = false }: GalleryCarouselProps) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(images.length / PER_PAGE));
  const multiPage = totalPages > 1;
  const visible = images.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <div>
      {title && (
        <h2 className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-[-0.01em] text-[#032816] mb-5 sm:mb-6">
          {title}
        </h2>
      )}

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Left arrow */}
        <button
          onClick={() => setPage((p) => p - 1)}
          aria-label="Previous"
          disabled={page === 0}
          className="flex-shrink-0 w-11 h-11 rounded-full bg-white border border-[#d9e4dc] flex items-center justify-center text-[#0b6d41] hover:border-[#0b6d41] disabled:opacity-0 disabled:pointer-events-none transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Images */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {visible.map((img, i) => (
            <div key={`${img.src}-${i}`}>
              <div className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-[#e4f3ea]">
                {RESIZABLE.test(img.src) ? (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={SIZES}
                    priority={first && page === 0 && i === 0}
                    className="object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                )}
              </div>
              {img.caption && (
                <p className="mt-2 text-sm font-semibold text-[#032816]">{img.caption}</p>
              )}
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => setPage((p) => p + 1)}
          aria-label="Next"
          disabled={page === totalPages - 1}
          className="flex-shrink-0 w-11 h-11 rounded-full bg-white border border-[#d9e4dc] flex items-center justify-center text-[#0b6d41] hover:border-[#0b6d41] disabled:opacity-0 disabled:pointer-events-none transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dots */}
      {multiPage && (
        <div className="flex justify-center gap-2 mt-5">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                i === page ? 'bg-[#0b6d41]' : 'bg-[#c3d3c8]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
