import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Building2 } from 'lucide-react';
import ContactModal from './ContactModal';

export default function Navbar({ settings, onContactClick }) {
  const [internalModalOpen, setInternalModalOpen] = useState(false);
  const companyName = settings?.company_name || 'EDUNEXTG HEALTHCARE PVT. LTD.';
  const location = useLocation();
  const isProductPage = location.pathname === '/products';
  const isAboutPage = location.pathname === '/about-us' || location.pathname === '/about';
  const isContactPage = location.pathname === '/contact-us' || location.pathname === '/contact';
  const isLearningPage = location.pathname.startsWith('/explore-learning');

  const handleOpenContact = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      setInternalModalOpen(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo & Company Name */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold tracking-wider text-teal-600 uppercase block">Healthcare Logistics</span>
                <span className="font-extrabold text-slate-800 text-sm sm:text-base tracking-tight leading-tight block">
                  {companyName}
                </span>
              </div>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              <Link 
                to="/" 
                className={`text-sm font-semibold transition-colors ${
                  !isAboutPage && !isContactPage && !isProductPage && !isLearningPage ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                Home
              </Link>

              <Link 
                to="/about-us" 
                className={`text-sm font-semibold transition-colors ${
                  isAboutPage 
                    ? 'text-teal-600 pb-1 border-b-2 border-teal-600' 
                    : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                About Us
              </Link>

              <Link 
                to="/products" 
                className={`text-sm font-semibold transition-colors ${
                  isProductPage 
                    ? 'text-teal-600 pb-1 border-b-2 border-teal-600' 
                    : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                Products
              </Link>

              <a 
                href="/#services" 
                className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
              >
                Services
              </a>

              <Link 
                to="/explore-learning" 
                className={`text-sm font-semibold transition-colors ${
                  isLearningPage 
                    ? 'text-teal-600 pb-1 border-b-2 border-teal-600' 
                    : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                Explore Learning
              </Link>

              <Link 
                to="/contact-us"
                className={`text-sm font-semibold transition-colors ${
                  isContactPage 
                    ? 'text-teal-600 pb-1 border-b-2 border-teal-600' 
                    : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                Contact Us
              </Link>
            </nav>

            {/* "Contact With Us" Button (Opens popup modal) */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleOpenContact}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/25 transition-all hover:shadow-lg hover:shadow-teal-500/35 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Contact With Us</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Internal Modal if parent does not control one */}
      <ContactModal 
        isOpen={internalModalOpen} 
        onClose={() => setInternalModalOpen(false)} 
        settings={settings}
      />
    </>
  );
}
