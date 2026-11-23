import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, CheckCircle2, Mail, ArrowRight, Sparkles } from 'lucide-react';
import ContactModal from './ContactModal';

export default function ProductsSection({ products = [] }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [inquireModalOpen, setInquireModalOpen] = useState(false);
  const [inquireProductName, setInquireProductName] = useState('');

  // Fallback images if URL not loaded or empty
  const defaultImages = {
    'Tablets & Capsules': 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80',
    'Injections': 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=600&q=80',
    'Inhalers': 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
    'Syrups & Suspensions': 'https://images.unsplash.com/photo-1550572017-ed21f6481a54?auto=format&fit=crop&w=600&q=80',
    'Drops': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    'Gels & Lotions': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    'Powders & Sachets': 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80',
    'Ointments & Creams': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    'IV Infusions & Fluids': 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    'Nutraceuticals & Supplements': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
  };

  // Limit to only 10 products
  const activeProducts = products.filter(p => p.is_active !== 0 && p.is_active !== false);
  const displayedProducts = activeProducts.slice(0, 10);

  const handleOpenInquire = (productName) => {
    setInquireProductName(productName);
    setInquireModalOpen(true);
  };

  return (
    <section id="products" className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Our Products
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-2 mb-3 rounded-full"></div>
          <p className="text-base text-slate-600 font-medium">
            Wide Range of Quality Pharmaceutical Products & Medicines
          </p>
        </div>

        {/* Big Grid View of Products (Showing up to 10 products) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
          {displayedProducts.map((item) => {
            const imgSrc = item.image_url || defaultImages[item.name] || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80';
            
            return (
              <div
                key={item.id}
                className="group bg-white hover:bg-[#f3fbfc] rounded-3xl border border-[#d2edf0] hover:border-teal-400 p-4 sm:p-5 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div 
                    onClick={() => setSelectedProduct(item)}
                    className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-slate-50 mb-4 border border-slate-100 cursor-pointer"
                  >
                    <img
                      src={imgSrc}
                      alt={item.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {item.category && (
                      <span className="absolute top-2 left-2 text-[10px] font-bold bg-white/95 backdrop-blur-xs text-teal-700 px-2 py-0.5 rounded-full shadow-xs border border-teal-100">
                        {item.category}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 
                    onClick={() => setSelectedProduct(item)}
                    className="text-sm sm:text-base font-extrabold text-[#0a2540] group-hover:text-teal-700 leading-snug line-clamp-1 mb-1.5 cursor-pointer transition-colors"
                  >
                    {item.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                    {item.description || 'Quality assured pharmaceutical formulation meeting clinical standards.'}
                  </p>
                </div>

                {/* Visible "Inquire Now" Button */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <button
                    onClick={() => handleOpenInquire(item.name)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/20 hover:shadow-lg hover:shadow-teal-500/30 transition-all cursor-pointer text-xs active:scale-98"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Inquire Now</span>
                  </button>

                  <button
                    onClick={() => setSelectedProduct(item)}
                    className="w-full text-center text-[11px] font-semibold text-slate-400 hover:text-teal-600 transition-colors cursor-pointer py-0.5"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Products Button */}
        <div className="mt-14 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-lg shadow-teal-500/25 transition-all hover:shadow-xl hover:shadow-teal-500/35 active:scale-98 cursor-pointer text-sm"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Modal for product details */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
              
              <div className="aspect-16/10 rounded-2xl overflow-hidden mb-5 bg-slate-50 border border-slate-100">
                <img
                  src={selectedProduct.image_url || defaultImages[selectedProduct.name]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase mb-2 border border-teal-200">
                {selectedProduct.category || 'Pharmaceutical Category'}
              </div>

              <h3 className="text-2xl font-extrabold text-[#0a2540] mb-2">{selectedProduct.name}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {selectedProduct.description || 'High quality medicine manufactured and distributed under strict WHO-GMP compliance.'}
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const prodName = selectedProduct.name;
                    setSelectedProduct(null);
                    handleOpenInquire(prodName);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Inquire Now</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contact Popup Modal with Pre-filled Product Name */}
        <ContactModal
          isOpen={inquireModalOpen}
          onClose={() => setInquireModalOpen(false)}
          initialProduct={inquireProductName}
        />

      </div>
    </section>
  );
}
