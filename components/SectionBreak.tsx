interface SectionBreakProps {
  /** Label shown between the rules, e.g. "READER'S CUT" */
  label: string;
}

export default function SectionBreak({ label }: SectionBreakProps) {
  return (
    <div className="w-full px-6 sm:px-10 lg:px-16 py-10 lg:py-14">
      <div
        className="border-t-[3px] border-b-[3px] border-ink py-6 flex items-center justify-center gap-4"
        aria-hidden="true"
      >
        <span className="text-red text-xl leading-none">§</span>
        <span className="font-mono text-[0.85rem] uppercase tracking-[0.3em] text-ink font-bold whitespace-nowrap">
          {label}
        </span>
        <span className="text-red text-xl leading-none">§</span>
      </div>
    </div>
  );
}