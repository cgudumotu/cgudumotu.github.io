interface Props {
  /** mono kicker above the title, e.g. "research" */
  code: string;
  title: string;
  lead?: string;
}

/**
 * Page/section heading. When the kicker and the title say the SAME
 * thing ("software" over "Software"), saying it twice is noise — the
 * burgundy mono voice wins and grows to heading size (owner request,
 * 30 Nov). When they differ ("research" over "The 95% Problem"), both
 * earn their place.
 */
/* ONE class string for the burgundy heading, used by both branches —
   RESEARCH is provably identical to ENGINEERING because they literally
   share these classes (single source of truth, applied to styling). */
const BIG_KICKER =
  'font-mono text-2xl font-semibold uppercase tracking-[0.1em] text-accent sm:text-3xl';

export default function SectionHeading({ code, title, lead }: Props) {
  const duplicated = code.trim().toLowerCase() === title.trim().toLowerCase();

  return (
    <div className="mb-10 max-w-2xl">
      {duplicated ? (
        <h2 className={BIG_KICKER}>{code}</h2>
      ) : (
        <>
          <p className={`mb-1.5 ${BIG_KICKER}`}>{code}</p>
          <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{title}</h2>
        </>
      )}
      {lead && <p className="mt-3 text-[15px] leading-relaxed text-fg-faint">{lead}</p>}
    </div>
  );
}
