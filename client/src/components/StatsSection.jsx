import React, { useState, useEffect, useRef } from 'react';
import { 
  Award, 
  Stethoscope, 
  HeartPulse, 
  Users, 
  Hospital 
} from 'lucide-react';

// Single counter item with smooth ease-out count-up animation
function StatCounterItem({ icon: Icon, target, suffix = '+', label, isVisible, showDivider = true }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let startTimestamp = null;
    let animationFrameId;
    const duration = 2000; // 2 seconds

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, target]);

  return (
    <div className={`relative flex items-center gap-3.5 sm:gap-4 py-3 sm:py-4 px-2 sm:px-4 lg:px-6 ${
      showDivider ? 'lg:border-r lg:border-white/20' : ''
    }`}>
      {/* Icon Badge */}
      <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/30 flex items-center justify-center text-white shrink-0 shadow-inner">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
      </div>

      {/* Counter Value & Label */}
      <div className="min-w-0">
        <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-none">
          {count}
          <span>{suffix}</span>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-white/90 leading-tight mt-1.5 truncate">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger count animation when scrolled into view
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      id: 1,
      target: 25,
      suffix: '+',
      label: 'Years of Excellence',
      icon: Award
    },
    {
      id: 2,
      target: 150,
      suffix: '+',
      label: 'Expert Doctors',
      icon: Stethoscope
    },
    {
      id: 3,
      target: 500,
      suffix: '+',
      label: 'Medical Services',
      icon: HeartPulse
    },
    {
      id: 4,
      target: 100,
      suffix: 'K+',
      label: 'Happy Patients',
      icon: Users
    },
    {
      id: 5,
      target: 50,
      suffix: '+',
      label: 'Healthcare Centers',
      icon: Hospital
    }
  ];

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Vibrant Gradient Horizontal Strip (matching screenshot) */}
        <div className="bg-gradient-to-r from-[#0059d7] via-[#018bc4] to-[#05b4a8] rounded-3xl p-4 sm:p-6 lg:p-7 shadow-xl shadow-cyan-950/15 relative overflow-hidden">
          
          {/* Subtle Ambient Light Reflections */}
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

          {/* 5 Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-4 sm:gap-y-6 relative z-10">
            {stats.map((stat, index) => (
              <StatCounterItem
                key={stat.id}
                icon={stat.icon}
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
                isVisible={isVisible}
                showDivider={index < stats.length - 1}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
