import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { 
  Package, 
  Search, 
  Filter, 
  ChevronRight, 
  Loader2, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [inquireModalOpen, setInquireModalOpen] = useState(false);
  const [inquireProductName, setInquireProductName] = useState('');
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenInquire = (productName) => {
    setInquireProductName(productName);
    setInquireModalOpen(true);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, settRes] = await Promise.all([
        api.get('/products'),
        api.get('/site-settings')
      ]);
      setProducts(prodRes.data);
      setSettings(settRes.data);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter only active products
  const activeProducts = products.filter(p => p.is_active !== 0 && p.is_active !== false);

  // Extract unique categories
  const categories = ['All', ...new Set(activeProducts.map(p => p.category).filter(Boolean))];

  // Filtered by category and search term
  const filteredProducts = activeProducts.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = 
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Fallback image map
  const fallbackImages = {
    'Tablets & Capsules': 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80',
    'Injections': 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=600&q=80',
    'Inhalers': 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
    'Syrups & Suspensions': 'https://images.unsplash.com/photo-1550572017-ed21f6481a54?auto=format&fit=crop&w=600&q=80',
    'Drops': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    'Gels & Lotions': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    'Powders & Sachets': 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80',
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar settings={settings} onContactClick={() => setIsContactOpen(true)} />

      <main className="grow">
        {/* ================= 1. Full-width Hero Banner ================= */}
        <section className="relative overflow-hidden bg-[#00959e] text-white py-16 sm:py-24 lg:py-28">
          {/* Full-width Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transform transition-transform duration-1000"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1920&q=80')`
            }}
          />

          {/* Theme Teal & Cyan Overlay (#00959e / #00838f / #00a896) matching Home Page */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00838f]/95 via-[#00959e]/90 to-[#00a896]/92 backdrop-blur-[2px]"></div>
          
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute inset-0 bg-radial from-white/15 via-transparent to-transparent pointer-events-none"></div>

          {/* Content Container */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              
              {/* Breadcrumb Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold shadow-xs">
                <Link to="/" className="text-cyan-100 hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-cyan-200" />
                <span className="text-white font-bold">Products</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                Our Products
              </h1>

              {/* Subtitle */}
              <p className="text-cyan-50 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
                Explore our comprehensive range of high-quality pharmaceutical formulations, certified medical drugs, and healthcare consumables distributed across India.
              </p>

              {/* Quick Info Badges inside Banner */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-cyan-200" />
                  <span>WHO-GMP Certified</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white shadow-xs">
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>100% Genuine Batch Verified</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white shadow-xs">
                  <Package className="w-4 h-4 text-cyan-200" />
                  <span>Temperature Controlled Supply</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= 2. Controls & Product Grid Section ================= */}
        <section className="py-14 sm:py-20 bg-slate-50/70 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header + Search & Filter Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-200/80">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
                  Pharmaceutical Catalog
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mt-2 mb-2 rounded-full"></div>
                <p className="text-sm text-slate-500 font-medium">
                  Showing {filteredProducts.length} of {activeProducts.length} pharmaceutical formulations
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search products, forms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#d2edf0] rounded-full text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all shadow-xs"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-md shadow-teal-500/25'
                      : 'bg-white hover:bg-[#f3fbfc] text-slate-600 hover:text-teal-700 border border-[#d2edf0]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid View of Products */}
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
                <p className="text-sm font-semibold text-slate-500">Loading pharmaceutical catalog...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 p-8 space-y-3 max-w-lg mx-auto">
                <Package className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-slate-700">No products found</h3>
                <p className="text-xs text-slate-500">
                  Try adjusting your search query or selecting a different category.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  className="inline-block mt-2 px-5 py-2 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 hover:bg-teal-100 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-7">
                {filteredProducts.map((p) => {
                  const imgSrc = p.image_url || fallbackImages[p.name] || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80';

                  return (
                    <div
                      key={p.id}
                      className="group bg-white hover:bg-[#f3fbfc] rounded-3xl border border-[#d2edf0] hover:border-teal-400 p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5"
                    >
                      <div>
                        {/* Image Box */}
                        <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-slate-50 mb-4 border border-slate-100">
                          <img
                            src={imgSrc}
                            alt={p.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          {p.category && (
                            <span className="absolute top-2.5 left-2.5 text-[10px] font-bold bg-white/95 backdrop-blur-xs text-teal-700 px-2.5 py-1 rounded-full shadow-xs border border-teal-100">
                              {p.category}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-extrabold text-[#0a2540] group-hover:text-teal-700 leading-snug mb-2 transition-colors">
                          {p.name}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">
                          {p.description || 'Quality assured pharmaceutical formulation meeting clinical WHO-GMP packaging standards.'}
                        </p>
                      </div>

                      {/* Card Footer Buttons */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <button
                          onClick={() => setSelectedProduct(p)}
                          className="px-3.5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-teal-700 hover:bg-white transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                        
                        <button
                          onClick={() => handleOpenInquire(p.name)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-sm shadow-teal-500/20 hover:shadow-md transition-all cursor-pointer"
                        >
                          <span>Inquire</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </div>
        </section>

        {/* Product Details Modal */}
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
                  src={selectedProduct.image_url || fallbackImages[selectedProduct.name]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="inline-block px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase mb-2">
                {selectedProduct.category || 'Pharmaceutical Category'}
              </div>

              <h3 className="text-2xl font-extrabold text-[#0a2540] mb-2">{selectedProduct.name}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                {selectedProduct.description || 'High quality medicine manufactured and distributed under strict WHO-GMP compliance.'}
              </p>

              <div className="space-y-2 mb-6 p-4 rounded-2xl bg-[#f3fbfc] border border-[#d2edf0]">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Licensed and GDP compliant batch validation</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Pan-India cold chain and warehouse logistics</span>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const name = selectedProduct.name;
                    setSelectedProduct(null);
                    handleOpenInquire(name);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md cursor-pointer"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3. Bottom CTA Banner */}
        <CtaSection settings={settings} onContactClick={() => setIsContactOpen(true)} />
      </main>

      <Footer settings={settings} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        settings={settings}
      />

      <ContactModal
        isOpen={inquireModalOpen}
        onClose={() => setInquireModalOpen(false)}
        settings={settings}
        initialProduct={inquireProductName}
      />
    </div>
  );
}
