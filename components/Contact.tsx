
import React, { useEffect, useState } from 'react';

interface ContactProps {
  onBack: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "0046e1ce-6c9d-4426-a9ea-71a2d28cd25e");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setMessage("Thank you. Your message has been sent successfully. I will be in touch soon.");
        (event.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus('error');
      setMessage("An error occurred. Please check your connection and try again.");
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-32 px-6 bg-[#f2f7f4]">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-16 text-[10px] font-bold uppercase tracking-[0.3em] text-[#5c7a6b] flex items-center group transition-colors hover:text-emerald-900"
        >
          <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span> Back to Home
        </button>

        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-[#1a2e23] mb-6">
            Get in <span className="font-normal italic">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-[#5c7a6b] font-light max-w-xl leading-relaxed">
            I am available for specialized optimization projects and consulting. Use the form below to outline your needs.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
          <div className="bg-white p-8 md:p-12 rounded-3xl matte-shadow border border-emerald-50">
            {status === 'success' ? (
              <div className="py-20 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-light text-[#1a2e23] mb-4">Message Received</h2>
                <p className="text-[#5c7a6b] font-light">{message}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-[10px] font-bold uppercase tracking-widest text-emerald-700 underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-[#5c7a6b] opacity-60">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      placeholder="John Doe"
                      className="w-full bg-[#f2f7f4] border-none rounded-xl px-6 py-4 text-[#1a2e23] placeholder:text-[#5c7a6b]/30 focus:ring-2 focus:ring-emerald-100 transition-all outline-none font-light"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-[#5c7a6b] opacity-60">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      placeholder="john@example.com"
                      className="w-full bg-[#f2f7f4] border-none rounded-xl px-6 py-4 text-[#1a2e23] placeholder:text-[#5c7a6b]/30 focus:ring-2 focus:ring-emerald-100 transition-all outline-none font-light"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-widest text-[#5c7a6b] opacity-60">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    required 
                    placeholder="Project Inquiry"
                    className="w-full bg-[#f2f7f4] border-none rounded-xl px-6 py-4 text-[#1a2e23] placeholder:text-[#5c7a6b]/30 focus:ring-2 focus:ring-emerald-100 transition-all outline-none font-light"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-[#5c7a6b] opacity-60">Your Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows={6}
                    placeholder="Tell me about your project or goals..."
                    className="w-full bg-[#f2f7f4] border-none rounded-xl px-6 py-4 text-[#1a2e23] placeholder:text-[#5c7a6b]/30 focus:ring-2 focus:ring-emerald-100 transition-all outline-none font-light resize-none"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-light">
                    {message}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full md:w-auto px-12 py-4 rounded-full border border-[#1a2e23] bg-[#1a2e23] text-[11px] font-bold uppercase tracking-[0.3em] text-white hover:bg-[#2d4a3b] transition-all duration-300 matte-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-[#d4e4dc] flex flex-col md:flex-row justify-between gap-8 opacity-60">
           <div>
             <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1a2e23] mb-4">Availability</h3>
             <p className="text-sm font-light text-[#5c7a6b]">Current Wait Time: ~2-3 Business Days</p>
           </div>
           <div>
             <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1a2e23] mb-4">Timezone</h3>
             <p className="text-sm font-light text-[#5c7a6b]">Operating primarily in North American Eastern Time (ET)</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
