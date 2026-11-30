import React, { useState, useEffect } from 'react';
import api from '../api';
import { toastr } from '../utils/notify';
import { PHONE_PATTERN, PHONE_ERROR, sanitizePhone, isValidPhone } from '../utils/phone';
import { Mail, Phone, Building, User, Send, CheckCircle2, AlertCircle, X, Sparkles, Package, HelpCircle } from 'lucide-react';

export default function ContactModal({ 
  isOpen, 
  onClose, 
  settings, 
  initialProduct = '', 
  initialService = '',
  initialMessage = '' 
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialService) {
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: initialMessage || `Inquiry regarding ${initialService}: Please provide consultation details and assistance.`
        });
      } else if (initialProduct) {
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: initialMessage || `Inquiry for ${initialProduct}: Please share bulk pricing, minimum order quantities, and batch availability.`
        });
      } else {
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: ''
        });
      }
      setError('');
      setSuccess(false);
    }
  }, [isOpen, initialProduct, initialService, initialMessage]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidPhone(formData.phone)) {
      setError(PHONE_ERROR);
      toastr.warning(PHONE_ERROR);
      return;
    }
    setSubmitting(true);
    setError('');

    try {
      await api.post('/inquiries', formData);
      setSuccess(true);
      toastr.success('Inquiry submitted successfully! Our team will contact you shortly.');
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 3000);
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to submit inquiry. Please try again.';
      setError(errMsg);
      toastr.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#d2edf0] relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Glow */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-teal-500 via-[#00959e] to-cyan-500"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-base transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6 pt-2">
          {initialService ? (
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold shadow-xs mb-2">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Service Inquiry: {initialService}</span>
            </div>
          ) : initialProduct ? (
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold shadow-xs mb-2">
              <Package className="w-3.5 h-3.5 text-teal-600" />
              <span>Product Inquiry: {initialProduct}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Fast Response</span>
            </div>
          )}

          <h3 className="text-2xl font-extrabold text-[#0a2540] tracking-tight">
            {initialService 
              ? `Inquire: ${initialService}` 
              : initialProduct 
              ? `Inquire About ${initialProduct}` 
              : 'Contact With Us'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            {initialService
              ? `Send your inquiry regarding ${initialService}. Our healthcare team will reach out to you promptly.`
              : initialProduct 
              ? 'Send your inquiry for this medicine. Our pharmaceutical distribution team will reply with wholesale quotes.' 
              : 'Fill out the details below. Our healthcare distribution team will reach out to you promptly.'}
          </p>
        </div>

        {success ? (
          <div className="p-8 bg-[#f3fbfc] border border-[#d2edf0] rounded-2xl text-center space-y-3 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-extrabold text-[#0a2540]">Inquiry Submitted!</h4>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
              Your inquiry has been successfully sent to our team. We will review and contact you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Your Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="doctor@hospital.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    pattern={PHONE_PATTERN}
                    title={PHONE_ERROR}
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: sanitizePhone(e.target.value) })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Pharmacy / Hospital / Clinic Name (Optional)
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="e.g. Apollo Pharmacy, City Care Clinic"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Inquiry Message / Requirements *
              </label>
              <textarea
                rows="3"
                required
                placeholder="Mention specific requirements, quantity, delivery location..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all text-slate-800 resize-none leading-relaxed"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full font-bold text-white bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/25 transition-all hover:shadow-lg hover:shadow-teal-500/35 active:scale-98 cursor-pointer disabled:opacity-50 text-sm"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
