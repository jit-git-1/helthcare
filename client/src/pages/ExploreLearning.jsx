import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import {
  GraduationCap,
  Search,
  ChevronRight,
  Loader2,
  BookOpen,
  Clock,
  Award,
  ArrowRight,
} from 'lucide-react';

export const CLASS_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80';

export default function ExploreLearning() {
  const [classes, setClasses] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      try {
        setLoading(true);
        const [classRes, settRes] = await Promise.all([
          api.get('/classes', { params: { active: '1' } }),
          api.get('/site-settings'),
        ]);
        setClasses(Array.isArray(classRes.data) ? classRes.data : []);
        setSettings(settRes.data);
      } catch (err) {
        console.error('Failed to load classes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categories = ['All', ...new Set(classes.map((c) => c.category).filter(Boolean))];

  const q = searchQuery.toLowerCase();
  const filteredClasses = classes.filter((c) => {
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch =
      c.title?.toLowerCase().includes(q) ||
      c.short_description?.toLowerCase().includes(q) ||
      c.category?.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar settings={settings} onContactClick={() => setIsContactOpen(true)} />

      <main className="grow">
        {/* ================= Hero Banner ================= */}
        <section className="relative overflow-hidden bg-[#00959e] text-white py-16 sm:py-24 lg:py-28">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1920&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00838f]/95 via-[#00959e]/90 to-[#00a896]/92 backdrop-blur-[2px]"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold shadow-xs">
                <Link to="/" className="text-cyan-100 hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-cyan-200" />
                <span className="text-white font-bold">Explore Learning</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                Explore Learning
              </h1>

              <p className="text-cyan-50 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
                Professional healthcare classes and certification programs — from pharmaceutical care and
                emergency response to hospital operations and lab quality systems.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white">
                  <GraduationCap className="w-4 h-4 text-cyan-200" />
                  <span>Expert Medical Faculty</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white">
                  <Award className="w-4 h-4 text-cyan-200" />
                  <span>Industry-Relevant Curriculum</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= Controls & Grid ================= */}
        <section className="py-14 sm:py-20 bg-slate-50/70 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-200/80">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
                  All Classes
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mt-2 mb-2 rounded-full"></div>
                <p className="text-sm text-slate-500 font-medium">
                  Showing {filteredClasses.length} of {classes.length} classes
                </p>
              </div>

              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search classes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#d2edf0] rounded-full text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all shadow-xs"
                />
              </div>
            </div>

            {/* Category pills */}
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

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
                <p className="text-sm font-semibold text-slate-500">Loading classes...</p>
              </div>
            ) : filteredClasses.length === 0 ? (
              <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 p-8 space-y-3 max-w-lg mx-auto">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-slate-700">No classes found</h3>
                <p className="text-xs text-slate-500">Try a different search or category.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  className="inline-block mt-2 px-5 py-2 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 hover:bg-teal-100 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {filteredClasses.map((c) => (
                  <article
                    key={c.id}
                    className="group bg-white rounded-3xl border border-[#d2edf0] hover:border-teal-400 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5"
                  >
                    {/* Image */}
                    <Link to={`/explore-learning/${c.id}`} className="relative aspect-16/10 w-full overflow-hidden bg-slate-50 block">
                      <img
                        src={c.image_url || CLASS_FALLBACK_IMAGE}
                        alt={c.title}
                        onError={(e) => { e.currentTarget.src = CLASS_FALLBACK_IMAGE; }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </Link>

                    <div className="p-5 sm:p-6 flex flex-col grow">
                      {/* Category name */}
                      {c.category && (
                        <span className="self-start text-[11px] font-bold uppercase tracking-wide bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-100 mb-3">
                          {c.category}
                        </span>
                      )}

                      {/* Title */}
                      <h3 className="text-lg font-extrabold text-[#0a2540] group-hover:text-teal-700 leading-snug mb-2 transition-colors line-clamp-2">
                        {c.title}
                      </h3>

                      {/* Short description */}
                      <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mb-5">
                        {c.short_description}
                      </p>

                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          {c.duration}
                        </span>

                        {/* Read more */}
                        <Link
                          to={`/explore-learning/${c.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-sm shadow-teal-500/20 hover:shadow-md transition-all"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <CtaSection settings={settings} onContactClick={() => setIsContactOpen(true)} />
      </main>

      <Footer settings={settings} />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} settings={settings} />
    </div>
  );
}
