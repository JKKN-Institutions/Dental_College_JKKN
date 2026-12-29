import Image from "next/image"

/**
 * "Campus & Facilities" on the 11 city pages: the same six facilities, each with a real campus
 * photograph instead of a line icon (UI check 2026-12-29, #16: no city page had a single photo).
 *
 * Real photographs only. The AI-made pictures still lying in public/images (BDS-Campus-Life,
 * BDS-Modern-Dental-Lab, MDS-* banners, wifi-*) are never used here - see commit 80e786e.
 * On phones the photo is a small square beside the text, so the section stays as short as before.
 */
const PHOTOS: Record<string, { src: string; alt: string }> = {
  "Modern Learning Labs": { src: "/images/lab-1.webp", alt: "Dental students working in the preclinical lab at JKKN Dental College" },
  "Digital Learning Commons": { src: "/images/library-1.webp", alt: "Students reading in the library at JKKN Dental College" },
  Hostel: { src: "/images/girls-hostel-1.jpg", alt: "Girls hostel building at JKKN Dental College" },
  Transport: { src: "/images/transport-1.webp", alt: "JKKN college buses" },
  Sports: { src: "/images/sports-1.avif", alt: "Students playing basketball on the JKKN campus" },
  "WiFi Campus": { src: "/images/Our_Institution.webp", alt: "Main gate of the JKKN campus, Komarapalayam" },
}

export default function FacilityPhotoCards({
  items,
  className = "",
}: {
  items: { title: string; desc: string }[]
  className?: string
}) {
  return (
    <ul className={`grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 ${className}`}>
      {items.map((item) => {
        const photo = PHOTOS[item.title]
        return (
          <li
            key={item.title}
            className="flex items-center gap-4 overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white p-3 text-left sm:block sm:p-0"
          >
            {photo && (
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[10px] bg-[#e4f3ea] sm:aspect-[16/9] sm:h-auto sm:w-full sm:rounded-none">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 639px) 171px, (max-width: 1023px) 50vw, 410px" className="object-cover" />
              </div>
            )}
            <div className="sm:p-5">
              <p className="text-sm font-bold text-[#032816] sm:text-base">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#46564d] sm:text-sm">{item.desc}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
