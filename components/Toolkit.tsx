
import React from 'react';

const Toolkit: React.FC = () => {
  const sections = [
    {
      title: "Strategic Analytics",
      skills: [
        { name: 'Tableau', level: 'Expert', icon: 'fa-chart-pie' },
        { name: 'Financial Modeling', level: 'Expert', icon: 'fa-file-invoice-dollar' },
        { name: 'Business Intelligence', level: 'Strategic', icon: 'fa-lightbulb' }
      ]
    },
    {
      title: "AI & Modern Stack",
      skills: [
        { name: 'Prompt Engineering', level: 'Advanced', icon: 'fa-microchip' },
        { name: 'Python (Pandas/NumPy)', level: 'Applied', icon: 'fa-code' },
        { name: 'Workflow Automation', level: 'Expert', icon: 'fa-robot' }
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-xl">
          <h2 className="text-gold uppercase tracking-[0.3em] text-[10px] font-black mb-4">Core Competencies</h2>
          <h3 className="text-3xl md:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
            Dual-Threat Expertise in <span className="text-gradient-cyan">Tech & Finance</span>
          </h3>
        </div>
        <div className="flex items-center gap-4 glass px-6 py-4 rounded-2xl">
           <div className="text-right">
             <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-tighter">Availability</p>
             <p className="text-sm font-bold text-green-600 dark:text-green-400">Open to Strategic Roles</p>
           </div>
           <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="glass p-8 rounded-3xl">
            <h4 className="text-xl font-bold mb-8 flex items-center gap-3 text-slate-900 dark:text-white">
              <span className="w-8 h-px bg-gold/50"></span>
              {section.title}
            </h4>
            <div className="space-y-4">
              {section.skills.map((skill, kIdx) => (
                <div key={kIdx} className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-900/5 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 group-hover:text-cyan-500 transition-colors">
                      <i className={`fa-solid ${skill.icon}`}></i>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">{skill.name}</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{skill.level}</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-chevron-right text-gray-300 dark:text-gray-800 text-xs"></i>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-cyan-500/10 via-transparent to-gold/10 rounded-3xl p-8 border border-slate-900/5 dark:border-white/5 text-center">
        <p className="text-slate-600 dark:text-gray-400 text-sm max-w-2xl mx-auto italic">
          "Currently integrating <span className="text-slate-900 dark:text-white font-bold">LLM-driven market analysis</span> and <span className="text-slate-900 dark:text-white font-bold">predictive revenue modeling</span> into my finance workflow, bridging the gap between theoretical data and real-world ROI."
        </p>
      </div>
    </div>
  );
};

export default Toolkit;
