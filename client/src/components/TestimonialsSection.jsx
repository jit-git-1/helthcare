import React from 'react';
import { Star, Quote, Award } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [] }) {
  const activeTestimonials = testimonials.filter(t => t.is_active !== 0 && t.is_active !== false);

  if (activeTestimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background decoration */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Testimonials
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-2 mb-3 rounded-full"></div>
          <p className="text-base text-slate-600 font-medium">
            What Healthcare Professionals & Hospital Networks Say About Us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {activeTestimonials.map((t) => {
            const ratingStars = Array.from({ length: t.rating || 5 });

            return (
              <div
                key={t.id}
                className="group relative bg-[#f8fcfd] hover:bg-white rounded-3xl border border-[#d5eff1] hover:border-teal-400 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5"
              >
                <div>
                  {/* Rating Stars & Quote */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1">
                      {ratingStars.map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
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
            );
          })}
        </div>

      </div>
    </section>
  );
}
