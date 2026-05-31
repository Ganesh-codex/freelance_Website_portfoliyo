import React, { useState, useEffect } from 'react';
import { Zap, Monitor, Sparkles, TrendingUp, Laptop, ShieldCheck } from 'lucide-react';
import { API_BASE_URL } from '../config';
import maheshImg from '../assets/Mahesh_Sharma.jpeg';
import kapilImg from '../assets/Kapil_Sharma.jpeg';
import ganeshImg from '../assets/Ganesh Pandey.png';

const About = () => {
  const [team, setTeam] = useState([
    {
      name: 'Mahesh Sharma',
      role: 'Senior Full Stack Developer',
      image: maheshImg,
      description: 'Expert in full-stack architecture, designing scalable cloud services, and leading tech-stack transformations.'
    },
    {
      name: 'Kapil',
      role: 'Frontend Developer',
      image: kapilImg,
      description: 'Specialized in crafting pixel-perfect, highly interactive, and responsive frontend interfaces using modern React.'
    },
    {
      name: 'Ganesh',
      role: 'Full Stack Developer',
      image: ganeshImg,
      description: 'Versatile engineer with expertise in seamless API integration, database management, and elegant UI implementation.'
    }
  ]);

  useEffect(() => {
    // Dynamically fetch team details from MERN server
    const fetchTeam = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/team`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setTeam(data);
          }
        }
      } catch (error) {
        console.log('Using local mock fallback for team details');
      }
    };
    fetchTeam();
  }, []);

  const pillars = [
    {
      icon: <Zap size={24} className="text-white" />,
      title: 'Fast Performance',
      description: 'Optimized websites with smooth and modern performance.'
    },
    {
      icon: <Monitor size={24} className="text-white" />,
      title: 'Responsive Design',
      description: 'Perfectly responsive websites for all screen sizes.'
    },
    {
      icon: <Sparkles size={24} className="text-white" />,
      title: 'Modern UI/UX',
      description: 'Creative and user-friendly modern interface designs.'
    },
    {
      icon: <TrendingUp size={24} className="text-white" />,
      title: 'SEO Friendly',
      description: 'Websites optimized for better search engine ranking.'
    }
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-all duration-300">
      
      {/* Background gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#5DF8D8]/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[#3B7597]/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Intro Section */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-brand-light/20 dark:bg-brand-light/10 border border-brand-light/30 text-brand-dark dark:text-brand-light text-sm font-semibold">
            ✨ About GK Technologies
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Building Modern Digital{' '}
            <span className="block mt-1 bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light bg-clip-text text-transparent dark:from-brand-light dark:to-white">
              Experiences For Businesses
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            GK Solutions is a modern web development agency founded by two passionate developers focused on building responsive, high-performance, and user-friendly digital solutions for startups and growing businesses.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition-all duration-300 shadow-md hover:shadow-xl"
            >
              <div className="w-14 h-14 mb-5 rounded-2xl bg-gradient-to-br from-brand-dark via-brand-medium to-brand-light flex items-center justify-center shadow-md group-hover:scale-105 transition-all">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Meet Our Team Sub-section */}
        <div className="mt-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-brand-medium/10 border border-brand-medium/20 text-brand-dark dark:text-brand-accent text-sm font-semibold">
              👋 Meet Our Team
            </div>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
              The Creative Minds Behind{' '}
              <span className="block mt-2 bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light bg-clip-text text-transparent dark:from-brand-light dark:to-white">
                GK Technologies
              </span>
            </h2>
          </div>

          {/* Team Profiles Grid */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {team.map((member, idx) => (
              <div
                key={member.name}
                className="relative overflow-hidden rounded-[35px] border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
              >
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-brand-light/10 blur-3xl" />
                
                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                  {/* Portrait Picture */}
                  <div className="w-28 h-28 rounded-3xl overflow-hidden border-4 border-brand-light/30 shadow-lg shrink-0">
                    <img
                      src={
                        member.name === 'Mahesh Sharma'
                          ? maheshImg
                          : member.name === 'Kapil'
                            ? kapilImg
                            : member.name === 'Ganesh'
                              ? ganeshImg
                              : member.image
                      }
                      alt={member.name}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        member.name === 'Mahesh Sharma'
                          ? 'scale-[1.3] object-center'
                          : member.name === 'Kapil'
                            ? 'object-[center_15%]'
                            : member.name === 'Ganesh'
                              ? 'object-center'
                              : 'object-center'
                      }`}
                      onError={(e) => {
                        const fallbacks = [
                          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
                        ];
                        e.target.src = fallbacks[idx % fallbacks.length];
                      }}
                    />
                  </div>

                  <div className="text-center sm:text-left">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    
                    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 rounded-full bg-brand-dark/10 dark:bg-brand-light/10 text-brand-dark dark:text-brand-light text-xs font-semibold">
                      {member.role.toLowerCase().includes('frontend') ? <Laptop size={14} /> : <ShieldCheck size={14} />}
                      {member.role}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {member.description}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
