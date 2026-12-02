import { COUPLE_INFO, LOVE_STORY, PORTRAIT_GALLERY } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

export function LoveStorySection() {
  const storyPortrait = PORTRAIT_GALLERY[2]; // AB8F203D - Hand in Hand (Heritage Ivory)
  const chapter = LOVE_STORY.chapters[0];

  return (
    <section id="story" className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#E6E0D4]">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#6B655E]">
            <span>01. Our Love Story</span>
            <span aria-hidden="true">·</span>
            <span>{LOVE_STORY.subtitle}</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight font-medium text-[#191715] text-balance">
            {LOVE_STORY.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Featured Portrait & Couple Names Ledger */}
          <div className="lg:col-span-5 space-y-6">
            <figure className="rounded-xl overflow-hidden border border-[#E6E0D4] bg-[#FAF8F4]">
              <div className="aspect-[3/4] overflow-hidden">
                <PortraitImage
                  src={storyPortrait.src}
                  alt={`${COUPLE_INFO.groomFullName} and ${COUPLE_INFO.brideFullName} standing hand in hand`}
                  title={storyPortrait.title}
                  className={`w-full h-full object-cover ${storyPortrait.objectPosition ?? 'object-[50%_18%]'}`}
                />
              </div>
              <figcaption className="p-4 border-t border-[#E6E0D4]">
                <div className="text-xs text-[#6B655E]">
                  {storyPortrait.categoryLabel} · {COUPLE_INFO.nikkahDateDisplay}
                </div>
                <div className="mt-1 font-serif text-lg text-[#191715]">
                  {COUPLE_INFO.groomFullName} &amp; {COUPLE_INFO.brideFullName}
                </div>
              </figcaption>
            </figure>

            <dl className="border-t border-[#E6E0D4] divide-y divide-[#E6E0D4]">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs uppercase tracking-wider text-[#6B655E]">The Groom</dt>
                <dd className="text-sm font-medium text-[#191715]">
                  {COUPLE_INFO.groomFullName} ({COUPLE_INFO.groomNickname})
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs uppercase tracking-wider text-[#6B655E]">The Bride</dt>
                <dd className="text-sm font-medium text-[#191715]">
                  {COUPLE_INFO.brideFullName}
                </dd>
              </div>
            </dl>
          </div>

          {/* Story Epigraph & Chapter 1 */}
          <div className="lg:col-span-7 max-w-2xl">
            <blockquote className="pb-8 border-b border-[#E6E0D4]">
              <p className="font-serif italic text-2xl sm:text-[1.7rem] leading-snug text-[#191715]">
                “{LOVE_STORY.epigraph}”
              </p>
            </blockquote>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-[#7A571A] font-medium">
                {chapter.number}
              </div>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#191715]">
                {chapter.title}
              </h3>

              <div className="mt-6 space-y-6 text-[16px] sm:text-[17px] leading-[1.82] text-[#2B2723]">
                {chapter.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#191715]'
                        : index === 1
                          ? 'font-serif text-xl sm:text-[1.35rem] text-[#191715] font-medium'
                          : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
