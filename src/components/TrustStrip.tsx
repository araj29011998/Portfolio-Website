import React from 'react';
import { PROFILE_DATA } from '../data/profile';

export const TrustStrip: React.FC = () => {
  return (
    <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
          
          <div className="flex items-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest shrink-0">
            <span>Trusted By & Experience Across</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 sm:gap-10">
            {PROFILE_DATA.organizations.map((org) => (
              <div
                key={org.name}
                className="group flex flex-col items-center md:items-start transition-colors"
              >
                <div className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {org.name}
                </div>
                <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                  {org.role} • {org.badge}
                </div>
              </div>
            ))}
            <div className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300">
              IIT Dhanbad
            </div>
            <div className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300">
              IIM Calcutta
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
