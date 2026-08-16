import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Award } from 'lucide-react';

export const Certifications: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <div className="max-w-3xl mb-12">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3 block">
            Verified Credentials
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Certifications & Industry Credentials
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Professional certifications demonstrating cloud data engineering, open-source workflows, and agentic AI frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROFILE_DATA.certifications.map((cert, idx) => (
            <div
              key={cert.title}
              id={`cert-card-${idx}`}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Issuer:</span>
                <span className="font-bold text-slate-700 dark:text-slate-300">{cert.issuer}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
