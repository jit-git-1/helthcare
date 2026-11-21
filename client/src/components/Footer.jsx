import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer({ settings }) {
  const companyName = settings?.company_name || 'EDUNEXTG HEALTHCARE PVT. LTD.';
  const email = settings?.contact_email || 'info@edunextghealthcare.com';
  const phone = settings?.contact_phone || '+91 98765 43210';
  const address = settings?.address || '123 Healthcare Boulevard, Medical Tech Park, Kolkata, WB, India';

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white font-bold">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-white text-base tracking-tight">
                {companyName}
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Leading pharmaceutical distribution network ensuring timely and reliable supply of genuine healthcare products nationwide.
            </p>
            <div className="flex items-center gap-2 text-teal-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>WHO-GDP Certified Logistics</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link to="/" className="hover:text-teal-400 transition-colors">Home</Link></li>
              <li><Link to="/about-us" className="hover:text-teal-400 transition-colors">About Us</Link></li>
              <li><a href="/#products" className="hover:text-teal-400 transition-colors">Our Products</a></li>
              <li><a href="/#partners" className="hover:text-teal-400 transition-colors">Our Partners</a></li>
              <li><a href="/#services" className="hover:text-teal-400 transition-colors">Services</a></li>
              <li><Link to="/contact-us" className="hover:text-teal-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Categories</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>Tablets & Capsules</li>
              <li>Injectables & Vials</li>
              <li>Respiratory Inhalers</li>
              <li>Syrups & Suspensions</li>
              <li>Ophthalmic & ENT Drops</li>
              <li>Gels & Topical Lotions</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Head Office</h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="text-slate-400">{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-slate-300">{phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-slate-300">{email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {companyName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin" className="text-teal-400 hover:text-teal-300 font-medium">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
