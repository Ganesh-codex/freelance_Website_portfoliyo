import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import AdminInbox from './components/AdminInbox';
import { Github, Linkedin, Instagram, ArrowUp } from 'lucide-react';

function AppContent() {
  const [currentTab, setCurrentTab] = useState('home');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 flex flex-col justify-between">
      
      {/* Sticky Navbar */}
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Pages Content */}
      <main className="flex-grow">
        {currentTab === 'home' ? (
          <>
            <Hero />
            <About />
            <Services />
            <Projects />
            <Blog />
            <Contact />
          </>
        ) : (
          <AdminInbox />
        )}
      </main>

      {/* Frosted Glass Footer */}
      <footer className="relative overflow-hidden bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-12 transition-all duration-300">
        
        {/* Floating gradient visual circles */}
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-brand-light/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-brand-medium/5 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 items-start text-left">
            
            {/* Column 1: Branding info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#093C5D] via-[#3B7597] to-[#5DF8D8] flex items-center justify-center text-white font-bold text-base shadow-md">
                  GK
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    GK Technologies
                  </h2>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    Modern Web Agency
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                We create modern, responsive, and SEO-friendly websites with premium UI/UX experiences for businesses and startups.
              </p>

              {/* Social Icons row */}
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="p-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#093C5D] hover:text-white transition-all">
                  <Github size={16} />
                </a>
                <a href="#" className="p-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#3B7597] hover:text-white transition-all">
                  <Linkedin size={16} />
                </a>
                <a href="https://www.instagram.com/ns_technologies26/" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#5DF8D8] hover:text-slate-900 transition-all">
                  <Instagram size={16} />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li>
                  <a href="#home" onClick={() => setCurrentTab('home')} className="text-slate-600 dark:text-slate-400 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" onClick={() => setCurrentTab('home')} className="text-slate-600 dark:text-slate-400 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" onClick={() => setCurrentTab('home')} className="text-slate-600 dark:text-slate-400 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#projects" onClick={() => setCurrentTab('home')} className="text-slate-600 dark:text-slate-400 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#blog" onClick={() => setCurrentTab('home')} className="text-slate-600 dark:text-slate-400 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={() => setCurrentTab('home')} className="text-slate-600 dark:text-slate-400 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400 font-medium">
                <li className="hover:text-brand-medium dark:hover:text-brand-light transition-all cursor-pointer">Web Development</li>
                <li className="hover:text-brand-medium dark:hover:text-brand-light transition-all cursor-pointer">React Development</li>
                <li className="hover:text-brand-medium dark:hover:text-brand-light transition-all cursor-pointer">UI/UX Design</li>
                <li className="hover:text-brand-medium dark:hover:text-brand-light transition-all cursor-pointer">E-commerce Stores</li>
              </ul>
            </div>

            {/* Column 4: Contact details */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Contact Info
              </h3>
              <div className="text-sm font-medium space-y-3">
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Email</span>
                  <a href="mailto:gktechnologies070@gmail.com" className="text-slate-600 dark:text-slate-300 hover:text-brand-medium break-all">
                    gktechnologies070@gmail.com
                  </a>
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Phone</span>
                  <a href="tel:+918532983541" className="text-slate-600 dark:text-slate-300 hover:text-brand-medium">
                    +91 8532983541
                  </a>
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Location</span>
                  <p className="text-slate-600 dark:text-slate-300">
                    677, khora Colony, Sector 62A, Noida, Uttar Pradesh 201020
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Scroll to Top */}
          <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between gap-5">
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center md:text-left">
              © {new Date().getFullYear()} GK Technologies. All Rights Reserved.
            </p>

            <button
              onClick={scrollToTop}
              title="Scroll to Top"
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-medium hover:text-white transition-all shadow-md"
            >
              <ArrowUp size={16} />
            </button>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/918532983541?text=Hello%20GK%20Technologies%2C%20I%20want%20to%20build%20a%20website..."
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-white shadow-2xl hover:scale-110 hover:-translate-y-1 active:scale-95 hover:bg-emerald-600 transition-all duration-300 shadow-emerald-500/35"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.56 0 11.9-5.336 11.902-11.896a11.82 11.82 0 00-3.48-8.413Z"/>
        </svg>
      </a>

    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
