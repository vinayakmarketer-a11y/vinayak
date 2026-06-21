import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  return (
    <section 
      id="why-us" 
      className="py-24 bg-[#090514] border-b border-purple-950/40 relative overflow-hidden"
    >
      {/* Small background highlight blobs */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-purple-600/10 rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="whyus-badge"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/30 px-3 py-1.5 rounded-full inline-block mb-3">
              The CyberWise Commitment
            </span>
          </motion.div>
          <motion.h2 
            className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="whyus-title"
          >
            Why Choose CyberWise Skillsversity?
          </motion.h2>
          <p className="mt-4 font-sans text-slate-300 text-sm leading-relaxed" id="whyus-subtitle">
            We are dedicated to practical excellence. Explore our custom academy blueprint designed 
            exclusively to prepare you for immediate work.
          </p>
          <div className="h-1.5 w-20 bg-[#a855f7] mx-auto mt-4 rounded-full shadow-lg shadow-purple-500/50" />
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="whyus-grid">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.id}
              className="p-6 bg-[#12092b]/40 border border-purple-950 hover:border-purple-600/60 hover:bg-[#12092b] rounded-2xl flex flex-col justify-between group shadow-xl transition-all duration-300 relative overflow-hidden h-60"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.05, 0.45) }}
              whileHover={{ y: -4 }}
              id={`why-card-${item.id}`}
            >
              {/* Background aesthetic line */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-[#a855f7] group-hover:h-full transition-all duration-300" />

              <div>
                {/* Icon wrapper */}
                <div className="p-3 bg-purple-950 border border-purple-900/40 group-hover:border-purple-650 group-hover:bg-purple-900/50 text-[#c084fc] w-fit rounded-xl transition-all duration-300 mb-5 shadow-xs">
                  <LucideIcon name={item.iconName} size={20} />
                </div>

                <h3 className="font-display font-black text-lg text-white group-hover:text-[#c084fc] transition-colors">
                  {item.title}
                </h3>

                <p className="font-sans text-slate-400 text-xs sm:text-sm mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Little detail badge */}
              <div className="text-right text-xs font-mono font-bold text-slate-500 group-hover:text-[#c084fc]/70 transition-colors uppercase select-none mt-4">
                Pillar 0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
