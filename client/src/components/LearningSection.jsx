import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80';

export default function LearningSection({ classes = [], limit = 6 }) {
  const items = classes
    .filter((c) => c.is_active !== 0 && c.is_active !== false)
    .slice(0, limit);

  if (items.length === 0) return null;

  return (
    <section id="explore-learning" className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Classes & Training</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Explore Learning
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-2 mb-3 rounded-full"></div>
          <p className="text-base text-slate-600 font-medium">
            Professional healthcare classes and certification programs
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {items.map((c) => (
            <article
              key={c.id}
              className="group bg-white rounded-3xl border border-[#d2edf0] hover:border-teal-400 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5"
            >
              <Link to={`/explore-learning/${c.id}`} className="relative aspect-16/10 w-full overflow-hidden bg-slate-50 block">
                <img
                  src={c.image_url || FALLBACK_IMAGE}
                  alt={c.title}
                  onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </Link>

              <div className="p-5 sm:p-6 flex flex-col grow">
                {c.category && (
                  <span className="self-start text-[11px] font-bold uppercase tracking-wide bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-100 mb-3">
                    {c.category}
                  </span>
                )}
                <h3 className="text-lg font-extrabold text-[#0a2540] group-hover:text-teal-700 leading-snug mb-2 transition-colors line-clamp-2">
                  {c.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mb-5">
                  {c.short_description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    {c.duration && (
                      <>
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        {c.duration}
                      </>
                    )}
                  </span>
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

        {/* View All */}
        <div className="mt-14 text-center">
          <Link
            to="/explore-learning"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-lg shadow-teal-500/25 transition-all hover:shadow-xl hover:shadow-teal-500/35 text-sm"
          >
            <span>View All Classes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
