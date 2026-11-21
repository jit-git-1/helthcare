import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

export default function PartnersSection({ partners = [] }) {
  // Built-in stylized logos matching the real pharmaceutical brand visual marks
  const brandLogos = {
    'Apollo Pharmacy': (
      <div className="flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-1.5 text-[#006570] font-black text-xl tracking-tight">
          <span className="text-2xl text-teal-600">⚕</span>
          <span>Apollo</span>
        </div>
        <span className="text-[10px] tracking-widest text-[#006570] font-bold uppercase mt-0.5">
          PHARMACY
        </span>
      </div>
    ),
    'Sun Pharma': (
      <div className="flex flex-col items-center justify-center text-center">
        <div className="w-8 h-8 rounded-full border-2 border-orange-400 border-dashed flex items-center justify-center mb-1">
          <div className="w-4 h-4 rounded-full bg-orange-400"></div>
        </div>
        <span className="font-extrabold text-[#7030a0] text-sm tracking-wider uppercase">
          SUN
        </span>
        <span className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase">
          PHARMA
        </span>
      </div>
    ),
    'Cipla': (
      <div className="flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-black text-[#00529b] tracking-normal font-sans">
          Cipla
        </span>
        <span className="text-[9px] text-slate-400 font-medium">Caring for Life</span>
      </div>
    ),
    'Mankind': (
      <div className="flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-1">
          <span className="text-[#008080] font-black text-xl italic tracking-tight">Mankind</span>
          <span className="text-teal-600 font-bold text-lg">››</span>
        </div>
        <span className="text-[9px] text-[#008080] font-semibold italic mt-0.5">
          Serving Life
        </span>
      </div>
    ),
    'Zydus': (
      <div className="flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-1">
          <span className="text-2xl font-black text-[#004b87]">zyd</span>
          <span className="text-2xl font-black text-[#00a88f]">us</span>
        </div>
        <span className="text-[9px] text-slate-500 font-semibold tracking-wide">
          Dedicated To Life
        </span>
      </div>
    ),
    "Dr. Reddy's": (
      <div className="flex items-center justify-center gap-2 text-center">
        <span className="text-base sm:text-lg font-black text-[#682c91] tracking-tight">
          Dr.Reddy's
        </span>
        <span className="text-purple-600 text-xl font-bold">♥</span>
      </div>
    ),
  };

  return (
    <section id="partners" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Our Partners
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-2 mb-3 rounded-full"></div>
          <p className="text-base text-slate-600 font-medium">
            Trusted Pharmaceutical & Healthcare Partners
          </p>
        </div>

        {/* Partners Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {partners.map((partner) => {
            return (
              <div
                key={partner.id}
                className="group relative bg-white hover:bg-slate-50/80 rounded-2xl border border-slate-200/90 hover:border-teal-300 p-6 flex flex-col items-center justify-center min-h-[120px] transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-teal-500/10 hover:-translate-y-1"
              >
                {/* Logo Display */}
                {partner.logo_url ? (
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-h-12 max-w-[120px] object-contain group-hover:scale-105 transition-transform"
                  />
                ) : (
                  brandLogos[partner.name] || (
                    <div className="text-center">
                      <span className="font-extrabold text-slate-800 text-base group-hover:text-teal-700">
                        {partner.name}
                      </span>
                      {partner.tagline && (
                        <span className="block text-[10px] text-slate-400 mt-0.5">
                          {partner.tagline}
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
