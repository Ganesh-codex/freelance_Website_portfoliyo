import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { ArrowRight, Check } from 'lucide-react';
import { API_BASE_URL } from '../config';

// Dynamic icon mapper that matches string names stored in MongoDB
const ServiceIcon = ({ name }) => {
  const IconComponent = Icons[name];
  if (!IconComponent) {
    // Return a default icon if not found
    return <Icons.Cpu size={30} />;
  }
  return <IconComponent size={30} />;
};

const Services = () => {
  const [services, setServices] = useState([
    {
      icon: 'Laptop',
      title: 'Web Development',
      description: 'Modern, responsive and high-performance websites built for startups and businesses.',
      price: 'Starting From ₹9,999',
      features: ['Responsive Design', 'Fast Performance', 'SEO Friendly', 'Modern UI']
    },
    {
      icon: 'Atom',
      title: 'React Development',
      description: 'Scalable React applications with smooth user experience and clean architecture.',
      price: 'Starting From ₹14,999',
      features: ['React.js', 'Reusable Components', 'API Integration', 'Dynamic UI']
    },
    {
      icon: 'Palette',
      title: 'UI/UX Design',
      description: 'Creative and user-focused interface designs that improve engagement and experience.',
      price: 'Custom Pricing',
      features: ['Modern Layouts', 'Mobile Friendly', 'User Experience', 'Creative Design']
    },
    {
      icon: 'ShoppingBag',
      title: 'E-commerce Websites',
      description: 'Professional online store solutions with payment integration and product management.',
      price: 'Starting From ₹24,999',
      features: ['Online Store', 'Payment Gateway', 'Responsive Design', 'Admin Dashboard']
    }
  ]);

  useEffect(() => {
    // Fetch dynamic services list from MERN API
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/services`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setServices(data);
          }
        }
      } catch (error) {
        console.log('Using local mock fallback for services details');
      }
    };
    fetchServices();
  }, []);

  return (
    <section id="services" className="relative py-24 overflow-hidden bg-white dark:bg-slate-950 transition-all duration-300">
      
      {/* Background gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-light/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-brand-medium/10 blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-brand-light/20 dark:bg-brand-light/10 border border-brand-light/30 text-brand-dark dark:text-brand-light text-sm font-semibold">
            💼 Our Services
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Solutions We Provide{' '}
            <span className="block mt-1 bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light bg-clip-text text-transparent dark:from-brand-light dark:to-white">
              For Modern Businesses
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            We create modern digital solutions that help businesses grow faster online with responsive websites, React applications, UI/UX design, and scalable e-commerce platforms.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((svc, idx) => (
            <div
              key={svc.title}
              className="group relative overflow-hidden rounded-[30px] border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 backdrop-blur-xl p-8 shadow-lg hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              {/* Internal card abstract bubble */}
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-brand-light/10 blur-3xl" />

              {/* Service Icon Box */}
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-dark via-brand-medium to-brand-light flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-all duration-300">
                <ServiceIcon name={svc.icon} />
              </div>

              {/* Title & Description */}
              <h3 className="relative z-10 mt-6 text-2xl font-bold text-slate-900 dark:text-white group-hover:text-brand-medium dark:group-hover:text-brand-light transition-all">
                {svc.title}
              </h3>
              <p className="relative z-10 mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {svc.description}
              </p>

              {/* Features Checklist */}
              <div className="relative z-10 mt-6 space-y-3">
                {svc.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-light/20 flex items-center justify-center text-brand-dark dark:text-brand-light">
                      <Check size={12} className="stroke-[3]" />
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing Tag */}
              <div className="relative z-10 mt-8 text-lg font-bold text-brand-dark dark:text-brand-light">
                {svc.price}
              </div>

              {/* CTA Button */}
              <a
                href="#contact"
                className="relative z-10 mt-6 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >
                Get Started
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Call-Out Banner */}
        <div className="mt-20 text-center">
          <div className="inline-block rounded-[35px] border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 backdrop-blur-xl px-8 py-10 shadow-xl max-w-4xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Ready To Build Your Next Project?
            </h3>
            <p className="mt-4 max-w-2xl mx-auto text-slate-600 dark:text-slate-300">
              Let’s create a modern and powerful digital experience for your business with GK Technologies Solutions.
            </p>
            <a
              href="#contact"
              className="inline-flex mt-6 px-8 py-4 rounded-full bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light text-white font-bold hover:scale-[1.04] transition-all duration-300 shadow-xl"
            >
              Contact Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
