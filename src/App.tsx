import { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LoveStorySection } from './components/LoveStorySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { PortraitGallery } from './components/PortraitGallery';
import { PrayersSection } from './components/PrayersSection';
import { COUPLE_INFO } from './data/weddingData';

export default function App() {
  const prayerNameInputRef = useRef<HTMLInputElement | null>(null);

  const handleSendPrayerClick = () => {
    const prayersSection = document.getElementById('prayers');
    if (prayersSection) {
      prayersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      prayerNameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#191715]">
      <Navbar onSendPrayerClick={handleSendPrayerClick} />

      <main className="flex-1">
        <HeroSection onSendPrayerClick={handleSendPrayerClick} />
        <LoveStorySection />
        <LoveLetterSection onSendPrayerClick={handleSendPrayerClick} />
        <PortraitGallery />
        <PrayersSection nameInputRef={prayerNameInputRef} />
      </main>

      <footer className="border-t border-[#E6E0D4] bg-[#FFFFFF] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl font-medium text-[#191715]">
              {COUPLE_INFO.groomFullName} ({COUPLE_INFO.groomNickname}) &amp; {COUPLE_INFO.brideFullName}
            </p>
            <p className="mt-1 text-xs text-[#6B655E]">
              Nikkah Celebration · {COUPLE_INFO.nikkahDateDisplay} · Sakinah, Mawaddah &amp; Rahmah
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5C564F]">
            <a href="#story" className="hover:text-[#191715] transition-colors whitespace-nowrap">
              Our Story
            </a>
            <a href="#letter" className="hover:text-[#191715] transition-colors whitespace-nowrap">
              The Letter
            </a>
            <a href="#gallery" className="hover:text-[#191715] transition-colors whitespace-nowrap">
              Portraits
            </a>
            <a href="#prayers" className="hover:text-[#191715] transition-colors whitespace-nowrap">
              Prayers
            </a>
            <a href="#top" className="hover:text-[#191715] transition-colors whitespace-nowrap">
              Back to Top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
