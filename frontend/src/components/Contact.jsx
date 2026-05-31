import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../config';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Development',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null); // null, true, false
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setErrorMessage('');

    // Client-side validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setLoading(false);
      setSuccess(false);
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'Web Development',
          message: ''
        });
      } else {
        setSuccess(false);
        setErrorMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setSuccess(false);
      setErrorMessage('Server connection error. Please verify the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      icon: <Mail size={24} className="text-brand-medium dark:text-brand-light" />,
      label: 'Email Us',
      value: 'gktechnologies070@gmail.com',
      href: 'mailto:gktechnologies070@gmail.com'
    },
    {
      icon: <Phone size={24} className="text-brand-medium dark:text-brand-light" />,
      label: 'Call Us',
      value: '+91 8532983541',
      href: 'tel:+918532983541'
    },
    {
      icon: <MapPin size={24} className="text-brand-medium dark:text-brand-light" />,
      label: 'Location',
      value: '677, khora Colony, Sector 62A, Noida, Uttar Pradesh 201020',
      href: null
    },
    {
      icon: <Clock size={24} className="text-brand-medium dark:text-brand-light" />,
      label: 'Working Hours',
      value: 'Mon - Sat : 9AM - 7PM',
      href: null
    }
  ];

  return (
    <section id="contact" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-all duration-300">
      
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-brand-light/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-medium/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-brand-light/20 dark:bg-brand-light/10 border border-brand-light/30 text-brand-dark dark:text-brand-light text-sm font-semibold">
            📩 Contact Us
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Let’s Build Something{' '}
            <span className="block mt-1 bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light bg-clip-text text-transparent dark:from-brand-light dark:to-white">
              Amazing Together
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Have a project idea or business requirement? Let’s discuss and create modern digital solutions for your business.
          </p>
        </div>

        {/* Grid Layout (Left: Info, Right: Form) */}
        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Quick Contact Cards & WhatsApp Direct */}
          <div className="space-y-6">
            
            {/* Quick Cards Grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {contactCards.map((card, idx) => {
                const inner = (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-brand-light/20 flex items-center justify-center mb-4">
                      {card.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {card.label}
                    </h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm font-medium break-all">
                      {card.value}
                    </p>
                  </>
                );

                return card.href ? (
                  <a
                    key={idx}
                    href={card.href}
                    className="block rounded-3xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6 backdrop-blur-xl shadow-md hover:-translate-y-1.5 transition-all duration-300 hover:shadow-lg"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={idx}
                    className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6 backdrop-blur-xl shadow-md"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Socials & WhatsAppfrosted card */}
            <div className="rounded-[30px] border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 p-8 backdrop-blur-xl shadow-md space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Follow Us
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="#" className="px-5 py-2.5 rounded-2xl bg-brand-dark/10 dark:bg-brand-light/10 text-brand-dark dark:text-brand-light font-bold hover:scale-105 transition-all duration-200">
                    GitHub
                  </a>
                  <a href="#" className="px-5 py-2.5 rounded-2xl bg-brand-dark/10 dark:bg-brand-light/10 text-brand-dark dark:text-brand-light font-bold hover:scale-105 transition-all duration-200">
                    LinkedIn
                  </a>
                  <a href="https://www.instagram.com/ns_technologies26/" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-2xl bg-brand-dark/10 dark:bg-brand-light/10 text-brand-dark dark:text-brand-light font-bold hover:scale-105 transition-all duration-200">
                    Instagram
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800">
                <a
                  href="https://wa.me/918532983541?text=Hello%20NS%20Technologies%2C%20I%20want%20to%20build%20a%20website..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light text-white font-bold hover:scale-[1.02] shadow-lg transition-all duration-300"
                >
                  <MessageSquare size={20} />
                  Chat On WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form Block */}
          <div className="rounded-[35px] border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 p-8 sm:p-10 backdrop-blur-xl shadow-2xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Send Message
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm">
              Fill out the form and we’ll get back to you as soon as possible.
            </p>

            {/* Success / Error Banners */}
            {success === true && (
              <div className="mt-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-start gap-3 animate-float">
                <CheckCircle2 className="shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-bold text-sm">Success!</h4>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    Your query was successfully submitted. We will contact you soon!
                  </p>
                </div>
              </div>
            )}

            {success === false && (
              <div className="mt-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-start gap-3">
                <AlertCircle className="shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-bold text-sm">Error</h4>
                  <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                    {errorMessage}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5 text-left">
              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-brand-light transition-all duration-300 font-medium"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-brand-light transition-all duration-300 font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-brand-light transition-all duration-300 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Select Service
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-light transition-all duration-300 font-semibold cursor-pointer"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="React Development">React Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="E-commerce Website">E-commerce Website</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about your project or requirement..."
                  required
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-brand-light transition-all duration-300 resize-none font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light text-white font-bold hover:scale-[1.02] shadow-xl hover:shadow-brand-medium/20 hover:shadow-lg disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
