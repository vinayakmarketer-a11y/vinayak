import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import { HERO_HIGHLIGHTS } from '../data';

interface HeroProps {
  onActionClick: (prefillMsg?: string) => void;
}

export default function Hero({ onActionClick }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  // Border colors for accent-cards matching theme
  const borderColors = [
    'border-l-[#f59e0b]', // Amber
    'border-l-[#10b981]', // Green
    'border-l-[#8b5cf6]', // Purple
    'border-l-[#ef4444]', // Red
    'border-l-[#3b82f6]', // Blue
    'border-l-[#ec4899]', // Pink
    'border-l-[#06b6d4]'  // Cyan
  ];

  return (
    <section 
      id="hero"
      className="relative min-h-screen bg-[#090514] pt-28 pb-20 flex items-center overflow-hidden bg-slate-dots"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/12 w-112 h-112 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-slow" />
      
      {/* Light Grid Overlay Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b076440_1px,transparent_1px),linear-gradient(to_bottom,#3b076440_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Copy Banner */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            id="hero-banner-main"
          >
            {/* Location Pill */}
            <div className="inline-flex items-center space-x-2 bg-purple-950/50 border border-purple-900/30 px-3.5 py-1.5 rounded-full text-[#c084fc] font-sans text-xs font-black uppercase tracking-wider shadow-xs shadow-purple-950/20" id="hero-badge-location">
              <LucideIcon name="MapPin" size={14} className="text-[#a855f7]" />
              <span>Perinthalmanna, Kerala</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white" id="hero-title">
              Become a <span className="bg-gradient-to-r from-[#a855f7] via-[#d946ef] to-[#c084fc] bg-clip-text text-transparent font-black">Professional</span> <br className="hidden sm:inline" />
              Digital Marketer
            </h1>

            <p className="font-sans text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0" id="hero-desc-1">
              Master modern marketing from industry experts. Practical training with live projects, internships, and 100% placement assistance.
            </p>

            <p className="font-sans text-sm text-slate-450 max-w-xl mx-auto lg:mx-0 leading-relaxed border-l-2 border-[#a855f7] pl-4 text-slate-400" id="hero-desc-2">
              <strong className="text-white font-extrabold">CyberWise Skillsversity</strong> is Malappuram's leading premier Digital Marketing 
              Training Institute. We empower students, graduates, job seekers, and entrepreneurs with modern marketing superpowers.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4" id="hero-actions">
              <button
                onClick={() => onActionClick('Hi! I want to enroll in the Digital Marketing Master Program.')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-sans font-black vibrant-gradient text-white transition-all duration-300 hover:scale-103 active:scale-97 shadow-xl shadow-purple-950 hover:shadow-2xl cursor-pointer flex items-center justify-center space-x-2"
                id="btn-hero-enroll"
              >
                <span>Enroll Now</span>
                <LucideIcon name="Rocket" size={18} />
              </button>

              <button
                onClick={() => onActionClick('Hi! I would like to book a Free Demo Class at CyberWise Skillsversity.')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-sans font-black border border-purple-900/30 bg-purple-950/35 hover:bg-purple-950/50 text-purple-200 hover:text-white transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-sm"
                id="btn-hero-demo"
              >
                <LucideIcon name="Calendar" size={18} className="text-[#a855f7]" />
                <span>Book Free Demo Class</span>
              </button>
            </div>

            {/* Micro Stats trust factors */}
            <div className="pt-8 border-t border-purple-950/60 flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-10 text-slate-300" id="hero-stats">
              <div className="text-center lg:text-left">
                <p className="text-3xl font-display font-black text-[#a855f7] tracking-tight">100%</p>
                <p className="text-xs text-slate-400 font-sans tracking-wide uppercase font-extrabold">Hands-on Craft</p>
              </div>
              <div className="text-center lg:text-left h-8 w-px bg-purple-950/60 self-center hidden sm:block" />
              <div className="text-center lg:text-left">
                <p className="text-3xl font-display font-black text-[#a855f7] tracking-tight">AI+</p>
                <p className="text-xs text-slate-400 font-sans tracking-wide uppercase font-extrabold">Integrated Tools</p>
              </div>
              <div className="text-center lg:text-left h-8 w-px bg-purple-950/60 self-center hidden sm:block" />
              <div className="text-center lg:text-left">
                <p className="text-3xl font-display font-black text-[#a855f7] tracking-tight">1-on-1</p>
                <p className="text-xs text-slate-400 font-sans tracking-wide uppercase font-extrabold">Freelance Coach</p>
              </div>
            </div>
          </motion.div>

          {/* Right Highlights Cards Grid */}
          <motion.div 
            className="lg:col-span-12 xl:col-span-5 w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            id="hero-highlights"
          >
            <div className="bg-[#12092b] border border-purple-950/70 p-6 sm:p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-600/5 rounded-full blur-xl" />
              <div className="flex items-center justify-between pb-4 border-b border-purple-950/50 mb-6">
                <h3 className="font-display font-black text-xl text-white flex items-center gap-2">
                  <LucideIcon name="Sparkles" className="text-[#a855f7] animate-pulse" size={20} />
                  <span>Why Choose Us</span>
                </h3>
                <span className="text-xs font-mono text-purple-300 bg-purple-950/60 border border-purple-900/60 px-2.5 py-1 rounded-full font-black">
                  7 Core Pillars
                </span>
              </div>

              {/* Pillars list */}
              <motion.div 
                className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scroll"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                id="hero-pillars-container"
              >
                {HERO_HIGHLIGHTS.map((item, idx) => {
                  const borderClass = borderColors[idx % borderColors.length];
                  return (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      className={`flex items-start space-x-3.5 p-3 rounded-xl bg-purple-950/20 hover:bg-purple-950/40 transition-all border-y border-r border-purple-950/50 border-l-4 ${borderClass} shadow-xs group`}
                      id={`hero-pillar-item-${item.id}`}
                    >
                      <div className="flex-shrink-0 bg-purple-950 group-hover:bg-purple-900 duration-200 p-2 rounded-lg text-purple-400 mt-0.5">
                        <LucideIcon name={item.iconName} size={15} />
                      </div>
                      <div>
                        <h4 className="font-sans font-black text-sm text-slate-100 group-hover:text-[#c084fc] transition-colors">
                          {item.text}
                        </h4>
                        <p className="text-xs text-slate-400 font-sans mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </div>
                      <div className="ml-auto text-purple-400 group-hover:translate-x-1 transition-transform self-center">
                        <LucideIcon name="Check" size={14} className="text-[#a855f7]" />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
