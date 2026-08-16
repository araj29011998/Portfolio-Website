import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profile';
import { GraduationCap, CheckCircle2, BookMarked, Award } from 'lucide-react';

export const About: React.FC = () => {
  const [selectedEdu, setSelectedEdu] = useState<number>(0);

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3 block">
            Background & Mission
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Turning AI knowledge into real-world impact.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {PROFILE_DATA.aboutParagraph}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Core Technical Areas & Bio Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Technical Competencies & Systems
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                Direct hands-on experience designing and operating mathematical and software infrastructure across the AI lifecycle:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROFILE_DATA.technicalAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {area}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Highlight Card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white">
                  50,000+ Learners Trained
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Dedicated to democratizing advanced machine intelligence. Through structured cohorts, university sessions, and interactive workshops, Abhishek has guided thousands toward tangible tech careers.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Education Timeline */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Academic Foundation
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                  Select to view details
                </span>
              </div>

              {/* Education Tabs / Interactive Timeline */}
              <div className="space-y-3">
                {PROFILE_DATA.education.map((edu, idx) => {
                  const isSelected = selectedEdu === idx;
                  return (
                    <div
                      key={edu.institution}
                      id={`edu-card-${idx}`}
                      onClick={() => setSelectedEdu(idx)}
                      className={`cursor-pointer p-4 sm:p-5 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-slate-50 dark:bg-slate-800 border-indigo-600 dark:border-indigo-500 shadow-sm'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="inline-block text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
                            {edu.degree}
                          </span>
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                            {edu.institution}
                          </h4>
                          <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                            {edu.field}
                          </p>
                        </div>
                        <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {edu.highlight}
                        </span>
                      </div>

                      {/* Expanded Focus Details */}
                      {isSelected && (
                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          <span className="font-semibold text-slate-900 dark:text-white">Curricular Focus: </span>
                          {edu.focus}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400 dark:text-slate-500">
                Rigorous grounding spanning core algorithms, statistical AI theory, and general technology management.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
