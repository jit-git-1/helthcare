import React, { useState } from 'react';
import { Package, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function ProductsSection({ products = [] }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fallback images if URL not loaded or empty
  const defaultImages = {
    'Tablets & Capsules': 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=500&q=80',
    'Injections': 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=500&q=80',
    'Inhalers': 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=500&q=80',
    'Syrups & Suspensions': 'https://images.unsplash.com/photo-1550572017-ed21f6481a54?auto=format&fit=crop&w=500&q=80',
    'Drops': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80',
    'Gels & Lotions': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=80',
    'Powders & Sachets': 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=500&q=80',
  };

  return (
    <section id="products" className="py-16 sm:py-20 bg-slate-50/70 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Our Products
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-2 mb-3 rounded-full"></div>
          <p className="text-base text-slate-600 font-medium">
            Wide Range of Pharmaceutical Products
          </p>
        </div>

        {/* Product Cards Grid / Scroll */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 lg:gap-3">
          {products.map((item) => {
            const imgSrc = item.image_url || defaultImages[item.name] || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80';
            
            return (
              <div
                key={item.id}
                onClick={() => setSelectedProduct(item)}
                className="group cursor-pointer bg-[#f3fbfc] hover:bg-white rounded-2xl border border-[#d2edf0] hover:border-teal-400 p-2 sm:p-3 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-white/70 mb-3 border border-slate-100">
                  <img
                    src={imgSrc}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {item.category && (
                    <span className="absolute top-1.5 left-1.5 text-[9px] font-semibold bg-white/90 backdrop-blur-xs text-teal-700 px-1.5 py-0.5 rounded shadow-xs">
                      {item.category}
                    </span>
                  )}
                </div>

                {/* Name Banner */}
                <div className="bg-white/80 group-hover:bg-teal-50 rounded-lg py-2 px-1 text-center border border-slate-100/80 transition-colors">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-teal-700 leading-snug line-clamp-2">
                    {item.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Products Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              const el = document.getElementById('products');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/20 transition-all hover:shadow-lg hover:shadow-teal-500/30 active:scale-98 cursor-pointer"
          >
            <span>View All Products</span>
          </button>
        </div>

        {/* Modal for product details */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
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

              <div className="inline-block px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold uppercase mb-2">
                {selectedProduct.category || 'Pharmaceutical Category'}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedProduct.name}</h3>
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
                <a
                  href="#contact"
                  onClick={() => setSelectedProduct(null)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 shadow-md cursor-pointer"
                >
                  Inquire Now
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
