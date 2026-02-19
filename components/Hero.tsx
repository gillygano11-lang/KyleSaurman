
import React from 'react';
import { View } from '../App';

interface HeroProps {
  setView: (view: View) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex flex-col items-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Modern 'Status' Indicator */}
        <div className="mb-12 flex items-center space-x-2 px-3 py-1 rounded-full border border-emerald-100 bg-[#eaf2ed] text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-800">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Available for specialized projects</span>
        </div>

        {/* Logo Container */}
        <div className="mb-12 group transition-transform duration-700 ease-out hover:scale-[1.02]">
          <div className="p-2 rounded-2xl bg-white matte-shadow border border-white">
             <img 
              src="./logo.png" 
              alt="Kyle Saurman Logo" 
              className="w-40 h-40 md:w-48 md:h-48 object-contain"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-[#1a2e23] mb-6 leading-none">
          Kyle Saurman
        </h1>
        
        <p className="max-w-md text-base md:text-lg text-[#5c7a6b] font-light leading-relaxed tracking-wide opacity-80 text-center">
          SEO, Ads, and Technical Website Optimization delivered with a focus on mathematical clarity and user experience.
        </p>

        {/* Navigation Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => setView('journey')}
            className="px-8 py-3 rounded-full border border-emerald-200 bg-white text-[11px] font-bold uppercase tracking-[0.2em] text-[#5c7a6b] hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 matte-shadow"
          >
            My Journey
          </button>
          <button 
            onClick={() => setView('portfolio')}
            className="px-8 py-3 rounded-full border border-emerald-200 bg-white text-[11px] font-bold uppercase tracking-[0.2em] text-[#5c7a6b] hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 matte-shadow"
          >
            My Portfolio
          </button>
          <button 
            onClick={() => setView('contact')}
            className="px-8 py-3 rounded-full border border-[#1a2e23] bg-[#1a2e23] text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#2d4a3b] transition-all duration-300 matte-shadow"
          >
            Contact Me
          </button>
        </div>
      </div>
      
      {/* Visual Anchor */}
      <div className="mt-20 w-[1px] h-16 bg-gradient-to-b from-[#d4e4dc] to-transparent"></div>
    </section>
  );
};

export default Hero;
