import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { CLASS_FALLBACK_IMAGE } from './ExploreLearning';
import {
  ChevronRight,
  Loader2,
  Clock,
  BarChart3,
  User,
  BookOpen,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

export default function ClassDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [related, setRelated] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      try {
        setLoading(true);
        setNotFound(false);
        const [classRes, allRes, settRes] = await Promise.all([
          api.get(`/classes/${id}`),
          api.get('/classes', { params: { active: '1' } }),
          api.get('/site-settings'),
        ]);
        const current = classRes.data;
        if (!current || current.is_active === 0 || current.is_active === false) {
          setNotFound(true);
        } else {
          setItem(current);
          setRelated(
            (allRes.data || [])
              .filter((c) => c.id !== current.id && c.category === current.category)
              .slice(0, 3)
          );
        }
        setSettings(settRes.data);
      } catch (err) {
        console.error('Failed to load class:', err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const meta = item
    ? [
        { icon: Clock, label: 'Duration', value: item.duration },
        { icon: BarChart3, label: 'Level', value: item.level },
        { icon: BookOpen, label: 'Lessons', value: item.lessons_count ? `${item.lessons_count} Lessons` : null },
        { icon: User, label: 'Instructor', value: item.instructor },
      ].filter((m) => m.value)
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar settings={settings} onContactClick={() => setIsContactOpen(true)} />

      <main className="grow bg-slate-50/70">
        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
            <p className="text-sm font-semibold text-slate-500">Loading class...</p>
          </div>
        ) : notFound ? (
          <div className="py-32 text-center px-4 space-y-4">
            <h1 className="text-2xl font-extrabold text-[#0a2540]">Class not found</h1>
            <p className="text-sm text-slate-500">This class may have been removed or is not available.</p>
            <Link
              to="/explore-learning"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-teal-50 text-teal-700 hover:bg-teal-100"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Explore Learning
            </Link>
          </div>
        ) : (
          <>
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 flex-wrap">
                <Link to="/" className="hover:text-teal-700">Home</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link to="/explore-learning" className="hover:text-teal-700">Explore Learning</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-700 line-clamp-1">{item.title}</span>
              </nav>

              <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
                {/* Main content */}
                <div className="lg:col-span-3 space-y-6">
                  <div className="aspect-16/9 rounded-3xl overflow-hidden bg-slate-100 border border-slate-100 shadow-sm">
                    <img
                      src={item.image_url || CLASS_FALLBACK_IMAGE}
                      alt={item.title}
                      onError={(e) => { e.currentTarget.src = CLASS_FALLBACK_IMAGE; }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    {item.category && (
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wide bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-100 mb-3">
                        {item.category}
                      </span>
                    )}
                    <h1 className="text-2xl sm:text-4xl font-black text-[#0a2540] tracking-tight leading-tight mb-4">
                      {item.title}
                    </h1>
                    {item.short_description && (
                      <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                        {item.short_description}
                      </p>
                    )}
                    <div className="bg-white rounded-3xl border border-[#d2edf0] p-6 sm:p-8">
                      <h2 className="text-lg font-extrabold text-[#0a2540] mb-3">About this class</h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                        {item.description || item.short_description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <aside className="lg:col-span-2">
                  <div className="lg:sticky lg:top-28 bg-white rounded-3xl border border-[#d2edf0] p-6 sm:p-7 shadow-sm space-y-5">
                    <h2 className="text-base font-extrabold text-[#0a2540]">Class Details</h2>
                    <ul className="space-y-4">
                      {meta.map(({ icon: Icon, label, value }) => (
                        <li key={label} className="flex items-start gap-3">
                          <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
                            <p className="text-sm font-semibold text-slate-700">{value}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => setIsContactOpen(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md cursor-pointer"
                    >
                      Enquire About This Class <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to="/explore-learning"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
                    >
                      <ArrowLeft className="w-4 h-4" /> All Classes
                    </Link>
                  </div>
                </aside>
              </div>
            </section>

            {related.length > 0 && (
              <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a2540] mb-6">More in {item.category}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {related.map((c) => (
                    <Link
                      key={c.id}
                      to={`/explore-learning/${c.id}`}
                      className="group bg-white rounded-3xl border border-[#d2edf0] hover:border-teal-400 overflow-hidden transition-all hover:shadow-lg"
                    >
                      <div className="aspect-16/10 overflow-hidden bg-slate-50">
                        <img
                          src={c.image_url || CLASS_FALLBACK_IMAGE}
                          alt={c.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-base font-extrabold text-[#0a2540] group-hover:text-teal-700 line-clamp-2">{c.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{c.short_description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <Footer settings={settings} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        settings={settings}
        initialService={item ? item.title : ''}
        initialMessage={item ? `I am interested in the class "${item.title}". Please share schedule, fees and enrollment details.` : ''}
      />
    </div>
  );
}
