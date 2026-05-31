import React, { useState, useEffect } from 'react';
import { ExternalLink, Layers, ArrowRight, Folder } from 'lucide-react';
import { API_BASE_URL } from '../config';

const Projects = () => {
  const [projects, setProjects] = useState([
    {
      image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=1200&auto=format&fit=crop',
      category: 'Web App',
      title: 'Voting Hub',
      description: 'A secure, dynamic online voting application featuring real-time ballot casting, voter verification, and live graphical results reporting.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS'],
      link: 'https://voting-hub-frontend.onrender.com/'
    },
    {
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
      category: 'CA Portal',
      title: 'UP Corporate Hub',
      description: 'A comprehensive corporate auditing portal and services platform designed for Chartered Accountants, facilitating secure client consulting schedules.',
      technologies: ['React', 'CSS Modules', 'Node.js', 'Express', 'MongoDB'],
      link: 'https://up-corporate-hub-2.onrender.com/'
    },
    {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      category: 'SaaS Dashboard',
      title: 'Novus Financial Analytics',
      description: 'Cryptocurrency and financial asset dashboard featuring high-speed charting APIs, customizable user parameters, and secure JWT authorization frameworks.',
      technologies: ['React', 'Chart.js', 'Node.js', 'Express', 'TailwindCSS'],
      link: '#'
    }
  ]);

  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    // Fetch live projects from MERN backend
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/projects`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setProjects(data);
          }
        }
      } catch (error) {
        console.log('Using local mock fallback for projects');
      }
    };
    fetchProjects();
  }, []);

  // Compute unique categories dynamically for filters
  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  // Filter projects by selected tab
  const filteredProjects = projects.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <section id="projects" className="relative py-24 overflow-hidden bg-white dark:bg-slate-950 transition-all duration-300">
      
      {/* Dynamic background blur containers */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-[#5DF8D8]/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-[#3B7597]/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-brand-light/20 dark:bg-brand-light/10 border border-brand-light/30 text-brand-dark dark:text-brand-light text-sm font-semibold">
            🎨 Portfolio Showcase
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Our Previous Work &{' '}
            <span className="block mt-1 bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light bg-clip-text text-transparent dark:from-brand-light dark:to-white">
              Success Stories
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Take a look at some of the premium websites, scalable applications, and UI/UX design systems we have built for clients globally.
          </p>
        </div>

        {/* Categories Toolbar Filter */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light text-white shadow-lg shadow-brand-medium/20 scale-105'
                  : 'bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="mt-16 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-[35px] border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 backdrop-blur-xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 flex flex-col h-full justify-between"
            >
              {/* Image Frame with Overlay Zoom */}
              <div className="overflow-hidden h-[240px] relative">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Visual Category Label */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-dark/80 backdrop-blur-md text-white text-xs font-bold shadow-md">
                  <Folder size={12} />
                  {project.category}
                </div>
              </div>

              {/* Card Contents */}
              <div className="p-7 flex-grow flex flex-col justify-between space-y-5 text-left">
                <div className="space-y-3">
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-brand-medium dark:group-hover:text-brand-light transition-all">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/60">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-250/20 dark:border-white/5 text-[11px] font-bold text-slate-600 dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* External Links */}
                  <div className="pt-1">
                    {project.link && project.link !== '#' ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-brand-medium dark:text-brand-light hover:underline group/btn cursor-pointer"
                      >
                        Visit Live Project
                        <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-all animate-pulse" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-500 cursor-not-allowed">
                        Case Study Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
