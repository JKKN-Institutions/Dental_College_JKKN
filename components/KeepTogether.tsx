/**
 * A title whose hyphenated words ("2025-26", "Category-Wise") stay on one line. The characters are the
 * ones given; only the line break moves.
 */
export default function KeepTogether({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\S+-\S+)/).map((part, i) =>
        i % 2 && part.length <= 16 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
