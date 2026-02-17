
import React from 'react';

interface HeaderProps {
  activeSection: string;
  isDark: boolean;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, isDark, toggleTheme }) => {
  const navItems = [
    { label: 'Impact', id: 'experience' },
    { label: 'Toolkit', id: 'toolkit' },
    { label: 'Education', id: 'education' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5 px-6 md:px-16 py-6 transition-all duration-300">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center font-black text-white dark:text-black text-xl shadow-2xl shadow-cyan-500/10 transition-colors">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-black tracking-tighter text-2xl leading-none text-slate-900 dark:text-white">MINH NHAT LE</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold mt-1">Strategic AI Expert</span>
          </div>
        </div>
        
        <ul className="hidden lg:flex items-center space-x-12">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`text-[11px] uppercase tracking-[0.25em] font-black transition-all hover:text-cyan-400 ${
                  activeSection === item.id 
                    ? 'text-slate-900 dark:text-white underline underline-offset-8' 
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:scale-110 transition-all text-slate-900 dark:text-white"
            aria-label="Toggle Theme"
          >
            {isDark ? <i className="fa-solid fa-sun text-gold"></i> : <i className="fa-solid fa-moon text-blue-600"></i>}
          </button>

          <a
            href="mailto:leminhnhat@example.com"
            className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white text-[10px] font-black tracking-[0.2em] uppercase hover:scale-105 transition-all shadow-xl shadow-cyan-500/30"
          >
            Initiate Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
