import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CtaSection({ settings, onContactClick }) {
  const whyTitle = settings?.why_choose_title || 'Why Choose Us?';
  const whySubtitle = settings?.why_choose_subtitle || 'Trusted Quality, Reliable Supply & Dedicated Support.';
  const ctaText = settings?.cta_text || "Let's Connect for a Healthier Tomorrow. Reach Out to Us for Business Enquiries and Support.";
  const ctaBtnText = settings?.cta_btn_text || 'Contact Us';

  return (
    <section id="contact" className="bg-[#00959e] text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Side: Why Choose Us */}
          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
              {whyTitle}
            </h3>
            <p className="text-cyan-100 text-sm sm:text-base font-medium">
              {whySubtitle}
            </p>
          </div>

          {/* Right Side: CTA text & Contact button */}
          <div className="flex flex-col sm:flex-row items-center gap-6 max-w-2xl text-center lg:text-left">
            <p className="text-sm sm:text-base text-cyan-50 font-normal leading-relaxed">
              {ctaText}
            </p>

            <Link
              to="/contact-us"
              className="shrink-0 inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-teal-800 bg-white hover:bg-cyan-50 shadow-lg shadow-teal-900/20 hover:shadow-xl hover:scale-105 active:scale-98 transition-all cursor-pointer"
            >
              <span>{ctaBtnText}</span>
              <ArrowRight className="w-4 h-4 text-teal-700" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
