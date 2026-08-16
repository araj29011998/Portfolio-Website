import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profile';
import { ChevronDown, ChevronUp, MapPin, Calendar } from 'lucide-react';

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('exp-1');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3 block">
            Career Progression
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Industry Experience
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Leading engineering initiatives and deploying high-impact data science systems across major international tech organizations.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-8 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-6">
            {PROFILE_DATA.experience.map((item) => {
              const isExpanded = expandedId === item.id;

              return (
                <div
                  key={item.id}
                  id={`experience-item-${item.id}`}
                  className="relative pl-12 sm:pl-20 group"
                >
                  {/* Timeline Dot Node */}
                  <div
                    className={`absolute left-2.5 sm:left-6.5 top-6 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all ${
                      item.isCurrent
                        ? 'bg-indigo-600 border-indigo-400 ring-4 ring-indigo-500/20'
                        : 'bg-white dark:bg-slate-950 border-slate-400 dark:border-slate-600 group-hover:border-indigo-600'
                    }`}
                  />

                  {/* Card */}
                  <div
                    onClick={() => toggleExpand(item.id)}
                    className={`cursor-pointer p-6 sm:p-7 rounded-2xl border transition-all duration-200 ${
                      isExpanded
                        ? 'bg-white dark:bg-slate-900 border-indigo-600 dark:border-indigo-500 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            {item.company}
                          </span>
                          {item.isCurrent && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                              Current Role
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                          {item.role}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>{item.period}</span>
                        <div className="ml-2 text-slate-400">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {item.location && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.location}</span>
                      </div>
                    )}

                    {/* Expandable Body */}
                    {isExpanded && (
                      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300 space-y-4">
                        <p className="leading-relaxed">
                          {item.summary}
                        </p>

                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                            Key Focus & Competencies
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-xs px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
