import { Phone } from 'lucide-react';
import EnquiryButton from '@/components/lead/EnquiryButton';

export default function CTASection() {
  return (
    <section className="[content-visibility:auto] [contain-intrinsic-height:auto_402px] md:[contain-intrinsic-height:auto_278px] lg:[contain-intrinsic-height:auto_260px] px-4 sm:px-6 py-14 sm:py-[72px] lg:py-24 bg-[#e4f3ea]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-balance">
          Ready to Shape Your Dental Career?
        </h2>

        {/* Description */}
        <p className="text-[#032816] text-sm sm:text-base md:text-lg mb-7 max-w-3xl leading-[1.7] text-pretty">
          Join JKKN Dental College & Hospital — approved by the National Dental Commission (formerly Dental Council of India), NAAC accredited with an A Grade, affiliated to The Tamil Nadu Dr. M.G.R. Medical University, with 100 BDS and 18 MDS sanctioned seats and its own teaching hospital. Talk to our admission team about BDS and MDS seats.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center">
          {/* Call gate (user's choice 2026-11-04): form, then the dialer opens in the same tap. */}
          <EnquiryButton
            sourcePage="call-gate-home-cta"
            intent="call"
            fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=components-ctasection"
            fallbackLabel="Apply Now →"
            className="w-full sm:w-auto bg-[#ffde59] hover:bg-[#e6c64d] active:bg-[#e6c64d] text-[#032816] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-center min-h-[44px] flex items-center justify-center touch-manipulation text-sm sm:text-base"
          >
            Call Counsellor
          </EnquiryButton>
          <a
            href="tel:+919345855001"
            className="w-full sm:w-auto border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-center inline-flex items-center justify-center gap-2 min-h-[44px] touch-manipulation text-sm sm:text-base"
          >
            <Phone className="w-5 h-5" />
            <span>Call Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
