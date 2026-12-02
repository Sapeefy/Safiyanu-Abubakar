import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { COUPLE_INFO, PORTRAIT_GALLERY } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getCountdown(): CountdownState {
  const target = new Date(COUPLE_INFO.nikkahIsoDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

interface HeroSectionProps {
  onSendPrayerClick: () => void;
}

export function HeroSection({ onSendPrayerClick }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const heroPortrait = PORTRAIT_GALLERY[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm tracking-wide text-[#6B655E]">
                <span>Nikkah Celebration</span>
                <span aria-hidden="true">·</span>
                <span>{COUPLE_INFO.nikkahDateDisplay}</span>
                <span aria-hidden="true">·</span>
                <span>Sakinah, Mawaddah &amp; Rahmah</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-medium tracking-tight text-[#191715] text-balance">
                {COUPLE_INFO.headline}
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#46413C] max-w-xl">
                “{COUPLE_INFO.epigraph}”
              </p>

              <p className="mt-3 text-sm font-medium text-[#7A571A]">
                — {COUPLE_INFO.groom} ({COUPLE_INFO.groomNickname})
              </p>
            </div>

            <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#letter"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F4] bg-[#191715] hover:bg-[#312D29] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
              >
                <span>Read Safiyanu’s Letter</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onSendPrayerClick}
                className="text-sm font-medium text-[#191715] underline underline-offset-4 decoration-[#9A7128] hover:text-[#7A571A] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7128] rounded-sm"
              >
                Say a Prayer for the Couple
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <figure className="relative flex-1 min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] rounded-xl overflow-hidden bg-[#EFEAE0] border border-[#E6E0D4]">
              <PortraitImage
                src={heroPortrait.src}
                alt="Safiyanu and Salima smiling warmly at each other in white Nikkah attire beneath a golden floral arch"
                title={heroPortrait.title}
                loading="eager"
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-[50%_18%]"
              />
            </figure>
            <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[#6B655E]">
              <span>Fig. 01 — {heroPortrait.title}</span>
              <span>White Nikkah Portrait</span>
            </figcaption>
          </div>
        </div>

        {/* Full-width 4-column Countdown Strip below the split */}
        <div className="mt-10 sm:mt-14 border-y border-[#E6E0D4] py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <span className="text-xs tracking-wider uppercase font-medium text-[#6B655E]">
              {countdown.isPast
                ? 'Alhamdulillah · Nikkah Celebration Day'
                : 'Countdown to Our Nikkah Day'}
            </span>
            <span className="text-xs sm:text-sm text-[#46413C]">
              Saturday, January 2nd, 2027 · May Allah put endless Barakah in our union
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            <div className="border-t border-[#E6E0D4] pt-3 sm:border-t-0 sm:pt-0">
              <div className="font-mono tabular-nums text-3xl sm:text-4xl font-medium text-[#191715]">
                {countdown.days}
              </div>
              <div className="mt-1 text-xs text-[#6B655E]">Days Remaining</div>
            </div>

            <div className="border-t border-[#E6E0D4] pt-3 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-8">
              <div className="font-mono tabular-nums text-3xl sm:text-4xl font-medium text-[#191715]">
                {pad(countdown.hours)}
              </div>
              <div className="mt-1 text-xs text-[#6B655E]">Hours</div>
            </div>

            <div className="border-t border-[#E6E0D4] pt-3 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-8">
              <div className="font-mono tabular-nums text-3xl sm:text-4xl font-medium text-[#191715]">
                {pad(countdown.minutes)}
              </div>
              <div className="mt-1 text-xs text-[#6B655E]">Minutes</div>
            </div>

            <div className="border-t border-[#E6E0D4] pt-3 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-8">
              <div className="font-mono tabular-nums text-3xl sm:text-4xl font-medium text-[#9A7128]">
                {pad(countdown.seconds)}
              </div>
              <div className="mt-1 text-xs text-[#6B655E]">Seconds</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
