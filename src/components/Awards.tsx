import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Trophy, Award, GraduationCap, BookOpen } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Award,
  GraduationCap,
  BookOpen
};

export const Awards: React.FC = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-4 block">
          Honors & Recognition
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROFILE_DATA.awards.map((award, idx) => {
            const Icon = iconMap[award.icon] || Trophy;

            return (
              <div
                key={award.title}
                id={`award-card-${idx}`}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 border border-indigo-100 dark:border-indigo-900/50">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                  {award.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {award.subtitle}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
