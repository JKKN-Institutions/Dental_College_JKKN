import Image from "next/image"
import { Radiation, Syringe, type LucideIcon } from "lucide-react"

/**
 * "Photo Gallery" on the five MDS speciality pages. The section used to be a grid of words with no
 * photograph in it (UI check 2026-12-29, #3).
 *
 * A place gets a photo only when we have a real one of it. The rest (Radiology, Surgery, CBCT
 * Center ...) stay as icon or word tiles, last in the grid, until the college sends a photograph:
 * then it is one line in PHOTOS. Never fill a gap with a stock or AI picture - see commit 80e786e.
 */
const PHOTOS: Record<string, { src: string; alt: string }> = {
  Campus: { src: "/images/JKKN-Dental-College-Building.webp", alt: "JKKN Dental College building, Komarapalayam" },
  Clinic: { src: "/images/JKKN-Dental-Clinical-Training.webp", alt: "Clinical training in the JKKN dental hospital, Komarapalayam" },
  "Clinical Setup": { src: "/images/JKKN-Dental-Clinical-Training.webp", alt: "Clinical training in the JKKN dental hospital, Komarapalayam" },
  "Patient Care": { src: "/images/MDS-Periodontics-dept.webp", alt: "Faculty teaching students at the dental chair, JKKN dental hospital" },
  "Learning Commons": { src: "/images/library-1.webp", alt: "Students reading in the library at JKKN Dental College" },
  Conference: { src: "/images/Seminar-hall-3.avif", alt: "Seminar hall at JKKN Dental College during a talk" },
  "Seminar Hall": { src: "/images/Seminar-hall-3.avif", alt: "Seminar hall at JKKN Dental College during a talk" },
  Hostel: { src: "/images/girls-hostel-1.jpg", alt: "Girls hostel building at JKKN Dental College" },
  Sports: { src: "/images/sports-1.avif", alt: "Students playing basketball on the JKKN campus" },
  "Learning Lab": { src: "/images/lab-2.webp", alt: "Dental students working with dental materials in the JKKN preclinical lab" },
  Cafeteria: { src: "/images/foodcourt-1.webp", alt: "JKKN campus food court" },
}

const ICONS: Record<string, LucideIcon> = { Radiology: Radiation, Surgery: Syringe }

export default function CampusPhotoGrid({ places }: { places: string[] }) {
  const plain = places.filter((p) => !PHOTOS[p]).length
  // One or two places without a photo close the grid as icon tiles. More than that would look empty,
  // so they become a row of small tiles below the photos (CSS order only; the HTML order stays).
  const small = plain > 2

  return (
    <div className={`grid grid-cols-2 gap-3 md:gap-4 ${small ? "md:grid-cols-[repeat(20,minmax(0,1fr))]" : "md:grid-cols-4"}`}>
      {places.map((place) => {
        const photo = PHOTOS[place]
        const label = (
          <h3
            className={
              photo || !small
                ? "absolute bottom-2 left-2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#032816] xs:px-3 xs:text-xs lg:bottom-3 lg:left-3 lg:text-sm"
                : "text-sm font-semibold text-[#032816]"
            }
          >
            {place}
          </h3>
        )
        if (photo) {
          return (
            <div key={place} className={`relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea] ${small ? "order-first md:col-span-5" : ""}`}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 67vw, 414px" className="object-cover" />
              {label}
            </div>
          )
        }
        if (small) {
          return (
            <div
              key={place}
              className="flex min-h-[56px] items-center rounded-[14px] bg-[#e4f3ea] px-4 py-3 last:max-md:col-span-2 md:col-span-4 md:justify-center md:text-center"
            >
              {label}
            </div>
          )
        }
        const Icon = ICONS[place]
        return (
          <div key={place} className="relative order-last flex aspect-[4/3] items-center justify-center rounded-[14px] bg-[#0b6d41]">
            {Icon && <Icon className="mb-6 h-12 w-12 text-white sm:h-16 sm:w-16" strokeWidth={1.5} aria-hidden="true" />}
            {label}
          </div>
        )
      })}
    </div>
  )
}
