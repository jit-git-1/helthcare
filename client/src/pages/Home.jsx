import React, { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductsSection from '../components/ProductsSection';
import PartnersSection from '../components/PartnersSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [settings, setSettings] = useState(null);
  const [products, setProducts] = useState([]);
  const [partners, setPartners] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [settRes, prodRes, partRes, servRes, testRes] = await Promise.all([
        api.get('/site-settings'),
        api.get('/products'),
        api.get('/partners'),
        api.get('/services'),
        api.get('/testimonials')
      ]);

      setSettings(settRes.data);
      setProducts(prodRes.data);
      setPartners(partRes.data);
      setServices(servRes.data);
      setTestimonials(testRes.data);
    } catch (err) {
      console.error('Failed to load page data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading Healthcare Portal...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar settings={settings} onContactClick={() => setIsContactOpen(true)} />
      
      <main className="grow">
        <Hero settings={settings} />
        <ProductsSection products={products} />
        <PartnersSection partners={partners} />
        <AboutSection settings={settings} onContactClick={() => setIsContactOpen(true)} />
        <ServicesSection services={services} />
        <TestimonialsSection testimonials={testimonials} />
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
