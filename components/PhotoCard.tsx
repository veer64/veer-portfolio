import Image from 'next/image';

interface PhotoCardProps {
  /** Path to the image, e.g. "/photos/veer-landing-page.png" */
  src: string;
  /** Alt text for accessibility */
  alt: string;
  /** Photo width in pixels (used as max-width). Photo will scale down on smaller screens. */
  width: number;
  /** Photo height in pixels — used to compute aspect ratio. */
  height: number;
  /** Optional label tab in the top-left corner, e.g. "COVER STAR", "CHAPTER 01", "2022 · SOPHOMORE" */
  label?: string;
  /** Background color of the label tab. Default: 'red'. Use 'ink' for the sophomore/senior dark tabs. */
  labelColor?: 'red' | 'ink';
  /** Optional small label text in the top-right corner, e.g. "FIG. 01" */
  fig?: string;
  /** Optional caption text below the photo. Supports line breaks via \n */
  caption?: string;
  /** If true, shows a 40px red rule above the caption (matches Cover/Brother style) */
  captionRule?: boolean;
  /** If true, the image is preloaded (use for above-the-fold images like the Cover photo) */
  priority?: boolean;
  /** Extra Tailwind classes for the outer wrapper, e.g. for positioning or spacing */
  className?: string;
}

export default function PhotoCard({
  src,
  alt,
  width,
  height,
  label,
  labelColor = 'red',
  fig,
  caption,
  captionRule = false,
  priority = false,
  className = '',
}: PhotoCardProps) {
  const aspectRatio = `${width} / ${height}`;
  const tabBg = labelColor === 'ink' ? 'bg-ink' : 'bg-red';
  const tabText = 'text-cream';

  return (
    <div className={className}>
      
      {/* Photo card with red drop shadow */}
      <div
        className="relative w-full border-[1.5px] border-ink shadow-[12px_12px_0_#C8102E]"
        style={{ maxWidth: `${width}px`, aspectRatio }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={`(max-width: 1024px) 100vw, ${width}px`}
          className="object-cover"
        />

        {/* Optional label tab — top-left */}
        {label && (
          <div className={`absolute top-[20px] left-[16px] ${tabBg} px-3 py-[6px] flex items-center justify-center leading-none`}>
            <span className={`font-mono text-[9px] uppercase tracking-[0.09em] ${tabText} font-extrabold`}>
              {label}
            </span>
          </div>
        )}

        {/* Optional FIG marker — top-right */}
        {fig && (
          <div className="absolute top-[20px] right-[16px]">
            <span className="font-mono text-[9px] uppercase tracking-[0.025em] text-red font-medium">
              {fig}
            </span>
          </div>
        )}
      </div>

      {/* Optional caption block */}
      {caption && (
        <>
          {captionRule && (
            <div className="mt-6 w-[40px] h-[2px] bg-red" aria-hidden="true"></div>
          )}
          <p
            className={`${captionRule ? 'mt-3' : 'mt-6'} font-display italic font-black text-ink text-[20px] leading-[1.3]`}
            style={{ 
              fontVariationSettings: '"opsz" 72, "SOFT" 0',
              maxWidth: `${width}px`,
            }}
          >
            {caption.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < caption.split('\n').length - 1 && <br />}
              </span>
            ))}
          </p>
        </>
      )}
    </div>
  );
}