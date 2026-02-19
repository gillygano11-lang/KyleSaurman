
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="bg-[#e3ede8] py-28 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#5c7a6b] opacity-60 sticky top-12">
            Professional Philosophy
          </h2>
        </div>
        <div className="md:col-span-8 space-y-10 text-[#2d3a33] text-xl md:text-2xl leading-[1.6] font-light">
          <p>
            I specialize in helping brands navigate the complexities of search engines and digital advertising. My approach is rooted in <span className="text-[#1a2e23] font-normal">clarity, data-backed strategy, and technical precision.</span>
          </p>
          <div className="w-12 h-[1px] bg-[#5c7a6b] opacity-30"></div>
          <p className="text-lg md:text-xl text-[#5c7a6b]">
            I offer a dedicated partnership to businesses looking to optimize their digital infrastructure. By focusing on fundamental growth drivers rather than temporary trends, I ensure sustainable, high-performance outcomes for every project I touch.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
