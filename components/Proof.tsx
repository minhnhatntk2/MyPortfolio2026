
import React from 'react';

const Proof: React.FC = () => {
  const experiences = [
    {
      company: 'Ocean Walk NailBar',
      role: 'Operations Consultant & Tech Lead',
      period: '2022 - Present',
      metric: '30% Efficiency',
      desc: 'Spearheaded digital infrastructure overhaul, replacing manual legacy systems with automated customer lifecycle management.',
      tags: ['Automation', 'Digital Transformation'],
      highlights: [
        'Cloud-native scheduling automation saving 12+ staff hours weekly',
        'Data visualization suite for real-time inventory management',
        'Optimized payment flows resulting in 10% faster checkout times'
      ]
    },
    {
      company: 'Mai Loi',
      role: 'Head of Business Strategy & Analytics',
      period: '2020 - 2022',
      metric: '200% Revenue',
      desc: 'Directed global sales expansion strategy using quantitative market modeling and sentiment analysis to capture new verticals.',
      tags: ['Growth Strategy', 'Financial Modeling'],
      highlights: [
        'Developed proprietary sales forecast models with >90% precision',
        'Engineered international market entry resulting in 2X revenue jump',
        'Led cross-functional teams to integrate CRM-driven lead scoring'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
        <div>
          <h2 className="text-gold uppercase tracking-[0.3em] text-[10px] font-black mb-4">The Track Record</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Tangible Results. <span className="text-gray-400 dark:text-gray-500">No Fluff.</span></h3>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-slate-900/10 dark:from-white/10 to-transparent hidden md:block"></div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {experiences.map((exp, idx) => (
          <div key={idx} className="glass rounded-[2rem] p-8 md:p-14 relative overflow-hidden group hover:border-slate-900/20 dark:hover:border-white/20 transition-all duration-500">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full -mr-48 -mt-48 blur-[100px] group-hover:bg-gold/5 transition-all"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row gap-12">
              <div className="lg:w-2/5">
                <div className="flex items-center gap-4 mb-6">
                  {exp.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-900/5 dark:bg-white/5 rounded-full text-[9px] font-bold text-slate-500 dark:text-gray-400 uppercase tracking-widest border border-slate-900/5 dark:border-white/5">{tag}</span>
                  ))}
                </div>
                <h4 className="text-4xl font-bold mb-2 tracking-tight text-slate-900 dark:text-white">{exp.company}</h4>
                <div className="text-gold font-bold text-sm mb-6 flex items-center gap-2 italic">
                  <span className="w-4 h-px bg-gold/50"></span>
                  {exp.role}
                </div>
                
                <div className="inline-flex flex-col p-6 bg-slate-900/5 dark:bg-white/5 rounded-2xl border border-slate-900/10 dark:border-white/10 shadow-xl">
                  <span className="text-4xl font-black text-slate-900 dark:text-white leading-none">{exp.metric.split(' ')[0]}</span>
                  <span className="mt-2 text-[10px] text-cyan-600 dark:text-cyan-400 uppercase font-black tracking-[0.2em]">{exp.metric.split(' ').slice(1).join(' ')}</span>
                </div>
              </div>

              <div className="lg:w-3/5 lg:border-l lg:border-slate-900/5 dark:lg:border-white/5 lg:pl-12">
                <p className="text-xl text-slate-600 dark:text-gray-300 mb-10 font-light leading-relaxed">
                  "{exp.desc}"
                </p>
                <div className="space-y-6">
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-4 group/item">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover/item:scale-150 transition-transform"></div>
                      <span className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed group-hover/item:text-slate-900 dark:group-hover/item:text-white transition-colors">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Proof;
