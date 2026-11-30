import React from 'react';
import { 
  UserCheck, 
  CalendarDays, 
  Pill, 
  TestTubes, 
  HeartPulse, 
  ArrowRight 
} from 'lucide-react';

export default function HelpSection({ onSelectService }) {
  const helpOptions = [
    {
      id: 'doctor',
      title: 'Find a Doctor',
      subtitle: 'Connect with our specialist doctors.',
      icon: UserCheck,
      iconBg: 'bg-[#e3f2fa]',
      iconColor: 'text-[#0284c7]',
      message: 'I would like to inquire about Find a Doctor: Please connect me with our specialist doctors.'
    },
    {
      id: 'appointment',
      title: 'Book Appointment',
      subtitle: 'Schedule an appointment easily.',
      icon: CalendarDays,
      iconBg: 'bg-[#e3f2fa]',
      iconColor: 'text-[#0284c7]',
      message: 'I would like to book an appointment: Please share doctor consultation schedules and available appointment slots.'
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy',
      subtitle: 'Wide range of medicines at your fingertips.',
      icon: Pill,
      iconBg: 'bg-[#e3f2fa]',
      iconColor: 'text-[#0284c7]',
      message: 'Pharmacy Inquiry: Please share information on medicine availability, wholesale supply, and pricing.'
    },
    {
      id: 'lab-tests',
      title: 'Lab Tests',
      subtitle: 'Accurate & reliable diagnostic tests.',
      icon: TestTubes,
      iconBg: 'bg-[#e3f2fa]',
      iconColor: 'text-[#0284c7]',
      message: 'Inquiry for Lab Tests: Please provide details on diagnostic tests, sample collection, and reporting.'
    },
    {
      id: 'health-packages',
      title: 'Health Packages',
      subtitle: 'Preventive health checkup packages.',
      icon: HeartPulse,
      iconBg: 'bg-[#e3f2fa]', 
      iconColor: 'text-[#0284c7]',
      message: 'Inquiry for Health Packages: Please share details, pricing, and coverage for preventive health checkup packages.'
    }
  ];

  return (
    <section className="relative z-20 -mt-10 sm:-mt-12 lg:-mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
      {/* Elevated White Floating Container (Matching Screenshot) */}
      <div className="bg-[#0093b5] rounded-3xl sm:rounded-[32px] p-6 sm:p-8 shadow-xl shadow-slate-200/70 border border-slate-100">
        
        {/* Section Heading */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#003859] tracking-tight text-center mb-6 sm:mb-8">
          How Can We Help You?
        </h2>

        {/* 5 Quick-Action Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4.5">
          {helpOptions.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                onClick={() => onSelectService && onSelectService(item)}
                className="group bg-[#f4f9fd] hover:bg-white rounded-2xl border border-[#dbeaf4] hover:border-teal-400 p-4 sm:p-4.5 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/10 hover:-translate-y-1 cursor-pointer text-left"
              >
                <div>
                  <div className="flex items-start gap-3">
                    {/* Left Icon in Soft Cyan/Blue Box */}
                    <div className={`w-11 h-11 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs`}>
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>

                    {/* Title & Subtitle */}
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#003859] group-hover:text-teal-700 transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-snug line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Arrow at bottom */}
                <div className="mt-3.5 pt-2 flex items-center text-[#003859] group-hover:text-teal-600 transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform stroke-[2.5]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
