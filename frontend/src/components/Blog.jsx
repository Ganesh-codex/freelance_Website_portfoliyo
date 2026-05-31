import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { API_BASE_URL } from '../config';

const Blog = () => {
  const [blogs, setBlogs] = useState([
    {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
      category: 'Web Development',
      title: 'Why Every Business Needs A Modern Website In 2026',
      description: 'Modern websites help businesses build trust, improve online visibility, and convert visitors into customers faster.',
      date: 'May 2026',
      readTime: '5 min read'
    },
    {
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop',
      category: 'React Development',
      title: 'Benefits Of React Development For Modern Startups',
      description: 'React helps businesses create fast, scalable, and highly interactive web applications with better user experience.',
      date: 'May 2026',
      readTime: '4 min read'
    },
    {
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop',
      category: 'UI/UX Design',
      title: 'How UI/UX Design Improves Customer Experience',
      description: 'Creative and user-friendly interfaces increase engagement, improve navigation, and grow business conversions.',
      date: 'May 2026',
      readTime: '6 min read'
    }
  ]);

  useEffect(() => {
    // Fetch dynamic blog posts from MERN server
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/blog`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setBlogs(data);
          }
        }
      } catch (error) {
        console.log('Using local mock fallback for blog posts');
      }
    };
    fetchBlogs();
  }, []);

  return (
    <section id="blog" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-all duration-300">
      
      {/* Background gradients */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-brand-light/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-brand-medium/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-brand-light/20 dark:bg-brand-light/10 border border-brand-light/30 text-brand-dark dark:text-brand-light text-sm font-semibold">
            📰 Latest Articles
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Insights, Ideas &{' '}
            <span className="block mt-1 bg-gradient-to-r from-brand-dark via-brand-medium to-brand-light bg-clip-text text-transparent dark:from-brand-light dark:to-white">
              Modern Web Trends
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Explore modern web development, React, UI/UX, and digital business insights from GK Technologies.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="mt-16 grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {blogs.map((post) => (
            <article
              key={post.title}
              className="group relative overflow-hidden rounded-[30px] border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-xl shadow-lg hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              {/* Card Image */}
              <div className="overflow-hidden h-[240px] relative">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>

              {/* Card Body */}
              <div className="p-7">
                <div className="inline-flex px-4 py-1.5 rounded-full bg-brand-dark/10 dark:bg-brand-light/15 text-brand-dark dark:text-brand-light text-xs font-semibold">
                  {post.category}
                </div>

                <h3 className="mt-5 text-2xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-brand-medium dark:group-hover:text-brand-light transition-all">
                  {post.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {post.description}
                </p>

                {/* Metadata Row */}
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} />
                    {post.readTime}
                  </div>
                </div>

                {/* Read Button */}
                <button
                  disabled
                  className="mt-7 flex items-center gap-2 font-bold text-brand-dark dark:text-brand-light opacity-65 cursor-not-allowed text-sm"
                >
                  Full Article Coming Soon
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Floating blur decorative blob inside */}
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-brand-light/5 blur-3xl" />
            </article>
          ))}
        </div>

        {/* Bottom CTA Block */}
        <div className="mt-20 text-center">
          <div className="inline-block rounded-[35px] border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-xl px-8 py-10 shadow-xl max-w-4xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Want More Web Insights?
            </h3>
            <p className="mt-4 max-w-2xl mx-auto text-slate-600 dark:text-slate-300">
              Stay updated with modern web development, React trends, UI/UX strategies, and business growth ideas.
            </p>
            <button
              disabled
              className="mt-6 px-8 py-4 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold opacity-60 cursor-not-allowed shadow-md"
            >
              More Articles Coming Soon
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Blog;
