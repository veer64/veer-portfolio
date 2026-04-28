interface TagBarProps {
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
}

export default function TagBar({ left, center, right }: TagBarProps) {
  return (
    <div className="w-full border-y-[1.5px] border-solid border-ink py-2 px-4">
      <div className="flex flex-wrap justify-between items-center gap-4 sm:flex-nowrap">
        <div className="font-mono text-[0.58rem] uppercase tracking-widest text-ink">
          {left}
        </div>
        <div className="font-mono text-[0.58rem] uppercase tracking-widest text-red text-center">
          {center}
        </div>
        <div className="font-mono text-[0.58rem] uppercase tracking-widest text-ink text-right">
          {right}
        </div>
      </div>
    </div>
  );
}
