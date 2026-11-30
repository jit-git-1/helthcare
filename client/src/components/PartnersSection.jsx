import React, { useState } from 'react';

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
    <section id="partners" className="py-14 sm:py-20 bg-[#dff3f7] border-y border-[#caecf3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="h-0.5 w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#00838f] to-[#00959e] rounded-full"></div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#004b75] tracking-tight">
              Our Partners
            </h2>
            <div className="h-0.5 w-12 sm:w-16 bg-gradient-to-l from-transparent via-[#00838f] to-[#00959e] rounded-full"></div>
          </div>
          <p className="text-sm sm:text-base font-semibold text-[#005885]">
            Trusted Pharmaceutical & Healthcare Partners
          </p>
        </div>

        {/* Partner Cards — centered so any number of partners lines up nicely */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} fallbackLogo={brandLogos[partner.name]} />
          ))}
        </div>

      </div>
    </section>
  );
}

function PartnerCard({ partner, fallbackLogo }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = partner.logo_url && !imgFailed;

  return (
    <div
      title={partner.name}
      className="group w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.85rem)] lg:w-[calc(16.666%-1.05rem)] min-w-[150px] bg-white rounded-2xl border border-[#bce3eb] hover:border-teal-400 shadow-xs hover:shadow-lg hover:shadow-teal-500/15 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Logo area: fixed height, logo scales to fill it while keeping its proportions */}
      <div className="h-28 sm:h-32 px-4 py-4 flex items-center justify-center">
        {hasImage ? (
          <img
            src={partner.logo_url}
            alt={partner.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : fallbackLogo ? (
          fallbackLogo
        ) : (
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center text-xl font-black shadow-md shadow-teal-500/20">
            {initials(partner.name)}
          </div>
        )}
      </div>

      {/* Name + tagline */}
      <div className="border-t border-slate-100 bg-[#f7fcfd] group-hover:bg-teal-50/60 transition-colors px-3 py-2.5 text-center">
        <p className="text-xs sm:text-sm font-bold text-[#0a2540] truncate">{partner.name}</p>
        {partner.tagline && (
          <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">{partner.tagline}</p>
        )}
      </div>
    </div>
  );
}

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}
