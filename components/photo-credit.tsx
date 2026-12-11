import type { Credit } from "@/lib/photo-credits";

// "Photo: Jane Doe, CC BY-SA 4.0, via Wikimedia Commons", each part linked
// the way the licence asks: to the source page and to the licence.
export function PhotoCredit({ credit }: { credit: Credit }) {
  const link = "underline decoration-line underline-offset-2 transition-colors hocus:text-paper";
  return (
    <span>
      Photo:{" "}
      <a href={credit.source} target="_blank" rel="noopener noreferrer" className={link}>
        {credit.author}
      </a>
      ,{" "}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className={link}>
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
      , via Wikimedia Commons
    </span>
  );
}
