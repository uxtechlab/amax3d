import { useState } from 'react';
import { Layers, Cpu, Building2, Users, Compass } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  slotId: string;
  filename: string;
  category?: 'scale-model' | 'uav' | 'facility' | 'training' | 'cohort';
  pedestal?: boolean;
  aspectClass?: string;
  imgClassName?: string;
  className?: string;
}

function CategoryGlyph({ category }: { category: NonNullable<ImageWithFallbackProps['category']> }) {
  switch (category) {
    case 'scale-model':
      return <Layers className="h-6 w-6 text-[#0D2444]" strokeWidth={1.6} />;
    case 'uav':
      return <Compass className="h-6 w-6 text-[#0D2444]" strokeWidth={1.6} />;
    case 'facility':
      return <Building2 className="h-6 w-6 text-[#0D2444]" strokeWidth={1.6} />;
    case 'training':
      return <Cpu className="h-6 w-6 text-[#0D2444]" strokeWidth={1.6} />;
    case 'cohort':
      return <Users className="h-6 w-6 text-[#0D2444]" strokeWidth={1.6} />;
  }
}

export function ImageWithFallback({
  src,
  alt,
  slotId,
  filename,
  category = 'scale-model',
  pedestal = false,
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  const containerSurface = pedestal
    ? 'studio-pedestal'
    : 'bg-[#F4F6F9] border border-[#CBD5E1]';

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${containerSurface} ${className}`}
    >
      {!hasError ? (
        <div
          className={`h-full w-full ${
            pedestal ? 'flex items-center justify-center p-4 sm:p-5' : ''
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={
              pedestal
                ? `h-full w-full object-contain studio-model-shadow transition-transform duration-200 ${imgClassName}`
                : `h-full w-full object-cover transition-transform duration-200 ${imgClassName}`
            }
          />
        </div>
      ) : (
        <div className="h-full w-full p-3 sm:p-4 flex items-center justify-center blueprint-grid">
          <div className="h-full w-full border border-dashed border-[#94A3B8] bg-white/85 flex flex-col items-center justify-center text-center px-4 py-3 relative">
            {/* Technical corner brackets */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[#0D2444]/50"
            />
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t border-r border-[#0D2444]/50"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[#0D2444]/50"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-[#0D2444]/50"
            />

            <div className="mb-2.5 flex h-11 w-11 items-center justify-center border border-[#CBD5E1] bg-[#F4F6F9]">
              <CategoryGlyph category={category} />
            </div>

            <div className="tabular-nums-mono text-[11px] font-bold tracking-wider text-[#CC4E14] uppercase">
              SLOT {slotId}
            </div>
            <p className="mt-1 text-xs font-semibold text-[#0D2444] line-clamp-2 max-w-[240px]">
              {alt}
            </p>
            <code className="mt-2 tabular-nums-mono text-[11px] text-[#475569] bg-[#F4F6F9] border border-[#CBD5E1] px-2 py-0.5 max-w-full truncate">
              {filename}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}
