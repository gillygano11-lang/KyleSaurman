
import React, { useState } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import Journey from './components/Journey';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

export type View = 'home' | 'journey' | 'portfolio' | 'contact';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  const renderContent = () => {
    switch (view) {
      case 'journey':
        return <Journey onBack={() => setView('home')} />;
      case 'portfolio':
        return <Portfolio onBack={() => setView('home')} />;
      case 'contact':
        return <Contact onBack={() => setView('home')} />;
      default:
        return (
          <>
            <Hero setView={setView} />
            <About />
            <Services />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      <main className="flex-grow transition-opacity duration-500">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
