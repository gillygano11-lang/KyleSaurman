
import React from 'react';

const ServiceItem: React.FC<{ title: string; description: string; index: string }> = ({ title, description, index }) => (
  <div className="group relative py-12 px-2 transition-all duration-300">
    <div className="absolute top-0 left-0 text-[10px] font-bold text-[#d4e4dc] tracking-widest leading-none">
      {index}
    </div>
    <div className="md:pl-12">
      <h3 className="text-2xl font-light text-[#1a2e23] mb-4 group-hover:text-emerald-900 transition-colors">
        {title}
      </h3>
      <p className="text-[#5c7a6b] leading-relaxed max-w-xl font-light text-base md:text-lg">
        {description}
      </p>
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-[#f2f7f4]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#5c7a6b] opacity-60 mb-4">
            Areas of Impact
          </h2>
          <div className="h-[1px] w-full bg-[#d4e4dc] opacity-50"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <ServiceItem 
            index="01"
            title="Search Engine Optimization"
            description="A comprehensive approach to technical hygiene and content authority. I remove the guesswork from search visibility using verified, white-hat growth frameworks."
          />
          <div className="h-[1px] w-full bg-[#d4e4dc] opacity-30"></div>
          <ServiceItem 
            index="02"
            title="Performance Ads Management"
            description="Scale efficient growth through precision targeting and creative testing. My focus is on lowering acquisition costs while scaling your high-intent audience."
          />
          <div className="h-[1px] w-full bg-[#d4e4dc] opacity-30"></div>
          <ServiceItem 
            index="03"
            title="Conversion Optimization"
            description="Website performance is more than speed. I refine user journeys to bridge the gap between traffic and revenue through iterative testing and UI/UX optimization."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
