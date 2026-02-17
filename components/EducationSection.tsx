
import React from 'react';

const EducationSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-gold uppercase tracking-[0.2em] text-sm font-bold mb-4">FOUNDATION</h2>
          <h3 className="text-3xl font-bold mb-10 text-slate-900 dark:text-white">Academic Excellence</h3>
          
          <div className="space-y-8">
            <div className="glass p-8 rounded-2xl border-l-4 border-gold/50 shadow-lg shadow-gold/5">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Florida Atlantic University (FAU)</h4>
                <span className="text-gold font-bold">3.9 GPA</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400 mb-2">Master of Business Administration (MBA)</p>
              <p className="text-xs text-slate-500 dark:text-gray-500">Focus on Business Intelligence and Data Driven Decision Making</p>
            </div>

            <div className="glass p-8 rounded-2xl border-l-4 border-cyan-500/50 shadow-lg shadow-cyan-500/5">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">BBA in Finance</h4>
                <span className="text-cyan-600 dark:text-cyan-500 font-bold">3.8 GPA</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400">Core Focus: Portfolio Management, Market Analysis, and Econometrics</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-gold uppercase tracking-[0.2em] text-sm font-bold mb-4">TRUST SIGNALS</h2>
          <h3 className="text-3xl font-bold mb-10 text-slate-900 dark:text-white">Accreditations & Involvement</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass p-6 rounded-xl flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-gold/10 dark:bg-gold/20 flex items-center justify-center">
                <i className="fa-brands fa-microsoft text-gold"></i>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">MOS Certification</p>
                <p className="text-xs text-slate-500">Expert Level</p>
              </div>
            </div>

            <div className="glass p-6 rounded-xl flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center">
                <i className="fa-solid fa-chart-area text-cyan-600 dark:text-cyan-500"></i>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Tableau Desktop</p>
                <p className="text-xs text-slate-500">Authorized Cert</p>
              </div>
            </div>

            <div className="glass p-6 rounded-xl flex items-center gap-4 col-span-1 sm:col-span-2">
              <div className="w-10 h-10 rounded bg-slate-900/5 dark:bg-white/10 flex items-center justify-center">
                <i className="fa-solid fa-earth-americas text-slate-900 dark:text-white"></i>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">International Leadership</p>
                <p className="text-xs text-slate-500">Florida International Leadership Conference Participant</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-8 glass rounded-2xl bg-gradient-to-r from-transparent to-gold/5">
             <p className="text-slate-600 dark:text-gray-400 text-sm italic">
                "Minh’s blend of financial analytical rigor and proactive leadership makes him a formidable asset in any data-driven environment."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
