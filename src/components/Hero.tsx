import React from 'react';
import { ArrowRight, User } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { HeroBackground } from './HeroBackground';

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center pt-16 pb-16 overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Eyebrow badge */}
            <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-4">
              AI & Data Science | Speaker | Author | Mentor
            </span>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
              Building AI talent, intelligent systems, and future-ready careers.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mb-8 leading-relaxed">
              {PROFILE_DATA.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                id="hero-cta-work-with-me"
                href="#mentoring"
                onClick={(e) => scrollToSection(e, '#mentoring')}
                className="bg-indigo-600 text-white px-8 py-3.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <span>Work With Me</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-cta-explore-work"
                href="#experience"
                onClick={(e) => scrollToSection(e, '#experience')}
                className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-8 py-3.5 rounded-lg font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-2"
              >
                <span>Explore My Work</span>
              </a>
            </div>

            {/* Micro verification info */}
            <div className="flex flex-wrap items-center gap-3 pt-6 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Available for 1:1 Mentoring & Keynotes
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>IIT Dhanbad & IIT Patna Alumnus</span>
            </div>
          </div>

          {/* Right Column: Professional Profile Card */}
          <div className="lg:col-span-5">
            <div
              id="hero-profile-card"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full mb-6 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400">
                  <User className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {PROFILE_DATA.name}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-0.5">
                  AI & Data Science Specialist
                </p>
              </div>

              {/* Status Indicators */}
              <div className="space-y-3 mt-6">
                <div className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3 shrink-0" />
                  <span>50,000+ Learners Trained</span>
                </div>

                <div className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 shrink-0" />
                  <span>AI & ML Engineering Expert</span>
                </div>

                <div className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 shrink-0" />
                  <span>Published Researcher & Author</span>
                </div>

                <div className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="w-2 h-2 bg-sky-500 rounded-full mr-3 shrink-0" />
                  <span>Expert Career Coach</span>
                </div>
              </div>

              {/* Topmate quick link */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Topmate Mentor</span>
                <a
                  href={PROFILE_DATA.links.topmate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Book Session &rarr;
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
