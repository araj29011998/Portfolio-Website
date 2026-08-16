import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Eye, Cpu, Radio, Zap, Activity } from 'lucide-react';

export const Patent: React.FC = () => {
  return (
    <section id="patent" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Highlight Card Container */}
        <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-8 sm:p-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              
              <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest block">
                Intellectual Property & Innovation
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                {PROFILE_DATA.patent.title}
              </h2>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {PROFILE_DATA.patent.description}
              </p>

              {/* Patent Specifications / Tech Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                  <Eye className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mb-2" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Edge Computer Vision</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Real-time object & distance perception</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                  <Radio className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mb-2" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">IoT Sensor Array</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Multi-modal spatial telemetry</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                  <Zap className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mb-2" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Low-Latency Feedback</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Haptic & auditory sensory guidance</div>
                </div>
              </div>

            </div>

            {/* Right Interactive Schematic Diagram */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 shadow-sm">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-indigo-400 font-bold">
                    <Activity className="w-3.5 h-3.5" />
                    System Architecture Schema
                  </span>
                  <span>AI + IoT Stack</span>
                </div>

                {/* SVG Schematic Workflow */}
                <div className="py-6 space-y-3 font-mono text-xs">
                  
                  {/* Step 1: Input */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/80 border border-slate-700/60">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-400" />
                      <span className="font-semibold text-slate-200">1. Sensory Ingestion</span>
                    </div>
                    <span className="text-[11px] text-slate-400">IoT Depth & Optical</span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center text-slate-500 text-xs">↓</div>

                  {/* Step 2: Processing */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-indigo-950/60 border border-indigo-500/50 text-indigo-200">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-indigo-400" />
                      <span className="font-semibold text-indigo-300">2. Embedded AI Inference</span>
                    </div>
                    <span className="text-[11px] text-indigo-300 font-bold">Edge ML</span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center text-slate-500 text-xs">↓</div>

                  {/* Step 3: Action */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/80 border border-slate-700/60">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="font-semibold text-slate-200">3. Assistive Feedback</span>
                    </div>
                    <span className="text-[11px] text-slate-400">Haptic + Acoustic</span>
                  </div>

                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Category: Assistive Tech</span>
                  <span className="text-emerald-400 font-semibold">Patent Approved</span>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
