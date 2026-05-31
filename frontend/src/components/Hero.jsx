import React, { useState, useEffect } from 'react';
import { Laptop, Atom, Palette, ShoppingBag, ArrowRight, Play, CheckCircle } from 'lucide-react';

const Hero = () => {
  const images = [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop'
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="home" className="relative overflow-hidden mt-[68px] min-h-[90vh] flex items-center py-16">
      
      {/* Dynamic Slide Images Background */}
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Visual Slide Background ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
            activeSlide === index ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-110 -z-10'
          }`}
        />
      ))}

      {/* Heavy overlays for dark premium text contrast */}
      <div className="absolute inset-0 bg-black/65 dark:bg-slate-950/80 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-brand-medium/40 to-transparent z-10" />

      {/* Floating Blur Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#5DF8D8]/10 blur-3xl z-10 animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-[#3B7597]/25 blur-3xl z-10" />

      {/* Main Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          
          {/* Left Text Block & Action CTAs */}
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white text-sm font-semibold animate-float">
              🚀 Modern Digital Agency
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
              We Build{' '}
              <span className="block mt-2 bg-gradient-to-r from-brand-light via-brand-accent to-white bg-clip-text text-transparent">
                Modern Websites
              </span>
              For Growing Businesses
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              We create responsive websites, React applications, UI/UX designs, and modern e-commerce solutions that help brands grow faster online.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#5DF8D8] text-slate-950 font-bold hover:scale-[1.04] transition-all duration-300 shadow-lg shadow-brand-light/20"
              >
                Get Started
                <ArrowRight size={18} />
              </a>

              <a
                href="#services"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white font-bold hover:bg-white/20 transition-all duration-300"
              >
                Explore Services
              </a>
            </div>

            {/* Quick Micro-Statistics Bar */}
            <div className="mt-14 grid grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">50+</h3>
                <p className="text-slate-300 text-xs sm:text-sm font-medium mt-1">Projects Built</p>
              </div>
              <div className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">100%</h3>
                <p className="text-slate-300 text-xs sm:text-sm font-medium mt-1">Responsive</p>
              </div>
              <div className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">24/7</h3>
                <p className="text-slate-300 text-xs sm:text-sm font-medium mt-1">Support</p>
              </div>
            </div>
          </div>

          {/* Right Floating Stack Visual */}
          <div className="relative flex justify-center items-center mt-12 lg:mt-0">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] h-[400px] sm:h-[460px] rounded-[40px] overflow-hidden border border-white/15 bg-white/5 backdrop-blur-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1000&auto=format&fit=crop"
                alt="Website Development Visual Preview"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            </div>

            {/* Floating Glass Badge 1 - React */}
            <div className="absolute -top-6 -left-6 sm:-left-10 p-4 rounded-2xl border border-white/15 bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-400/20 text-cyan-400 flex items-center justify-center animate-spin [animation-duration:10s]">
                <Atom size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">React.js</h4>
                <p className="text-[10px] text-slate-300 font-medium">Dynamic Interfaces</p>
              </div>
            </div>

            {/* Floating Glass Badge 2 - E-commerce */}
            <div className="absolute -bottom-6 -right-6 sm:-right-8 p-4 rounded-2xl border border-white/15 bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-400/20 text-emerald-400 flex items-center justify-center">
                <ShoppingBag size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">E-commerce</h4>
                <p className="text-[10px] text-slate-300 font-medium">Store Solutions</p>
              </div>
            </div>

            {/* Floating Glass Badge 3 - UI/UX Design */}
            <div className="absolute bottom-28 -left-8 sm:-left-12 p-4 rounded-2xl border border-white/15 bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-purple-400/20 text-purple-400 flex items-center justify-center">
                <Palette size={22} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">UI/UX Design</h4>
                <p className="text-[10px] text-slate-300 font-medium">Creative Interfaces</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
