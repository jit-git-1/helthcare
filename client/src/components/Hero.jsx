import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_BANNER = '/banners/default-banner.jpg';
// Old seeded default from init-db.js; treat it as "not set" so the default banner shows.
const LEGACY_SEED_IMG = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80';
const SLIDE_INTERVAL_MS = 5000;

// Split a headline so its last two words can be shown in teal
function splitTitle(title) {
  const words = title.trim().split(/\s+/);
  const splitIdx = words.length > 2 ? words.length - 2 : 0;
  return [words.slice(0, splitIdx).join(' '), words.slice(splitIdx).join(' ')];
}

export default function Hero({ settings, banners = [] }) {
  const defaultTitle = settings?.hero_title || 'Delivering Better Health Through Reliable Medicine Distribution';
  const defaultSubtitle = settings?.hero_subtitle || 'Your Trusted Partner in Pharmaceutical Distribution & Healthcare Solutions';
  const btnText = settings?.hero_btn_text || 'Explore More';

  // Banners uploaded in Admin → Home Banners win; otherwise the Site Settings image; otherwise the bundled default
  const customImg = settings?.hero_image_url?.trim();
  const fallbackImg = customImg && customImg !== LEGACY_SEED_IMG ? customImg : DEFAULT_BANNER;
  const slides = banners.length > 0 ? banners : [{ id: 'default', image_url: fallbackImg }];
  const multiple = slides.length > 1;

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i) => setCurrent((i + slides.length) % slides.length), [slides.length]);

  // Keep the index valid if the banner list changes
  const active = current < slides.length ? current : 0;

  useEffect(() => {
    if (!multiple || paused) return undefined;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [multiple, paused, slides.length]);

  const slide = slides[active];
  const [firstPart, highlightPart] = splitTitle(slide.title || defaultTitle);
  const subtitle = slide.subtitle || defaultSubtitle;

  // Swipe left/right on touch screens
  const touchStartX = useRef(null);
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null || !multiple) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) goTo(active + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white border-b border-slate-100"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
    >
      {/* Mobile/tablet: image on top, text below. Desktop: text laid over the left of the banner. */}
      <div className="relative w-full lg:flex lg:aspect-[1600/594] lg:max-h-[640px]">
        <div className="relative h-56 sm:h-80 lg:absolute lg:inset-0 lg:h-auto">
          {/* Banner images (cross-fade) */}
          {slides.map((s, i) => (
            <img
              key={s.id}
              src={s.image_url}
              alt=""
              aria-hidden={i !== active}
              className={`absolute inset-0 w-full h-full object-cover object-[80%_center] lg:object-right select-none transition-opacity duration-700 ${
                i === active ? 'opacity-100' : 'opacity-0'
              }`}
              onError={(e) => {
                if (!e.currentTarget.src.endsWith(DEFAULT_BANNER)) e.currentTarget.src = DEFAULT_BANNER;
              }}
            />
          ))}

          {/* Slider controls */}
          {multiple && (
            <>
              <button
                onClick={() => goTo(active - 1)}
                aria-label="Previous banner"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#00487c] shadow-md items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goTo(active + 1)}
                aria-label="Next banner"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#00487c] shadow-md items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => goTo(i)}
                    aria-label={`Show banner ${i + 1}`}
                    aria-current={i === active}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      i === active ? 'w-7 bg-[#009ea3]' : 'w-2.5 bg-white/90 hover:bg-white shadow'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Text */}
        <div className="relative z-10 w-full flex items-center">
          <div className="w-full lg:w-[40%] px-6 sm:px-10 lg:pl-12 xl:pl-20 lg:pr-0 py-8 sm:py-10 lg:py-0">
            <div key={active} className="max-w-xl space-y-4 sm:space-y-6 animate-[heroFade_0.7s_ease]">
              <h1 className="text-[28px] sm:text-4xl lg:text-[34px] xl:text-[42px] font-black text-[#00487c] tracking-tight leading-[1.16]">
                {firstPart}{firstPart && ' '}
                <span className="text-[#009ea3]">{highlightPart}</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] font-bold text-[#002b49] leading-relaxed max-w-lg">
                {subtitle}
              </p>

              <div className="pt-2">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2.5 px-8 py-3 rounded-full font-extrabold text-[#002b49] bg-gradient-to-r from-[#00b5b8] to-[#008f9b] hover:from-[#00c5c8] hover:to-[#009da9] shadow-md shadow-teal-500/25 transition-all hover:scale-105 active:scale-98 cursor-pointer text-sm"
                >
                  <span>{btnText}</span>
                  <ArrowRight className="w-4 h-4 text-[#002b49] stroke-[2.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
