
import React, { useEffect, useState } from 'react';

interface JourneyProps {
  onBack: () => void;
}

const ImageSlideshow: React.FC<{ images: string[]; alts: string[] }> = ({ images, alts }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#e3ede8]">
      {images.map((img, idx) => (
        <img
          key={img}
          src={img}
          alt={alts[idx]}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0'
          } filter grayscale-[0.2] contrast-[1.05]`}
        />
      ))}
    </div>
  );
};

const NarrativeSection: React.FC<{
  title: string;
  content: string;
  image?: string | React.ReactNode;
  imageAlt?: string;
  reverse?: boolean;
}> = ({ title, content, image, imageAlt, reverse }) => (
  <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center py-16 border-b border-[#d4e4dc]/30 last:border-0`}>
    <div className="flex-1 space-y-4">
      <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#5c7a6b] opacity-60">
        {title}
      </h2>
      <p className="text-lg md:text-xl text-[#2d3a33] leading-relaxed font-light">
        {content}
      </p>
    </div>
    {image && (
      <div className="flex-1 w-full">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden matte-shadow border border-white p-2 bg-white/50">
          {typeof image === 'string' ? (
            <img 
              src={image} 
              alt={imageAlt} 
              className="w-full h-full object-cover rounded-xl filter grayscale-[0.2] contrast-[1.05] hover:grayscale-0 transition-all duration-700 ease-out"
            />
          ) : (
            image
          )}
        </div>
      </div>
    )}
  </div>
);

const Journey: React.FC<JourneyProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const intellectualImages = [
    'https://upload.wikimedia.org/wikipedia/commons/0/0c/Mark_Twain_by_AF_Bradley%2C_1907.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/b/b4/JRR_Tolkien_1940s.jpg',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
  ];
  const intellectualAlts = ['Mark Twain', 'J.R.R. Tolkien', 'Space Invaders Retro Gameplay'];

  const electricianImages = [
    './electrician.png',
    './electrician_2.png',
    './electrician_3.png'
  ];
  const electricianAlts = [
    'Kyle Saurman working as an electrician',
    'Kyle Saurman in a crawlspace with a headlamp',
    'Kyle Saurman lying in a crawlspace under a house'
  ];

  const missionImages = [
    './japan_mission.png',
    './japan_mission_2.png',
    './japan_mission_3.png'
  ];
  const missionAlts = [
    'Kyle Saurman in Japan bamboo forest',
    'Kyle Saurman in front of a painted shutter in Japan',
    'Kyle Saurman standing in a rice field in Japan'
  ];

  return (
    <section className="min-h-screen pt-32 pb-32 px-6 bg-[#f2f7f4]">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-16 text-[10px] font-bold uppercase tracking-[0.3em] text-[#5c7a6b] flex items-center group transition-colors hover:text-emerald-900"
        >
          <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span> Back to Home
        </button>

        <header className="mb-24">
          <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-[#1a2e23] mb-8">
            The Journey of <br/><span className="font-normal italic">Kyle Saurman</span>
          </h1>
          <div className="h-[1px] w-full bg-gradient-to-r from-[#d4e4dc] via-transparent to-transparent"></div>
        </header>

        <div className="space-y-4">
          <NarrativeSection 
            title="Roots & Resilience"
            image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800"
            imageAlt="Vintage Map and Travel"
            content="I was born into a family that traveled and uprooted constantly throughout my childhood. Moving across Europe, the United States, and Canada, I experienced a vast tapestry of cultures and perspectives. My parents instilled in me a very deep appreciation and dedication for education and work ethic, and they encouraged and guided me to find success in any system I am in—a principle that remains the cornerstone of my professional life today."
          />

          <NarrativeSection 
            title="Early Intellectual Pursuit"
            reverse
            image={<ImageSlideshow images={intellectualImages} alts={intellectualAlts} />}
            content="As a young elementary-aged child, I was drawn to the classics—reading J.R.R. Tolkien, Mark Twain, and the Holy Bible. This love for complex systems and storytelling evolved into technology at the age of 8, when I started studying JavaScript. Some of the first video games I ever played were ones that I myself had coded, sparking a lifelong fascination with the architecture of the digital world."
          />

          <NarrativeSection 
            title="The Formative Years"
            image={<ImageSlideshow images={electricianImages} alts={electricianAlts} />}
            content="Independence came early. I began my college career at 16, working as an electrician during the day to fund my studies at night. Crawling through attics and under foundations, this period solidified my grit; balancing physical labor with rigorous academic pursuit taught me a true Blue Collar Hard Work Ethic. It instilled in me an unyielding dedication to quality and discipline—values that I now carry into the precision-required world of digital optimization."
          />

          <NarrativeSection 
            title="Purpose in Tokyo"
            reverse
            image={<ImageSlideshow images={missionImages} alts={missionAlts} />}
            content="At 18, I was called to serve as a full-time missionary for the Church of Jesus Christ of Latter-day Saints in the Tokyo Japan South Mission. Immersed in a new culture, I became fluent in spoken Japanese and proficient in reading. The experience sharpened my communication skills and my ability to solve problems in high-pressure, unfamiliar environments."
          />

          <NarrativeSection 
            title="The Catalyst"
            image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
            imageAlt="Data Visualization and Success"
            content="Returning from Japan, I dove officially into SEO, marketing, and business at university. My first major break came with a multi-million dollar company. Within 24 hours of optimizing their website, their engagement rate doubled. In the following days, we saw an average increase of over 110%, shattering their records and setting a new benchmark for their online sales. That was the moment I realized my true value—and I've spent every day since expanding that depth for my clients."
          />
        </div>

        <div className="mt-32 p-12 bg-white rounded-3xl matte-shadow border border-emerald-50 text-center">
          <p className="text-2xl md:text-3xl font-light text-[#1a2e23] italic leading-relaxed">
            "I am Kyle Saurman, and I am here for you."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Journey;
