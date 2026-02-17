
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[95vh] flex flex-col items-center justify-center text-center px-6 md:px-12 lg:px-24 overflow-hidden pt-24 pb-12">
      <div className="animate-fade-in relative z-10 w-full max-w-6xl mx-auto">
        
        {/* Profile Image with Advanced Framing */}
        <div className="relative inline-block mb-12 group">
          {/* Animated Background Glow */}
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-500/30 via-gold/20 to-blue-600/30 rounded-[3rem] blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-700"></div>
          
          <div className="relative w-56 h-72 md:w-64 md:h-88 rounded-[2.5rem] border-2 border-slate-900/10 dark:border-white/10 p-1.5 bg-white/5 backdrop-blur-sm overflow-hidden shadow-2xl transition-all duration-500 group-hover:scale-[1.03] group-hover:border-slate-900/30 dark:group-hover:border-white/30">
            <img 
              src="minh-headshot.jpg" 
              alt="Minh Nhat Le - Professional Portrait" 
              className="w-full h-full object-cover rounded-[2.2rem] brightness-95 contrast-110 group-hover:contrast-125 transition-all duration-1000 grayscale dark:grayscale-0"
              style={{ objectPosition: 'center 15%' }}
            />
            {/* Elegant Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 dark:from-black/50 via-transparent to-transparent opacity-60"></div>
          </div>

          {/* Floating Achievement Badge */}
          <div className="absolute -bottom-4 -right-6 bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl shadow-2xl border border-black/10 transform rotate-2 group-hover:rotate-0 transition-all duration-500">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-black dark:text-white uppercase tracking-[0.2em]">Strategy Lead | MBA</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.85] max-w-5xl mx-auto text-slate-900 dark:text-white">
            THE STRATEGIC <br/>
            <span className="text-gradient-cyan">AI ARCHITECT</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-light leading-relaxed mt-4">
            Optimizing <span className="text-slate-900 dark:text-white font-medium">Finance ROI</span> through <span className="text-slate-900 dark:text-white font-medium">Generative Intelligence</span> and Automated Business Systems.
          </p>
        </div>

        {/* Dynamic Metric Bar - Professional "Glass" Design */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-5xl mx-auto">
          {[
            { label: 'Revenue Growth', value: '200%', color: 'text-gold' },
            { label: 'Academic GPA', value: '3.9', color: 'text-slate-900 dark:text-white' },
            { label: 'Process Savings', value: '30%+', color: 'text-cyan-500' },
            { label: 'Market Models', value: '90% Acc', color: 'text-slate-900 dark:text-white' },
          ].map((stat, i) => (
            <div key={i} className="glass p-6 rounded-[2rem] group hover:border-slate-900/20 dark:hover:border-white/20 transition-all">
              <p className={`text-2xl md:text-3xl font-black mb-1 ${stat.color}`}>{stat.value}</p>
              <p className="text-[9px] uppercase tracking-[0.25em] text-gray-500 dark:text-gray-500 font-bold group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16">
          <a 
            href="#experience" 
            className="px-12 py-5 bg-slate-900 dark:bg-white text-white dark:text-black font-black rounded-2xl hover:bg-cyan-500 transition-all w-full sm:w-auto text-[11px] tracking-[0.2em] uppercase shadow-2xl shadow-cyan-500/10"
          >
            Analyze Strategic Impact
          </a>
          <a 
            href="#toolkit" 
            className="px-12 py-5 glass text-slate-900 dark:text-white font-bold rounded-2xl border border-slate-900/10 dark:border-white/10 hover:border-gold/50 transition-all w-full sm:w-auto text-[11px] tracking-[0.2em] uppercase"
          >
            View AI Technical Stack
          </a>
        </div>
      </div>

      {/* Background Decorative Neural Pulse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-cyan-500/10 rounded-full blur-[160px] animate-pulse"></div>
      </div>
    </div>
  );
};

export default Hero;
