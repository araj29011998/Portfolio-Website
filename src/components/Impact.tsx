import React, { useEffect, useRef, useState } from 'react';
import { Users, Building, FileCode2, Lightbulb } from 'lucide-react';

export const Impact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      id: 'stat-learners',
      value: '50K+',
      label: 'Learners Trained',
      description: 'Scaling AI education & career mentorship globally.',
      icon: Users,
      dotColor: 'bg-indigo-500'
    },
    {
      id: 'stat-orgs',
      value: '3',
      label: 'Industry Giants',
      description: 'Experience at Sun King, JLR India, and Samsung.',
      icon: Building,
      dotColor: 'bg-emerald-500'
    },
    {
      id: 'stat-research',
      value: '4+',
      label: 'Research Works',
      description: 'Focusing on Transformers, ML Sparsity & Time Series.',
      icon: FileCode2,
      dotColor: 'bg-amber-500'
    },
    {
      id: 'stat-patent',
      value: '1',
      label: 'Patent Issued',
      description: '“Eyes for Non-Eyes” — AI & IoT for Accessibility.',
      icon: Lightbulb,
      dotColor: 'bg-sky-500'
    }
  ];

  return (
    <section ref={sectionRef} className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            return (
              <div
                key={stat.id}
                id={stat.id}
                style={{
                  transitionDelay: `${idx * 80}ms`
                }}
                className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                      {stat.value}
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${stat.dotColor}`} />
                  </div>

                  <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {stat.label}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
