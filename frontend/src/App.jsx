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
