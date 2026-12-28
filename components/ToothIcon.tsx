/** Lucide has no tooth, so this one is drawn on the same 24 px grid and stroke. */
export default function ToothIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 5.6C10.5 4 8.6 3.5 7 4.2 4.6 5.2 4 8 4.8 10.8c.5 1.8 1 2.6 1.3 4.6.3 2 .6 5.1 2.2 5.1 1.9 0 1.5-5.5 3.7-5.5s1.8 5.5 3.7 5.5c1.6 0 1.9-3.1 2.2-5.1.3-2 .8-2.8 1.3-4.6C20 8 19.4 5.2 17 4.2c-1.6-.7-3.5-.2-5 1.4z" />
    </svg>
  );
}
