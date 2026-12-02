import {
  COUPLE_INFO,
  LOVE_LETTER_CLOSING,
  LOVE_LETTER_PARAGRAPHS,
  LOVE_LETTER_PULL_QUOTE,
  PORTRAIT_GALLERY,
} from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

interface LoveLetterSectionProps {
  onSendPrayerClick: () => void;
}

export function LoveLetterSection({ onSendPrayerClick }: LoveLetterSectionProps) {
  const sidePortraitOne = PORTRAIT_GALLERY[3]; // IMG_3964 - Her Radiant Smile
  const sidePortraitTwo = PORTRAIT_GALLERY[1]; // 9EB3C774 - Quiet Glance

  return (
    <section id="letter" className="py-16 sm:py-24 bg-[#FAF8F4] border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#E6E0D4]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#6B655E]">
            <span>02. The Letter</span>
            <span aria-hidden="true">·</span>
            <span>From Safiyanu to Salima</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight font-medium text-[#191715] text-balance">
            A Promise Written for Every Season of Our Lives
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Primary Reading Canvas */}
          <article className="lg:col-span-7 max-w-2xl">
            <p className="font-serif italic text-xl text-[#7A571A] mb-6">
              To the woman I want to spend forever with, my Salima,
            </p>

            <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.82] text-[#2B2723]">
              {LOVE_LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#191715]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Editorial Pull Quote with hairline top/bottom dividers */}
            <blockquote className="my-10 py-8 border-y border-[#E6E0D4]">
              <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-snug text-[#191715]">
                “{LOVE_LETTER_PULL_QUOTE}”
              </p>
            </blockquote>

            <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.82] text-[#2B2723]">
              {LOVE_LETTER_CLOSING.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 2
                      ? 'font-serif text-xl sm:text-2xl leading-relaxed text-[#191715] font-medium'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#E6E0D4] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-sm text-[#6B655E]">Forever yours,</p>
                <p className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#191715]">
                  Your {COUPLE_INFO.groom} ({COUPLE_INFO.groomNickname})
                </p>
              </div>

              <button
                type="button"
                onClick={onSendPrayerClick}
                className="self-start sm:self-auto px-5 py-2.5 text-sm font-medium text-[#191715] border border-[#D4CBB8] hover:border-[#191715] hover:bg-[#FAF8F4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128]"
              >
                Add Your Du’a for Us
              </button>
            </div>
          </article>

          {/* Editorial Margin Column */}
          <aside className="lg:col-span-5 space-y-10 lg:sticky lg:top-24">
            <figure className="rounded-xl overflow-hidden border border-[#E6E0D4] bg-[#FFFFFF]">
              <div className="aspect-[3/4] overflow-hidden">
                <PortraitImage
                  src={sidePortraitOne.src}
                  alt={sidePortraitOne.caption}
                  title={sidePortraitOne.title}
                  className={`w-full h-full object-cover ${sidePortraitOne.objectPosition ?? 'object-center'}`}
                />
              </div>
              <figcaption className="p-4 border-t border-[#E6E0D4]">
                <div className="text-xs text-[#6B655E]">
                  Fig. 02 · {sidePortraitOne.categoryLabel}
                </div>
                <div className="mt-1 font-serif text-lg text-[#191715]">
                  {sidePortraitOne.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#5C564F]">
                  {sidePortraitOne.caption}
                </p>
              </figcaption>
            </figure>

            <div className="border-t border-[#E6E0D4] pt-6 space-y-5">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#6B655E]">
                  The Union
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#46413C]">
                  Built upon Sakinah (tranquility), Mawaddah (affection), and Rahmah (mercy), with a shared devotion to faith, family, and mutual kindness.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6E0D4]">
                <div className="text-xs uppercase tracking-wider text-[#6B655E]">
                  Nikkah Date
                </div>
                <p className="mt-1 font-serif text-xl text-[#191715]">
                  {COUPLE_INFO.nikkahDateDisplay}
                </p>
              </div>
            </div>

            <figure className="rounded-xl overflow-hidden border border-[#E6E0D4] bg-[#FFFFFF]">
              <div className="aspect-[3/4] overflow-hidden">
                <PortraitImage
                  src={sidePortraitTwo.src}
                  alt={sidePortraitTwo.caption}
                  title={sidePortraitTwo.title}
                  className={`w-full h-full object-cover ${sidePortraitTwo.objectPosition ?? 'object-center'}`}
                />
              </div>
              <figcaption className="p-4 border-t border-[#E6E0D4]">
                <div className="text-xs text-[#6B655E]">
                  Fig. 03 · {sidePortraitTwo.categoryLabel}
                </div>
                <div className="mt-1 font-serif text-lg text-[#191715]">
                  {sidePortraitTwo.title}
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}
