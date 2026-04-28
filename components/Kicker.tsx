interface KickerProps {
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right';
}

export default function Kicker({ children, align = 'left' }: KickerProps) {
  const redLine = (
    <div className="w-[30px] h-[1.5px] bg-red flex-shrink-0" />
  );

  if (align === 'center') {
    return (
      <div className="flex justify-center items-center gap-[0.8rem]">
        {redLine}
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-red font-bold">
          {children}
        </span>
        {redLine}
      </div>
    );
  }

  if (align === 'right') {
    return (
      <div className="flex items-center gap-[0.8rem] justify-end">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-red font-bold">
          {children}
        </span>
        {redLine}
      </div>
    );
  }

  // Default: left
  return (
    <div className="flex items-center gap-[0.8rem]">
      {redLine}
      <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-red font-bold">
        {children}
      </span>
    </div>
  );
}
