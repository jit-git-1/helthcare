import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';
import AboutSection from '../components/AboutSection';
import PartnersSection from '../components/PartnersSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { Loader2, ShieldCheck, Award, Truck, Building2, ChevronRight } from 'lucide-react';

export default function AboutUs() {
  const [settings, setSettings] = useState(null);
  const [partners, setPartners] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    // Scroll to top when page opens
    window.scrollTo(0, 0);
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [settRes, partRes, testRes] = await Promise.all([
        api.get('/site-settings'),
        api.get('/partners'),
        api.get('/testimonials')
      ]);

      setSettings(settRes.data);
      setPartners(partRes.data);
      setTestimonials(testRes.data);
    } catch (err) {
      console.error('Failed to load About Us page data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading About Us...</p>
      </div>
    );
  }

  const companyName = settings?.company_name || 'EDUNEXTG HEALTHCARE PVT. LTD.';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar settings={settings} onContactClick={() => setIsContactOpen(true)} />

      <main className="grow">
        {/* 1. Dedicated About Page Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-b from-teal-900 via-teal-800 to-slate-900 text-white py-16 sm:py-24">
          {/* Subtle background glow & grid */}
          <div className="absolute inset-0 bg-radial from-teal-500/15 via-transparent to-transparent pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-teal-200 mb-6 border border-white/10">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-white">About Us</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
              Pioneering Reliable{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                Healthcare Distribution
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-teal-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
              Discover how {companyName} connects accredited pharmaceutical manufacturers with hospitals, pharmacies, and clinics nationwide.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto text-left">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <ShieldCheck className="w-6 h-6 text-teal-400 mb-2" />
                <h4 className="text-sm font-bold text-white">WHO-GDP Certified</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">Compliant supply chains</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Truck className="w-6 h-6 text-cyan-400 mb-2" />
                <h4 className="text-sm font-bold text-white">Express Delivery</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">Pan-India logistics</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Building2 className="w-6 h-6 text-teal-300 mb-2" />
                <h4 className="text-sm font-bold text-white">Cold-Chain Storage</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">Strict temperature control</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Award className="w-6 h-6 text-amber-300 mb-2" />
                <h4 className="text-sm font-bold text-white">100% Genuine</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">Direct from top brands</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Us Section (Dynamic from DB / Admin Panel) */}
        <AboutSection settings={settings} onContactClick={() => setIsContactOpen(true)} />

        {/* 3. Our Partners Section (Dynamic from DB / Admin Panel) */}
        <PartnersSection partners={partners} />

        {/* 4. Testimonials Section with Owl Carousel (Dynamic from DB / Admin Panel) */}
        <TestimonialsSection testimonials={testimonials} />

        {/* 5. Why Choose Us / CTA Banner */}
        <CtaSection settings={settings} onContactClick={() => setIsContactOpen(true)} />
      </main>

      <Footer settings={settings} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        settings={settings}
      />
    </div>
  );
}
