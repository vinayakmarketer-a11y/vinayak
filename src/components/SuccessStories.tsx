import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { SUCCESS_STORIES } from '../data';

export default function SuccessStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? SUCCESS_STORIES.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === SUCCESS_STORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      id="success" 
      className="py-24 bg-[#090514] border-b border-purple-950/40 relative overflow-hidden bg-slate-dots"
    >
      <div className="absolute top-1/4 right-5 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-5 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="success-badge"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/30 px-3 py-1.5 rounded-full inline-block mb-3">
              Student Success Stories
            </span>
          </motion.div>
          <motion.h2 
            className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="success-title"
          >
            What Our Students Say
          </motion.h2>
          <p className="mt-4 font-sans text-slate-300 text-sm leading-relaxed" id="success-subtitle">
            Read stories of students, local shop owners, and consultants who transformed their career 
            outlooks with our hands-on training methodology.
          </p>
          <div className="h-1.5 w-20 bg-[#a855f7] mx-auto mt-4 rounded-full shadow-lg shadow-purple-500/50" />
        </div>

        {/* Carousel Visual Frame */}
        <div className="max-w-4xl mx-auto relative" id="success-carousel-wrapper">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-[#12092b]/40 border border-purple-950 p-8 sm:p-12 rounded-3xl relative shadow-2xl overflow-hidden min-h-80 flex flex-col justify-between"
              id={`success-item-card-${activeIndex}`}
            >
              {/* Background oversized quote mark */}
              <div className="absolute top-6 right-8 text-purple-950/70 font-serif text-8xl font-black select-none pointer-events-none">
                “
              </div>

              {/* Star ratings */}
              <div className="flex items-center space-x-1 mb-6 text-yellow-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <LucideIcon key={idx} name="Star" size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Verified Quote copy */}
              <blockquote className="font-sans text-lg sm:text-xl text-[#cbd5e1] leading-relaxed font-bold italic relative mb-8">
                "{SUCCESS_STORIES[activeIndex].quote}"
              </blockquote>

              {/* Author profiles row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#1e114a]">
                <div className="flex items-center space-x-4">
                  {/* Avatar graphic placeholder with initial */}
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-[#a855f7] flex items-center justify-center font-display font-black text-white text-lg shadow-lg shadow-purple-950/50">
                    {SUCCESS_STORIES[activeIndex].initial}
                  </div>
                  <div>
                    <cite className="font-display font-black text-white tracking-wide block text-base not-italic">
                      {SUCCESS_STORIES[activeIndex].name}
                    </cite>
                    <span className="text-xs text-purple-305 text-purple-300 font-extrabold font-sans block mt-0.5">
                      {SUCCESS_STORIES[activeIndex].role}
                    </span>
                  </div>
                </div>

                {/* Verification flag */}
                <div className="flex items-center space-x-2 bg-purple-950/65 px-3.5 py-1.5 rounded-xl border border-purple-900/40 w-fit">
                  <div className="bg-emerald-950/80 text-emerald-400 p-0.5 rounded-full border border-emerald-900/40 flex items-center justify-center">
                    <LucideIcon name="Check" size={12} className="text-emerald-400" />
                  </div>
                  <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                    {SUCCESS_STORIES[activeIndex].location}, KL
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center space-x-2.5 mt-8" id="dots-container">
            {SUCCESS_STORIES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? 'w-8 bg-[#a855f7] shadow-md shadow-purple-500/50' : 'w-2.5 bg-purple-950 border border-purple-900/40 hover:bg-purple-800'
                }`}
                title={`Story ${idx + 1}`}
              />
            ))}
          </div>

          {/* Custom Arrows navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between items-center hidden xl:flex px-4 pointer-events-none">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-purple-950/85 border border-purple-900/40 hover:border-purple-600 text-slate-400 hover:text-white transition-all shadow-xl pointer-events-auto hover:-translate-x-1 cursor-pointer hover:bg-purple-900/40"
              title="Prev Testimonial"
            >
              <LucideIcon name="ChevronDown" size={24} className="rotate-90" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-purple-950/85 border border-purple-900/40 hover:border-purple-600 text-slate-400 hover:text-white transition-all shadow-xl pointer-events-auto hover:translate-x-1 cursor-pointer hover:bg-purple-900/40"
              title="Next Testimonial"
            >
              <LucideIcon name="ChevronDown" size={24} className="-rotate-90" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
