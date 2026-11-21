import React, { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [] }) {
  const activeTestimonials = testimonials.filter(t => t.is_active !== 0 && t.is_active !== false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  // Responsive items count matching Owl Carousel responsive breakpoints:
  // 0-767px: 1 item
  // 768px-1023px: 2 items
  // 1024px+: 3 items
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate total pages for dots
  const totalItems = activeTestimonials.length;
  const maxIndex = Math.max(0, totalItems - itemsPerView);

  // Auto-play timer (Owl Carousel autoplay: true, 4000ms)
  useEffect(() => {
    if (totalItems <= itemsPerView || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [totalItems, itemsPerView, isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  if (activeTestimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background decoration */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Owl Carousel Nav Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
              Testimonials
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mt-2 mb-3 rounded-full mx-auto sm:mx-0"></div>
            <p className="text-base text-slate-600 font-medium">
              What Healthcare Professionals & Hospital Networks Say About Us
            </p>
          </div>

          {/* Owl Carousel Navigation Arrows (desktop & tablet) */}
          <div className="hidden sm:flex items-center gap-3 self-center sm:self-end">
            <button
              onClick={handlePrev}
              aria-label="Previous Slide"
              className="owl-prev w-11 h-11 rounded-full bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-400 text-slate-700 hover:text-teal-700 flex items-center justify-center shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Slide"
              className="owl-next w-11 h-11 rounded-full bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center shadow-md shadow-teal-600/25 hover:shadow-lg hover:shadow-teal-600/35 transition-all active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Owl Carousel Track Container */}
        <div 
          className="relative overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
            }}
          >
            {activeTestimonials.map((t) => {
              const ratingStars = Array.from({ length: t.rating || 5 });

              return (
                <div
                  key={t.id}
                  className="px-3 shrink-0"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <div className="h-full bg-[#f8fcfd] hover:bg-white rounded-3xl border border-[#d5eff1] hover:border-teal-400 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5">
                    <div>
                      {/* Rating Stars & Quote */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-1">
                          {ratingStars.map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                          <Quote className="w-4 h-4 text-teal-600" />
                        </div>
                      </div>

                      {/* Review Text */}
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                        "{t.content}"
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-5 border-t border-slate-100">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-teal-100 border-2 border-teal-200 shrink-0">
                        {t.avatar_url ? (
                          <img
                            src={t.avatar_url}
                            alt={t.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-bold text-teal-700 text-sm">
                            {t.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-extrabold text-slate-800 truncate">
                          {t.name}
                        </h4>
                        <p className="text-xs font-semibold text-teal-700 truncate">
                          {t.designation}
                        </p>
                        {t.organization && (
                          <p className="text-[11px] text-slate-400 truncate">
                            {t.organization}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation Arrows (shown only on small screens) */}
        <div className="flex sm:hidden items-center justify-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next Slide"
            className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-md cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Owl Carousel Pagination Dots (owl-dots) */}
        {totalItems > itemsPerView && (
          <div className="owl-dots flex items-center justify-center gap-2 mt-10">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`owl-dot transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? 'w-8 h-2.5 bg-teal-600 shadow-sm shadow-teal-600/30'
                    : 'w-2.5 h-2.5 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
