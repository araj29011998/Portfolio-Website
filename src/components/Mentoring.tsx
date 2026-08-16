import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Compass, Hammer, ShieldCheck, ExternalLink, Check } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Compass,
  Hammer,
  ShieldCheck,
};

export const Mentoring: React.FC = () => {
  return (
    <section id="mentoring" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3 block">
            1-on-1 Guidance & Acceleration
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {PROFILE_DATA.mentoring.headline}
          </h2>
          <blockquote className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-2 border-indigo-600 dark:border-indigo-400 pl-4">
            &ldquo;{PROFILE_DATA.mentoring.quote}&rdquo;
          </blockquote>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {PROFILE_DATA.mentoring.pillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.iconName] || Compass;

            return (
              <div
                key={pillar.title}
                id={`mentoring-pillar-${idx}`}
                className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 border border-indigo-100 dark:border-indigo-900/50">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  <Check className="w-4 h-4" />
                  <span>Personalized 1:1 Roadmap</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Topmate Banner CTA */}
        <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Ready to accelerate your Data Science & AI journey?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Book a tailored 1-on-1 strategy call, resume review, or mock interview on Topmate.
            </p>
          </div>

          <a
            id="mentoring-topmate-btn"
            href={PROFILE_DATA.mentoring.topmateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-indigo-600 text-white px-8 py-3.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-sm inline-flex items-center gap-2"
          >
            <span>Book on Topmate</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
