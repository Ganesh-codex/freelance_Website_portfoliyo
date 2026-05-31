import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, ShieldAlert } from 'lucide-react';

const Navbar = ({ currentTab, setCurrentTab }) => {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', target: 'home', isHash: true },
    { label: 'About', target: 'about', isHash: true },
    { label: 'Services', target: 'services', isHash: true },
    { label: 'Work', target: 'projects', isHash: true },
    { label: 'Blog', target: 'blog', isHash: true },
    { label: 'Contact', target: 'contact', isHash: true }
  ];

  const handleNavClick = (target, isHash) => {
    setIsOpen(false);
    if (isHash) {
      setCurrentTab('home');
      setTimeout(() => {
        const element = document.getElementById(target);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      setCurrentTab(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-slate-200/50 dark:border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('home', true)}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#093C5D] via-[#3B7597] to-[#5DF8D8] flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-105 transition-all duration-300">
            GK
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-medium dark:group-hover:text-brand-light transition-all">
              GK Technologies
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider -mt-1 uppercase">
              Modern Web Agency
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8 font-medium">
          {currentTab === 'home' ? (
            navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.target, link.isHash)}
                className="text-slate-600 dark:text-slate-300 hover:text-brand-medium dark:hover:text-brand-light transition-all relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-medium dark:after:bg-brand-light hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </button>
            ))
          ) : (
            <button
              onClick={() => setCurrentTab('home')}
              className="text-slate-600 dark:text-slate-300 hover:text-brand-medium dark:hover:text-brand-light transition-all"
            >
              ← Back To Home
            </button>
          )}
        </div>

        {/* Action Controls & Responsive Menu Toggle */}
        <div className="flex items-center gap-4">
          
          {/* Admin Dashboard Shield Lock */}
          <button
            onClick={() => setCurrentTab(currentTab === 'admin' ? 'home' : 'admin')}
            title="Admin Dashboard"
            className={`p-2.5 rounded-xl border transition-all duration-300 ${
              currentTab === 'admin'
                ? 'bg-red-500/10 border-red-500/30 text-red-500 scale-105 shadow-md'
                : 'border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            <ShieldAlert size={20} />
          </button>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun size={20} className="text-[#5DF8D8]" /> : <Moon size={20} />}
          </button>

          {/* Let's Talk CTA */}
          <button
            onClick={() => handleNavClick('contact', true)}
            className="hidden sm:inline-flex px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#093C5D] via-[#3B7597] to-[#5DF8D8] shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all duration-300"
          >
            Let's Talk
          </button>

          {/* Hamburger Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Dropdown Overlay */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 py-6 transition-all duration-300">
          <div className="flex flex-col gap-4 text-center">
            {currentTab === 'home' ? (
              navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.target, link.isHash)}
                  className="py-2.5 text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all"
                >
                  {link.label}
                </button>
              ))
            ) : (
              <button
                onClick={() => {
                  setCurrentTab('home');
                  setIsOpen(false);
                }}
                className="py-2.5 text-base font-semibold text-slate-700 dark:text-slate-200"
              >
                ← Back To Home
              </button>
            )}

            <button
              onClick={() => handleNavClick('contact', true)}
              className="mt-2 w-full py-3 rounded-full text-white font-bold bg-gradient-to-r from-[#093C5D] via-[#3B7597] to-[#5DF8D8]"
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
