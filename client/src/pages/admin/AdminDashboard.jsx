import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { 
  Package, 
  Handshake, 
  Wrench, 
  MessageSquareQuote,
  Inbox, 
  ArrowUpRight, 
  CheckCircle, 
  Clock, 
  Settings,
  TrendingUp,
  Sparkles
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    partners: 0,
    services: 0,
    testimonials: 0,
    inquiries: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodRes, partRes, servRes, testRes, inqRes, settRes] = await Promise.all([
        api.get('/products'),
        api.get('/partners'),
        api.get('/services'),
        api.get('/testimonials'),
        api.get('/inquiries'),
        api.get('/site-settings')
      ]);

      setStats({
        products: prodRes.data.length,
        partners: partRes.data.length,
        services: servRes.data.length,
        testimonials: testRes.data.length,
        inquiries: inqRes.data.length
      });
      setRecentInquiries(inqRes.data.slice(0, 5));
      setSettings(settRes.data);
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-cyan-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-teal-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Admin Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome to Healthcare Manager
          </h1>
          <p className="text-teal-100 text-sm sm:text-base mt-2 leading-relaxed">
            Manage your public landing page, pharmaceutical catalog, verified partner list, and incoming business inquiries in real-time.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Products</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{stats.products}</h3>
            <Link to="/admin/products" className="text-xs font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 mt-2">
              <span>Catalog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Partners</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{stats.partners}</h3>
            <Link to="/admin/partners" className="text-xs font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 mt-2">
              <span>Brands</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
            <Handshake className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Services</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{stats.services}</h3>
            <Link to="/admin/services" className="text-xs font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 mt-2">
              <span>Services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Wrench className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Testimonials</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{stats.testimonials}</h3>
            <Link to="/admin/testimonials" className="text-xs font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 mt-2">
              <span>Reviews</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <MessageSquareQuote className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Inquiries</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{stats.inquiries}</h3>
            <Link to="/admin/inquiries" className="text-xs font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 mt-2">
              <span>Inbox</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Inbox className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Two Column Layout: Quick Actions & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Quick Content Shortcuts */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-lg font-bold text-slate-800">Quick Actions</h3>
          
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <Link
              to="/admin/settings"
              className="flex items-center justify-between p-3.5 rounded-xl hover:bg-slate-50 border border-slate-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                  <Settings className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Edit Hero Banner & Text</p>
                  <p className="text-xs text-slate-500">Change headline, subtitle, buttons</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link
              to="/admin/products"
              className="flex items-center justify-between p-3.5 rounded-xl hover:bg-slate-50 border border-slate-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Add New Medicine Category</p>
                  <p className="text-xs text-slate-500">Tablets, Injections, Inhalers, etc.</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link
              to="/admin/partners"
              className="flex items-center justify-between p-3.5 rounded-xl hover:bg-slate-50 border border-slate-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Handshake className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Update Healthcare Partners</p>
                  <p className="text-xs text-slate-500">Cipla, Sun Pharma, Mankind, Zydus</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Recent Customer Inquiries</h3>
            <Link to="/admin/inquiries" className="text-xs font-semibold text-teal-600 hover:text-teal-700">
              View all ({stats.inquiries})
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            {recentInquiries.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No inquiries submitted yet. When visitors fill the "Contact Us" form on the homepage, inquiries will appear here.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentInquiries.map((inq) => (
                  <div key={inq.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">{inq.name}</h4>
                      <p className="text-xs text-slate-500">{inq.email} • {inq.company || 'Individual'}</p>
                      {inq.message && (
                        <p className="text-xs text-slate-600 line-clamp-1 mt-1 font-normal">
                          "{inq.message}"
                        </p>
                      )}
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ${
                      inq.status === 'resolved' 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : inq.status === 'contacted'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {inq.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
