
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-white/5 glass">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded bg-gold flex items-center justify-center font-bold text-black text-[10px]">
              ML
            </div>
            <span className="font-bold tracking-tight text-lg">Minh Nhat Le</span>
          </div>
          <p className="text-gray-500 text-xs max-w-xs">
            Optimizing the intersection of finance and artificial intelligence. Ready for the next high-impact challenge.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com" className="text-gray-400 hover:text-[#00f2ff] transition-colors text-xl">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="mailto:leminhnhat@example.com" className="text-gray-400 hover:text-[#00f2ff] transition-colors text-xl">
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a href="tel:+123456789" className="text-gray-400 hover:text-[#00f2ff] transition-colors text-xl">
              <i className="fa-solid fa-phone"></i>
            </a>
          </div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">
            &copy; 2024 MINH NHAT LE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
