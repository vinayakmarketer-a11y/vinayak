import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';

export default function About() {
  return (
    <section 
      id="about" 
      className="py-24 bg-[#090514] border-b border-purple-950/40 relative z-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            id="about-tag"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/30 px-3.5 py-1.5 rounded-full inline-block mb-3">
              About CyberWise Skillsversity
            </span>
          </motion.div>
          <motion.h2 
            className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            id="about-title"
          >
            Your Gateway to a Successful Digital Marketing Career
          </motion.h2>
          <div className="h-1.5 w-20 bg-[#a855f7] mx-auto mt-4 rounded-full shadow-lg shadow-purple-500/50" />
        </div>

        {/* Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Brand Promise */}
          <motion.div 
            className="lg:col-span-5 grid grid-cols-2 gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            id="about-visual"
          >
            <div className="p-6 bg-[#12092b]/40 border border-purple-950/60 rounded-2xl flex flex-col justify-between h-44 shadow-lg group hover:border-[#7c3aed]/50 hover:bg-[#12092b] transition-all duration-300">
              <div className="bg-purple-950 text-[#c084fc] p-2.5 rounded-xl w-fit border border-purple-800/30">
                <LucideIcon name="Rocket" size={20} />
              </div>
              <div>
                <h4 className="text-white font-display font-black text-lg leading-tight">Career Focused</h4>
                <p className="text-slate-400 text-xs mt-1">Acquire employment-ready skills verified by actual marketing agencies.</p>
              </div>
            </div>

            <div className="p-6 bg-[#12092b]/40 border border-purple-950/60 rounded-2xl flex flex-col justify-between h-44 shadow-lg mt-6 group hover:border-[#d946ef]/50 hover:bg-[#12092b] transition-all duration-300">
              <div className="bg-purple-950 text-[#d946ef] p-2.5 rounded-xl w-fit border border-purple-800/30">
                <LucideIcon name="Laptop" size={20} />
              </div>
              <div>
                <h4 className="text-white font-display font-black text-lg leading-tight">Hands-On Practice</h4>
                <p className="text-slate-400 text-xs mt-1">Zero pure theory. You practice live on web builds and active search consoles.</p>
              </div>
            </div>

            <div className="p-6 bg-[#12092b]/40 border border-purple-950/60 rounded-2xl flex flex-col justify-between h-44 shadow-lg group hover:border-[#a855f7]/50 hover:bg-[#12092b] transition-all duration-300">
              <div className="bg-purple-950 text-[#a855f7] p-2.5 rounded-xl w-fit border border-purple-800/30">
                <LucideIcon name="Compass" size={20} />
              </div>
              <div>
                <h4 className="text-[#cbd5e1] font-display font-black text-lg leading-tight">Freelance Guide</h4>
                <p className="text-slate-400 text-xs mt-1">Establish reliable online setups and bid confidently for foreign clients.</p>
              </div>
            </div>

            <div className="p-6 bg-[#12092b]/40 border border-purple-950/60 rounded-2xl flex flex-col justify-between h-44 shadow-lg mt-6 group hover:border-indigo-500/50 hover:bg-[#12092b] transition-all duration-300">
              <div className="bg-purple-950 text-indigo-400 p-2.5 rounded-xl w-fit border border-[#3b0764]/40">
                <LucideIcon name="Award" size={20} />
              </div>
              <div>
                <h4 className="text-white font-display font-black text-lg leading-tight">Regional Hub</h4>
                <p className="text-slate-400 text-xs mt-1">We are pridefully based inside the thriving heart of Perinthalmanna.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Info */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-slate-300"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="about-content"
          >
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight">
              Empowering the Next Generation of Marketers in Malappuram
            </h3>
            
            <p className="font-sans text-slate-300 leading-relaxed text-base">
              CyberWise Skillsversity is a career-focused Digital Marketing Training Institute located 
              in Perinthalmanna, Malappuram. Our absolute mission is to equip students with the practical skills 
              and actual industry knowledge demanded in today's rapid digital world.
            </p>

            <p className="font-sans text-slate-450 leading-relaxed text-sm text-slate-400">
              We focus heavily on hands-on learning, real-world client campaigns, and market-relevant 
              training that fully prepares students for jobs, remote freelancing, and digital entrepreneurship. 
              We don't force you to read outdated textbooks. Instead, you design actual lead funnels.
            </p>

            <p className="font-sans text-slate-300 leading-relaxed text-base font-normal">
              Whether you are an ambitious student, a recent graduate looking for their first breakthrough, 
              a local business owner needing direct leads, or an aspiring freelancer wanting offshore work, 
              our curriculum is uniquely engineered to match your core career goals.
            </p>

            {/* Strategic highlights bullet blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-purple-950/60">
              <div className="flex items-center space-x-3 text-slate-200">
                <div className="p-1 rounded-full bg-purple-950 text-[#c084fc] border border-purple-900/40">
                  <LucideIcon name="Check" size={16} />
                </div>
                <span className="font-sans text-sm font-black">Located in Perinthalmanna</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-200">
                <div className="p-1 rounded-full bg-purple-950 text-[#c084fc] border border-purple-900/40">
                  <LucideIcon name="Check" size={16} />
                </div>
                <span className="font-sans text-sm font-black">100% Student Career Support</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-200">
                <div className="p-1 rounded-full bg-purple-950 text-[#c084fc] border border-purple-900/40">
                  <LucideIcon name="Check" size={16} />
                </div>
                <span className="font-sans text-sm font-black">Real active budget campaigns</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-200">
                <div className="p-1 rounded-full bg-purple-950 text-[#c084fc] border border-purple-900/40">
                  <LucideIcon name="Check" size={16} />
                </div>
                <span className="font-sans text-sm font-black">Comprehensive AI workflows</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
