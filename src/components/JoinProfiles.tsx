import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { WHO_CAN_JOIN } from '../data';

export default function JoinProfiles() {
  const [activeTab, setActiveTab] = useState(WHO_CAN_JOIN[0].id);

  const activeProfile = WHO_CAN_JOIN.find(p => p.id === activeTab) || WHO_CAN_JOIN[0];

  const skillHighlights: { [key: string]: string[] } = {
    'students': ['Social Content Planning', 'Canva Layout Actions', 'Basic WordPress Setup', 'YT Optimization'],
    'fresh-graduates': ['Google Analytics 4', 'SEO Technical Audits', 'Meta Conversions Pixel', 'Campaign Budgeting'],
    'job-seekers': ['Meta Converted Audiences', 'Search PPC Ad Accounts', 'Agency-Grade Case portfolios', 'Resume Design'],
    'entrepreneurs': ['Landing Page CRO', 'Lead Magnet Sequences', 'Organic Growth Pillars', 'Competitor Spy Tools'],
    'business-owners': ['Google Business Profiles', 'Targeted Local Area Ads', 'Frictionless Web Forms', 'ROI Dashboard Reporting'],
    'freelancers': ['Upwork Pitch proposals', 'Monthly Agency retainers', 'LinkedIn Cold Outreach', 'USD Client invoicing']
  };

  return (
    <section 
      id="audience" 
      className="py-24 bg-white border-b border-slate-100 relative overflow-hidden bg-slate-dots"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="audience-badge"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-blue-700 font-bold bg-blue-50 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Cohort Eligibility
            </span>
          </motion.div>
          <motion.h2 
            className="font-display font-medium text-3xl sm:text-4xl text-slate-900 tracking-tight font-black"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="audience-title"
          >
            Who Can Join CyberWise?
          </motion.h2>
          <p className="mt-4 font-sans text-slate-650 text-sm leading-relaxed" id="audience-subtitle">
            Digital marketing is the single most versatile corporate skill today. See how our Master Program 
            specifically transforms your personal career trajectory.
          </p>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-5xl mx-auto" id="audience-tabs-row">
          {WHO_CAN_JOIN.map((profile) => (
            <button
              key={profile.id}
              onClick={() => setActiveTab(profile.id)}
              className={`px-4 sm:px-5 py-3 rounded-xl font-sans text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 flex items-center space-x-2 cursor-pointer border ${
                activeTab === profile.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-500 shadow-md shadow-blue-200 scale-103'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
              }`}
              id={`tab-btn-${profile.id}`}
            >
              <LucideIcon name={profile.iconName} size={16} />
              <span>{profile.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Profile Detail Showcase */}
        <div className="max-w-5xl mx-auto bg-white border border-slate-150 p-8 sm:p-12 rounded-3xl shadow-lg relative overflow-hidden" id="audience-display-box">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              id="audience-active-detail"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100 shadow-xs">
                    <LucideIcon name={activeProfile.iconName} size={28} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-blue-700 uppercase font-bold block">
                      Target Audience Profile
                    </span>
                    <h3 className="font-display font-medium text-2xl sm:text-3xl text-slate-900 font-black">
                      For {activeProfile.title}
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed leading-7">
                  {activeProfile.description}
                </p>

                {/* Specific key benefit highlighted */}
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-start space-x-3">
                  <div className="p-1 px-1.5 bg-emerald-500 text-white rounded font-display font-bold text-xs uppercase tracking-wide mt-0.5">
                    Impact
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-emerald-800">
                    <strong>Core Advantage:</strong> {activeProfile.benefit}
                  </p>
                </div>
              </div>

              {/* Sidebar: Recommended priority modules */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-150 p-6 rounded-2xl space-y-4" id="audience-sidebar-skills">
                <h4 className="text-slate-900 font-display font-bold text-sm tracking-wide border-b border-slate-150 pb-2.5 flex items-center gap-2">
                  <LucideIcon name="Sparkles" size={16} className="text-blue-600" />
                  <span>Your Roadmap Priorities</span>
                </h4>
                
                <div className="space-y-3">
                  {(skillHighlights[activeProfile.id] || []).map((skill, index) => (
                    <div 
                      key={index} 
                      className="flex items-center space-x-3 p-2.5 rounded-lg bg-white border border-slate-100 shadow-xs hover:bg-slate-50 transition-colors"
                    >
                      <div className="h-5 w-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-650 font-mono text-[10px] font-bold">
                        0{index + 1}
                      </div>
                      <span className="font-sans text-xs sm:text-sm text-slate-700 font-semibold">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>

                <a 
                  href="#contact" 
                  className="mt-4 block w-full text-center bg-blue-600 hover:bg-blue-505 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer shadow-md shadow-blue-200"
                >
                  Book Priority Consultation
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
