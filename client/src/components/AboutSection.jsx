import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Award, Truck, ShieldCheck } from 'lucide-react';

export default function AboutSection({ settings, onContactClick }) {
  const [showDetails, setShowDetails] = useState(false);
  const location = useLocation();
  const isAlreadyAboutPage = location.pathname === '/about-us' || location.pathname === '/about';

  const title = settings?.about_title || 'About Us';
  const subtitle = settings?.about_subtitle || 'Committed to Better Healthcare';
  const description = settings?.about_description || 
    'We are a leading pharmaceutical distribution company dedicated to ensuring timely and reliable supply of high quality medicines across the country. With a strong distribution network and trusted partnerships, we strive to support healthcare providers and patients alike.';
  const btnText = settings?.about_btn_text || 'Know More';
  const imgUrl = settings?.about_image_url || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80';

  return (
    <section id="about" className="py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50/60 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
                {title}
              </h2>
              <p className="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 mt-1">
                {subtitle}
              </p>
            </div>

            <p className="text-slate-600 leading-relaxed text-base sm:text-lg font-normal">
              {description}
            </p>

            {/* Value bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-slate-700 text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>GDP & WHO Compliant Logistics</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Temperature Controlled Warehousing</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Pan-India Distribution Network</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Verified Quality Assurance</span>
              </div>
            </div>

            <div className="pt-4">
              {!isAlreadyAboutPage ? (
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/20 transition-all hover:shadow-lg hover:shadow-teal-500/30 hover:gap-4 group cursor-pointer"
                >
                  <span>{btnText}</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/20 transition-all hover:shadow-lg hover:shadow-teal-500/30 hover:gap-4 group cursor-pointer"
                >
                  <span>{showDetails ? 'Show Less' : btnText}</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>

            {/* Expandable info block */}
            {showDetails && (
              <div className="p-6 bg-teal-50/70 border border-teal-200/80 rounded-2xl animate-in fade-in duration-300 space-y-3">
                <h4 className="font-bold text-teal-900 text-base">Our Quality Commitment</h4>
                <p className="text-sm text-teal-800 leading-relaxed">
                  Every consignment handled by our distribution centers is tracked using barcode scanning, validated batch numbers, and digital temperature loggers. We partner exclusively with accredited pharmaceutical manufacturers to ensure 100% genuine medications reach hospital pharmacies and clinics on time.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Visual Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <div className="aspect-16/10 sm:aspect-4/3 w-full">
                <img
                  src={imgUrl}
                  alt="Healthcare Warehouse Distribution"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Gradient Bottom Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>

              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/60 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Fast & Reliable</p>
                  <p className="text-base font-extrabold text-slate-900">Over 500,000+ Orders Dispatched</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
