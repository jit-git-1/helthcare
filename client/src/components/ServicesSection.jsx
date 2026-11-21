import React, { useState } from 'react';
import { 
  Truck, 
  Building2, 
  Boxes, 
  Clock, 
  HeartHandshake, 
  Package, 
  Activity, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function ServicesSection({ services = [] }) {
  const [selectedService, setSelectedService] = useState(null);

  // Map icon names to Lucide icon components
  const iconMap = {
    'Truck': Truck,
    'Building2': Building2,
    'Boxes': Boxes,
    'Clock': Clock,
    'HeartHandshake': HeartHandshake,
    'Package': Package,
    'Activity': Activity,
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-gradient-to-b from-white via-cyan-50/30 to-white relative overflow-hidden">
      
      {/* Background medical grid pattern */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-radial from-teal-400/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-2 mb-3 rounded-full"></div>
          <p className="text-base text-slate-600 font-medium">
            Comprehensive Distribution Services
          </p>
        </div>

        {/* Services Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon_name] || Package;

            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group cursor-pointer bg-white hover:bg-gradient-to-b hover:from-white hover:to-teal-50/50 rounded-2xl border border-slate-200/90 hover:border-teal-400 p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5"
              >
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-teal-50 group-hover:bg-teal-500 text-teal-600 group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-sm mb-4">
                  <IconComponent className="w-8 h-8 stroke-[1.75]" />
                </div>

                {/* Service Title */}
                <h3 className="text-sm sm:text-base font-extrabold text-slate-800 group-hover:text-teal-700 leading-snug mb-2">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {service.description || 'Reliable distribution services tailored for modern healthcare institutions.'}
                </p>
              </div>
            );
          })}
        </div>

        {/* Learn More Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              if (services.length > 0) setSelectedService(services[0]);
            }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 shadow-md shadow-teal-500/20 transition-all hover:shadow-lg hover:shadow-teal-500/30 active:scale-98 cursor-pointer"
          >
            <span>Learn More</span>
          </button>
        </div>

        {/* Service Details Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-lg cursor-pointer"
              >
                ✕
              </button>

              <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-5">
                {React.createElement(iconMap[selectedService.icon_name] || Package, {
                  className: 'w-8 h-8 stroke-[2]'
                })}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">{selectedService.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {selectedService.description}
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-teal-600" />
                  <span>Licensed and GDP compliant operations</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle className="w-4 h-4 text-teal-600" />
                  <span>Integrated real-time tracking</span>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 shadow-md cursor-pointer"
                >
                  Request Service
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
