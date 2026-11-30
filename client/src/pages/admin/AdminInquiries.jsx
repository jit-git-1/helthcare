import React, { useState, useEffect } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import { Mail, Phone, Building, Trash2, CheckCircle2, Clock, Inbox, AlertCircle } from 'lucide-react';

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      setLoading(true);
      const res = await api.get('/inquiries');
      setInquiries(res.data);
    } catch (err) {
      console.error('Failed to load inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/inquiries/${id}`, { status });
      toastr.success(`Inquiry marked as ${status}`);
      loadInquiries();
    } catch (err) {
      swal.error('Update Failed', err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    const inquiry = inquiries.find((i) => i.id === id);
    const confirmed = await swal.confirm(
      'Delete Inquiry?',
      `Are you sure you want to delete inquiry from "${inquiry?.name || 'this contact'}"? This action cannot be undone.`,
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/inquiries/${id}`);
      toastr.success('Inquiry deleted successfully');
      loadInquiries();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Customer & Business Inquiries</h2>
        <p className="text-sm text-slate-500">
          Messages submitted by pharmacies, hospitals, and clinics from the website contact form.
        </p>
      </div>

      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Inquiries List */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Loading inquiries...</div>
        ) : inquiries.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Inbox className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-700">No Inquiries Yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              When a visitor or prospective client fills out the "Contact Us" form on the public homepage, their request will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {inquiries.map((inq) => (
              <div key={inq.id} className="p-6 hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <h4 className="text-base font-bold text-slate-900">{inq.name}</h4>
                    <span className="text-xs text-slate-400">
                      {new Date(inq.created_at).toLocaleDateString()} at {new Date(inq.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Mail className="w-3.5 h-3.5 text-teal-600" />
                      <a href={`mailto:${inq.email}`} className="hover:underline">{inq.email}</a>
                    </span>
                    {inq.phone && (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Phone className="w-3.5 h-3.5 text-teal-600" />
                        <a href={`tel:${inq.phone}`} className="hover:underline">{inq.phone}</a>
                      </span>
                    )}
                    {inq.company && (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Building className="w-3.5 h-3.5 text-slate-400" />
                        <span>{inq.company}</span>
                      </span>
                    )}
                  </div>

                  {inq.message && (
                    <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-normal leading-relaxed border border-slate-100">
                      "{inq.message}"
                    </div>
                  )}
                </div>

                {/* Status Switcher & Delete */}
                <div className="flex items-center gap-3 shrink-0">
                  <select
                    value={inq.status}
                    onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                    className={`text-xs font-bold rounded-xl px-3 py-2 border cursor-pointer focus:outline-none ${
                      inq.status === 'resolved' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                        : inq.status === 'contacted'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    <option value="new">Status: New</option>
                    <option value="contacted">Status: Contacted</option>
                    <option value="resolved">Status: Resolved</option>
                  </select>

                  <button
                    onClick={() => handleDelete(inq.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
