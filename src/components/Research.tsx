import React, { useState } from 'react';
import { PROFILE_DATA, ResearchItem } from '../data/profile';
import { FileText, ExternalLink, Info } from 'lucide-react';

export const Research: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<ResearchItem | null>(null);

  return (
    <section id="research" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3 block">
            Scholarly Contributions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Research & Publications
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Investigating mathematical optimizations, multimodal perception models, time-series forecasting, and graph theory in recommendation systems.
          </p>
        </div>

        {/* 4 Research Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROFILE_DATA.research.map((item, idx) => (
            <div
              key={item.id}
              id={`research-card-${idx}`}
              className="p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                    Paper #{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  id={`btn-view-research-${idx}`}
                  onClick={() => setSelectedItem(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Paper Overview</span>
                </button>

                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Paper Overview */}
        {selectedItem && (
          <div
            id="research-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <div
              id="research-modal-content"
              className="max-w-xl w-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-slate-900 dark:text-white space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {selectedItem.category}
                </span>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold p-1"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              <h4 className="text-xl font-bold leading-tight">
                {selectedItem.title}
              </h4>

              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Domain Focus: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedItem.area}</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p className="font-bold text-slate-900 dark:text-white mb-1">Abstract Summary:</p>
                {selectedItem.summary}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>To read preprints, discuss methodology, or cite this work, reach out via the contact section.</span>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                >
                  Close
                </button>
                <a
                  href={`mailto:${PROFILE_DATA.links.email}?subject=Inquiry regarding research: ${encodeURIComponent(selectedItem.title)}`}
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Inquire with Author</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
