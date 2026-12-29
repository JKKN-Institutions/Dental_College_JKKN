'use client';

/* ===== MOBILE STICKY CTA BAR ===== */
export function MobileStickyBarCTA({
  phone,
  whatsappUrl,
}: {
  phone: string;
  whatsappUrl: string;
}) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/[0.92] backdrop-blur-2xl py-3 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-[200] border-t border-black/[0.06] block md:hidden">
      <div className="flex gap-2.5">
        <a
          href={`tel:+91${phone}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-[13px] rounded-lg font-bold text-sm text-white no-underline"
          style={{ background: 'linear-gradient(135deg, #0b6d41, #0b6d41)' }}
        >
          Call Now
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-[13px] rounded-lg font-bold text-sm text-white bg-[#25d366] no-underline"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
