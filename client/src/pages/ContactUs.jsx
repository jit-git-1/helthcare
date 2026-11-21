import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Building2,
  Globe,
  Share2
} from 'lucide-react';

export default function ContactUs() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/site-settings');
      setSettings(res.data);
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await api.post('/inquiries', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitting(true);

    try {
      await api.post('/newsletter', { email: newsletterEmail });
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 4000);
    } catch (err) {
      console.error('Newsletter error:', err);
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  const phone = settings?.contact_phone || '(+91) 98765 43210';
  const email = settings?.contact_email || 'info@edunextghealthcare.com';
  const address = settings?.address || '123 Healthcare Boulevard, Medical Tech Park, Kolkata, WB, India';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar settings={settings} />

      <main className="grow">
        
        {/* ================= 1. Top Hero Section with Arch Picture ================= */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#0d2f35] via-[#103d45] to-[#0a232b] text-white py-14 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold">
                  <Link to="/" className="hover:text-white transition-colors">Home</Link>
                  <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-white">Contact Us</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Contact Us
                </h1>

                <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
                  Have questions about medicine distribution, bulk pharmacy supplies, or specialized cold-chain logistics? Our experienced healthcare supply team is here to assist you.
                </p>
              </div>

              {/* Right Column: Distinctive Arched Picture Frame */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-64 sm:w-72 lg:w-80 h-80 sm:h-96 rounded-t-full rounded-b-3xl overflow-hidden border-4 border-teal-500/30 shadow-2xl shadow-teal-950/50 bg-[#0d282e]">
                  <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
                    alt="Healthcare Logistics Facility"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a232b]/60 via-transparent to-transparent"></div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= 2. Contact Information Cards ================= */}
        <section className="py-14 sm:py-16 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
                Contact Information
              </h2>
              <div className="w-14 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mt-2 mb-3 rounded-full"></div>
              <p className="text-slate-500 text-sm sm:text-base">
                Get in touch with our customer service, billing, and regional pharmaceutical dispatch departments.
              </p>
            </div>

            {/* 3 Info Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Phone Card */}
              <div className="p-6 rounded-2xl bg-[#f8fcfd] border border-[#d5eff1] hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#103d45] text-teal-300 flex items-center justify-center shrink-0 shadow-md">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800">{phone}</h4>
                  <p className="text-xs text-slate-400 mt-1">Direct Helpline & WhatsApp</p>
                  <p className="text-[11px] text-teal-600 font-semibold mt-0.5">Mon - Sat: 9:00 AM - 8:00 PM</p>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-6 rounded-2xl bg-[#f8fcfd] border border-[#d5eff1] hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#103d45] text-teal-300 flex items-center justify-center shrink-0 shadow-md">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800">{email}</h4>
                  <p className="text-xs text-slate-400 mt-1">Official Inquiries & Support</p>
                  <p className="text-[11px] text-teal-600 font-semibold mt-0.5">24/7 Response Desk</p>
                </div>
              </div>

              {/* Address Card */}
              <div className="p-6 rounded-2xl bg-[#f8fcfd] border border-[#d5eff1] hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#103d45] text-teal-300 flex items-center justify-center shrink-0 shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-800 leading-snug">{address}</h4>
                  <p className="text-xs text-slate-400 mt-1">Central Warehouse & HQ</p>
                  <p className="text-[11px] text-teal-600 font-semibold mt-0.5">West Bengal, India</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= 3. Middle Two-Column Section: Form + Map & Socials ================= */}
        <section className="py-14 sm:py-20 bg-slate-50/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              
              {/* Left Column: "Get In Touch !" Dark Gradient Card */}
              <div className="lg:col-span-6 bg-gradient-to-b from-[#13424a] via-[#0d343b] to-[#092227] text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-teal-500/20">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Get In Touch !
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-2 mb-8 leading-relaxed">
                  Send your medicine distribution requirements or partnership request. Our representatives will get back to you promptly.
                </p>

                {success && (
                  <div className="mb-6 p-4 bg-teal-500/20 border border-teal-400/40 rounded-2xl text-teal-200 text-sm flex items-center gap-3 animate-in fade-in">
                    <CheckCircle2 className="w-5 h-5 text-teal-300 shrink-0" />
                    <span>Thank you! Your message has been sent successfully. We will contact you soon.</span>
                  </div>
                )}

                {error && (
                  <div className="mb-6 p-4 bg-red-500/20 border border-red-400/40 rounded-2xl text-red-200 text-sm flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-300 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {/* Email Field */}
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-3.5 bg-[#0a2328] border border-teal-600/30 rounded-full text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors shadow-inner"
                    />
                  </div>

                  {/* Name Field */}
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-3.5 bg-[#0a2328] border border-teal-600/30 rounded-full text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors shadow-inner"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number (Optional)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-3.5 bg-[#0a2328] border border-teal-600/30 rounded-full text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors shadow-inner"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <textarea
                      rows="4"
                      required
                      placeholder="Message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-4 bg-[#0a2328] border border-teal-600/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors shadow-inner resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-8 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 shadow-lg shadow-teal-500/30 transition-all hover:scale-102 active:scale-98 cursor-pointer disabled:opacity-50 text-sm"
                    >
                      {submitting ? 'Sending...' : 'Submit Button'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Column: Our Location & Social Media */}
              <div className="lg:col-span-6 space-y-8">
                
                {/* Location Heading & Map */}
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0a2540] tracking-tight">
                    Our Location
                  </h3>
                  <p className="text-slate-500 text-sm mt-1 mb-5">
                    Centrally positioned near state highways and cold-chain hubs to serve hospitals and retailers across the region.
                  </p>

                  {/* Interactive Map Box */}
                  <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-md bg-white">
                    <iframe
                      title="Company Location Map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.21689648935!2d88.26495125439975!3d22.53556493749439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908f667%3A0x43e330e68f6c2cbc!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                      width="100%"
                      height="280"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full"
                    ></iframe>
                  </div>
                </div>

                {/* Social Media */}
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-[#0a2540] mb-4">
                    Social Media
                  </h4>
                  <div className="flex items-center gap-3">
                    {/* Facebook */}
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="w-11 h-11 rounded-full bg-[#103d45] hover:bg-teal-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                    >
                      <span className="font-black text-sm">f</span>
                    </a>

                    {/* Twitter/X */}
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Twitter"
                      className="w-11 h-11 rounded-full bg-[#103d45] hover:bg-teal-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                    >
                      <span className="font-black text-sm">𝕏</span>
                    </a>

                    {/* YouTube */}
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="YouTube"
                      className="w-11 h-11 rounded-full bg-[#103d45] hover:bg-teal-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                    >
                      <span className="font-bold text-xs">▶</span>
                    </a>

                    {/* LinkedIn / Globe */}
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="w-11 h-11 rounded-full bg-[#103d45] hover:bg-teal-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                    >
                      <span className="font-black text-sm">in</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* ================= 4. Bottom Newsletter Section ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12 sm:my-16">
          <div className="bg-gradient-to-r from-[#0d2f35] via-[#103d45] to-[#092227] text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-teal-500/20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              
              {/* Left Side: Newsletter text */}
              <div className="max-w-xl text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                  Our Newsletters
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Subscribe to our healthcare distribution bulletin for regulatory updates, critical drug alerts, and wholesale price catalogs.
                </p>
              </div>

              {/* Right Side: Pill Input with Submit Button */}
              <div className="w-full lg:w-auto shrink-0">
                {newsletterSuccess ? (
                  <div className="px-6 py-3 rounded-full bg-teal-500/20 border border-teal-400 text-teal-200 text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-teal-300" />
                    <span>Subscribed successfully!</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex items-center bg-white rounded-full p-1.5 shadow-lg max-w-md w-full mx-auto">
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="px-5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none w-full bg-transparent"
                    />
                    <button
                      type="submit"
                      disabled={newsletterSubmitting}
                      className="px-6 py-2.5 rounded-full font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md transition-all shrink-0 cursor-pointer text-xs sm:text-sm disabled:opacity-50"
                    >
                      {newsletterSubmitting ? '...' : 'Submit Button'}
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer settings={settings} />
    </div>
  );
}
