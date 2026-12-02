import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PortraitImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function PortraitImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: PortraitImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#6B655E] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-6 h-6 mb-2 text-[#9A7128]" aria-hidden="true" />
        <span className="font-serif text-base text-[#191715]">
          {title || 'Safiyanu & Salima'}
        </span>
        <span className="text-xs text-[#6B655E] mt-1">Portrait archive</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
