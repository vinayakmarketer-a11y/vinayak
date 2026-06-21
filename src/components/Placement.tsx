import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import { PLACEMENT_CAREER_SUPPORT } from '../data';

const detailsMap: { [key: string]: { desc: string; detail: string; icon: string } } = {
  'Resume Building & Review': {
    desc: 'Craft an eye-catching, ATS-friendly resume.',
    detail: 'We redesign your mechanical experience into a high-converting resume highlighting Google ads budget controls and modern social funnels.',
    icon: 'FileText'
  },
  'Interactive Portfolio Development': {
    desc: 'Showcase real live campaign conversion metrics.',
    detail: 'Build a digital proof-of-work container containing your Google analytics dashboards, Canva templates, and WordPress creations to immediately impress hire committees.',
    icon: 'Palette'
  },
  'LinkedIn Profile Optimization': {
    desc: 'Attract recruiters organically through searches.',
    detail: 'Learn keyword configurations and profile structures that command passive outreach from agency recruiters across Cochin, Bangalore, and Dubai.',
    icon: 'Globe'
  },
  'Rigorous Mock Interview Preparation': {
    desc: 'Conquer both general & complex technical rounds.',
    detail: 'Conduct mock live roleplay calls answering complex questions about attribution, SEO structures, bid optimizations, and ROI calculations.',
    icon: 'Users'
  },
  'Guaranteed Internship Opportunities': {
    desc: 'Acquire direct corporate brand exposure.',
    detail: 'Gain verified internship experience with active local Malappuram digital structures to cement your practical understanding of agency workflows.',
    icon: 'Hourglass'
  },
  'Direct Local Job Assistance': {
    desc: 'Gain entry pathways to top regional agencies.',
    detail: 'We distribute your verified profile sheets directly to our network of local agency employers and traditional companies hiring in-house marketers.',
    icon: 'TrendingUp'
  },
  'One-on-One Freelancing Mentorship': {
    desc: 'Crack overseas high-retaining project briefs.',
    detail: 'Perfect direct cold outreach proposals, bid securely on Upwork, construct Fiverr packages, and learn to invoice foreign firms professionally.',
    icon: 'Briefcase'
  }
};

export default function Placement() {
  return (
    <section 
      id="placement" 
      className="py-24 bg-[#090514] border-b border-purple-950/40 relative overflow-hidden bg-slate-dots"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_100%,#7c3aed/5%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-center">
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/30 px-3 py-1.5 rounded-full inline-block">
              Career Pipeline Action
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight" id="placement-title">
              Complete Placement & <br className="hidden sm:inline" />
              Freelance Assistance
            </h2>
          </div>
          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed" id="placement-subtitle">
              We are unconditionally committed to helping students launch highly remunerative, successful careers. 
              Our service model doesn't stop at granting certification codes; we actively push you into work.
            </p>
          </div>
        </div>

        {/* Roadmap Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="placement-roadmap">
          {PLACEMENT_CAREER_SUPPORT.map((supportItem, index) => {
            const data = detailsMap[supportItem] || { 
              desc: 'Premium personalized guidance.', 
              detail: 'Structured support to fit individual students.', 
              icon: 'Award' 
            };
            return (
              <motion.div
                key={index}
                className="p-6 bg-[#12092b]/40 border border-purple-950 hover:border-purple-600/60 hover:bg-[#12092b] rounded-2xl flex flex-col justify-between group h-78 relative transition-all duration-300 shadow-xl hover:shadow-2xl"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index * 0.05, 0.4) }}
                id={`placement-card-${index}`}
              >
                {/* Step indicators */}
                <div className="absolute top-4 right-4 text-[10px] font-mono font-black text-purple-300 bg-purple-950/70 border border-purple-900/40 px-2 py-1 rounded">
                  STEP 0{index + 1}
                </div>

                <div>
                   <div className="bg-purple-950 text-[#c084fc] group-hover:bg-purple-900/50 p-2.5 rounded-xl w-fit transition-colors mb-5 shadow-xs border border-purple-800/30">
                    <LucideIcon name={data.icon} size={20} />
                  </div>
                  
                  <h3 className="font-display font-black text-base text-white group-hover:text-[#c084fc] transition-colors">
                    {supportItem}
                  </h3>
                  
                  <p className="font-sans text-[#a855f7] text-xs mt-1.5 font-black">
                    {data.desc}
                  </p>
                </div>

                <p className="font-sans text-slate-400 text-xs mt-4 leading-relaxed border-t border-purple-950/50 pt-4">
                  {data.detail}
                </p>
              </motion.div>
            );
          })}

          {/* Last Call to Action Visual Card */}
          <motion.div
            className="p-6 bg-[#1a0f3c] border border-purple-950 rounded-2xl flex flex-col justify-between h-78 relative group shadow-xl hover:shadow-2xl transition-all"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            id="placement-action-card"
          >
            <div className="space-y-3">
              <div className="bg-[#a855f7] text-white p-2.5 rounded-xl w-fit shadow-md shadow-purple-500/20">
                <LucideIcon name="Rocket" size={20} className="animate-bounce" />
              </div>
              <h3 className="font-display font-black text-lg text-white leading-tight">
                Ready to transform your lifestyle?
              </h3>
              <p className="font-sans text-slate-400 text-xs leading-relaxed">
                Connect directly with our training team right now to design your private roadmap.
              </p>
            </div>
            
            <a
              href="#contact"
              className="mt-4 bg-[#a855f7] hover:bg-purple-500 text-white text-center py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider block transition-all cursor-pointer shadow-lg shadow-purple-900/40"
            >
              Consult an Expert
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
