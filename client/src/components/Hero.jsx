import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function Hero({ settings }) {
  const title = settings?.hero_title || 'Delivering Better Health Through Reliable Medicine Distribution';
  const subtitle = settings?.hero_subtitle || 'Your Trusted Partner in Pharmaceutical Distribution & Healthcare Solutions';
  const btnText = settings?.hero_btn_text || 'Explore More';
  const heroImg = settings?.hero_image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80';

  // Format title to highlight the last part in vibrant teal
  const words = title.split(' ');
  const splitIdx = Math.max(words.length - 2, 4);
  const firstPart = words.slice(0, splitIdx).join(' ');
  const highlightPart = words.slice(splitIdx).join(' ');

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-white via-cyan-50/20 to-white pt-8 pb-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-6 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Certified Pharmaceutical Supply</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a2540] tracking-tight leading-[1.18]">
              {firstPart}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500 block sm:inline">
                {highlightPart}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl leading-relaxed">
              {subtitle}
            </p>

            <div className="pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-lg shadow-teal-500/25 transition-all hover:shadow-xl hover:shadow-teal-500/35 hover:gap-4 group cursor-pointer"
              >
                <span>{btnText}</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Hero Graphic with curved frame */}
          <div className="lg:col-span-6 relative">
            {/* Background cyan curved glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-400/20 to-teal-500/20 rounded-3xl blur-2xl transform -rotate-1"></div>
            
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-cyan-900/10">
              <div className="relative aspect-4/3 sm:aspect-16/10">
                <img
                  src={heroImg}
                  alt="Pharmaceutical Distribution"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Modern subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/40 via-transparent to-transparent"></div>
                
                {/* Floating pill highlight */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-white/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 font-bold">
                    <Sparkles className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quality Assured</p>
                    <p className="text-sm font-bold text-slate-800">100% Verified Medicines</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
