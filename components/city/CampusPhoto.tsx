import Image from "next/image"

/**
 * The college building, shown inside the "From <city> to JKKN Dental" card of the 11 city pages
 * (UI check 2026-12-29, #16). Lazy, with its space reserved, so it neither slows the first screen
 * nor moves the text.
 */
export default function CampusPhoto() {
  return (
    <div className="relative aspect-[16/9] w-full shrink-0 bg-[#e4f3ea] sm:aspect-auto sm:min-h-[190px] sm:w-[240px] sm:self-stretch lg:w-[340px]">
      <Image
        src="/images/JKKN-Dental-College-Building.webp"
        alt="JKKN Dental College building, Komarapalayam"
        fill
        sizes="(max-width: 639px) 100vw, 463px"
        className="object-cover"
      />
    </div>
  )
}
