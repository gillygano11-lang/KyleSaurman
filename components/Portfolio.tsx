
import React, { useEffect } from 'react';

interface PortfolioProps {
  onBack: () => void;
}

const CaseStudy: React.FC<{ title: string; metric: string; description: string; tag: string }> = ({ title, metric, description, tag }) => (
  <div className="bg-white p-8 md:p-12 rounded-3xl matte-shadow border border-emerald-50 mb-12">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#5c7a6b] opacity-60 mb-2 block">
          {tag}
        </span>
        <h2 className="text-3xl font-light text-[#1a2e23]">{title}</h2>
      </div>
      <div className="px-6 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm font-medium">
        {metric}
      </div>
    </div>
    <p className="text-lg md:text-xl text-[#2d3a33] leading-relaxed font-light mb-8">
      {description}
    </p>
    <div className="h-[1px] w-full bg-gradient-to-r from-[#d4e4dc] to-transparent"></div>
  </div>
);

const Portfolio: React.FC<PortfolioProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="min-h-screen pt-32 pb-32 px-6 bg-[#f2f7f4]">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-16 text-[10px] font-bold uppercase tracking-[0.3em] text-[#5c7a6b] flex items-center group transition-colors hover:text-emerald-900"
        >
          <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span> Back to Home
        </button>

        <header className="mb-24">
          <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-[#1a2e23] mb-8">
            Case Studies <br/><span className="font-normal italic">& Proof of Impact</span>
          </h1>
          <div className="h-[1px] w-full bg-gradient-to-r from-[#d4e4dc] via-transparent to-transparent"></div>
        </header>

        <div className="space-y-12">
          <CaseStudy 
            tag="Optimization / Multi-Million Dollar Brand"
            title="Shattering Performance Records"
            metric="+110% Avg. Engagement"
            description="I took a multi-million dollar business and executed a full technical and strategic optimization. Within the first 24 hours, engagement metrics on the website doubled. In the following days, we sustained an average increase of over 110%, establishing an entirely new baseline for their online sales that persisted for the remainder of the year. This wasn't just a spike; it was a fundamental shift in their digital trajectory."
          />
        </div>

        <div className="mt-32">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#5c7a6b] opacity-60 mb-12">
            Verified Certifications
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="p-4 bg-white rounded-2xl matte-shadow border border-emerald-50 overflow-hidden group">
              <img 
                src="./google_ads_cert.png" 
                alt="Google Ads Display Certification - Kyle Saurman" 
                className="w-full h-auto rounded-xl filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <p className="mt-6 text-center text-sm font-light text-[#5c7a6b] italic">
              Google Ads Display Certification — Issued Dec 2, 2025
            </p>
          </div>
        </div>

        <div className="mt-32 p-12 bg-white/50 rounded-3xl border border-dashed border-[#d4e4dc] text-center">
          <p className="text-lg font-light text-[#5c7a6b] italic">
            Private case studies available upon request for high-compliance sectors.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
