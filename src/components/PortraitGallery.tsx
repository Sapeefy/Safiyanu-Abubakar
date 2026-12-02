import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PORTRAIT_GALLERY, type PortraitItem } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

type FilterCategory = 'all' | PortraitItem['category'];

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Portraits' },
  { id: 'white-nikkah', label: 'White Nikkah' },
  { id: 'saffron-gold', label: 'Saffron & Gold' },
  { id: 'heritage-ivory', label: 'Heritage Ivory' },
  { id: 'close-up', label: 'Close-Up Moments' },
];

export function PortraitGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPortraits =
    activeFilter === 'all'
      ? PORTRAIT_GALLERY
      : PORTRAIT_GALLERY.filter((item) => item.category === activeFilter);

  const activeItem =
    lightboxIndex !== null ? filteredPortraits[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPortraits.length === 0) return null;
      return (prev - 1 + filteredPortraits.length) % filteredPortraits.length;
    });
  }, [filteredPortraits.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPortraits.length === 0) return null;
      return (prev + 1) % filteredPortraits.length;
    });
  }, [filteredPortraits.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E6E0D4]">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#6B655E]">
              <span>03. Portrait Gallery</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{PORTRAIT_GALLERY.length} Studio Photographs</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#191715] text-balance">
              Moments Before Our Nikkah Day
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter couple portraits by attire"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE0] rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(option.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128] ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#191715] shadow-sm'
                      : 'text-[#5C564F] hover:text-[#191715]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortraits.map((item, idx) => {
            const isHeroTile = activeFilter === 'all' && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group text-left rounded-xl overflow-hidden bg-[#FAF8F4] border border-[#E6E0D4] hover:border-[#B88B38] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128] ${
                  isHeroTile ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2 flex flex-col' : 'flex flex-col'
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#EFEAE0] ${
                    isHeroTile ? 'aspect-[4/3] lg:flex-1 lg:min-h-[540px]' : 'aspect-[3/4]'
                  }`}
                >
                  <PortraitImage
                    src={item.src}
                    alt={`${item.title} — ${item.caption}`}
                    title={item.title}
                    className={`w-full h-full object-cover ${
                      item.objectPosition ?? 'object-[50%_20%]'
                    } transition-transform duration-300 group-hover:scale-[1.02]`}
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-md bg-[#191715]/75 text-[#FAF8F4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 border-t border-[#E6E0D4]">
                  <div className="flex items-center gap-2 text-xs text-[#6B655E] tabular-nums">
                    <span>Fig. {String(idx + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.categoryLabel}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[#191715]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C564F] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#12100E]/95 flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between text-[#FAF8F4] max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs sm:text-sm text-[#D6CEBE] tabular-nums">
              <span>
                {lightboxIndex + 1} / {filteredPortraits.length}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{activeItem.categoryLabel}</span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close portrait viewer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#FAF8F4] bg-white/10 hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-5xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous portrait"
              className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#191715]/80 text-[#FAF8F4] hover:bg-[#191715] border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="h-full max-h-[75vh] w-full flex items-center justify-center px-12 sm:px-16">
              <PortraitImage
                src={activeItem.src}
                alt={`${activeItem.title} — ${activeItem.caption}`}
                title={activeItem.title}
                loading="eager"
                className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-lg"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next portrait"
              className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#191715]/80 text-[#FAF8F4] hover:bg-[#191715] border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="max-w-2xl mx-auto text-center text-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl font-medium">{activeItem.title}</h3>
            <p className="mt-1 text-sm text-[#D6CEBE]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
