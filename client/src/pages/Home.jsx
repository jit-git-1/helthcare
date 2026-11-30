import React, { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HelpSection from '../components/HelpSection';
import ProductsSection from '../components/ProductsSection';
import StatsSection from '../components/StatsSection';
import PartnersSection from '../components/PartnersSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import LearningSection from '../components/LearningSection';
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
  const [banners, setBanners] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Inquiry Modal State
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedInquiryService, setSelectedInquiryService] = useState('');
  const [selectedInquiryMessage, setSelectedInquiryMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [settRes, prodRes, partRes, servRes, testRes, bannerRes, classRes] = await Promise.all([
        api.get('/site-settings'),
        api.get('/products'),
        api.get('/partners'),
        api.get('/services'),
        api.get('/testimonials'),
        // Banners are optional: if this fails the hero falls back to the default banner
        api.get('/hero-banners', { params: { active: 1 } }).catch(() => ({ data: [] })),
        // Classes are optional too: if this fails the Explore Learning section is simply hidden
        api.get('/classes', { params: { active: '1' } }).catch(() => ({ data: [] }))
      ]);

      setSettings(settRes.data);
      setProducts(prodRes.data);
      setPartners(partRes.data);
      setServices(servRes.data);
      setTestimonials(testRes.data);
      setBanners(Array.isArray(bannerRes.data) ? bannerRes.data : []);
      setClasses(Array.isArray(classRes.data) ? classRes.data : []);
    } catch (err) {
      console.error('Failed to load page data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Open general contact modal
  const handleGeneralContact = () => {
    setSelectedInquiryService('');
    setSelectedInquiryMessage('');
    setIsContactOpen(true);
  };

  // Open inquiry modal pre-filled with service from "How Can We Help You?" section
  const handleSelectHelpService = (item) => {
    setSelectedInquiryService(item.title);
    setSelectedInquiryMessage(item.message);
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    setSelectedInquiryService('');
    setSelectedInquiryMessage('');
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
      <Navbar settings={settings} onContactClick={handleGeneralContact} />
      
      <main className="grow">
        {/* 1. Hero Banner Slider */}
        <Hero settings={settings} banners={banners} />

        {/* 2. "How Can We Help You?" Quick-Action Services Section */}
        <HelpSection onSelectService={handleSelectHelpService} />

        {/* 3. About Us Story (swapped to precede Products) */}
        <AboutSection settings={settings} onContactClick={handleGeneralContact} />

        {/* 4. Our Partners Section */}
        <PartnersSection partners={partners} />

        {/* 5. Our Products Section (swapped with About Us) */}
        <ProductsSection products={products} />

        {/* 6. Animated Stats Counter Section */}
        <StatsSection />

        {/* 7. Healthcare Services */}
        <ServicesSection services={services} />

        {/* 8. Explore Learning (latest classes + View All) */}
        <LearningSection classes={classes} />

        {/* 7. Client & Doctor Testimonials Carousel */}
        <TestimonialsSection testimonials={testimonials} />

        {/* 8. Call to Action Banner */}
        <CtaSection settings={settings} onContactClick={handleGeneralContact} />
      </main>

      <Footer settings={settings} />

      {/* Inquiry & Contact Modal */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={handleCloseContact} 
        settings={settings}
        initialService={selectedInquiryService}
        initialMessage={selectedInquiryMessage}
      />
    </div>
  );
}
