import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { ArrowRight } from 'lucide-react';

export const Speaking: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const navHeight = 70;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="speaking" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest block">
              Keynotes & Workshops
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {PROFILE_DATA.speaking.headline}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Sharing actionable industry insights, real-world machine learning architectures, and career transformation strategies with global learner communities.
            </p>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  {PROFILE_DATA.speaking.learnersCount}
                </span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  Learners Reached & Mentored
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Guiding university students, budding data scientists, and senior engineers toward practical mastery in contemporary artificial intelligence.
              </p>
            </div>

            <div>
              <a
                id="speaking-invite-cta"
                href="#contact"
                onClick={scrollToContact}
                className="bg-indigo-600 text-white px-8 py-3.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <span>Invite Me to Speak</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Speaking Core Topics */}
          <div className="lg:col-span-6">
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Core Keynote & Workshop Themes
              </div>

              {PROFILE_DATA.speaking.topics.map((topic, idx) => (
                <div
                  key={topic.title}
                  id={`speaking-topic-${idx}`}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all"
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-bold flex items-center justify-center">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {topic.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-9">
                    {topic.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
