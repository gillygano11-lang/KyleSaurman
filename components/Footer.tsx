
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f2f7f4] pt-32 pb-20 px-6 border-t border-[#d4e4dc]/50">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-8 md:mb-0">
            <div className="text-xs font-bold tracking-[0.4em] text-[#1a2e23] mb-2 uppercase">
              Kyle Saurman
            </div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-[#5c7a6b] uppercase">
              Optimization Expert
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:space-x-12 space-y-4 md:space-y-0 text-[10px] font-semibold tracking-[0.3em] text-[#5c7a6b] uppercase">
            <span className="cursor-default hover:text-emerald-700 transition-colors">Integrity</span>
            <span className="cursor-default hover:text-emerald-700 transition-colors">Precision</span>
            <span className="cursor-default hover:text-emerald-700 transition-colors">Results</span>
          </div>
        </div>
        
        <div className="mt-20 flex justify-between items-center opacity-40 border-t border-[#d4e4dc] pt-8">
          <div className="text-[10px] font-light text-[#2d3a33] uppercase tracking-widest">
            © {new Date().getFullYear()} — Built for efficiency
          </div>
          <div className="text-[10px] font-light text-[#2d3a33] uppercase tracking-widest">
            EST. 2024
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
