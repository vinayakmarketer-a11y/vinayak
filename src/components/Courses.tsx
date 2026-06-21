import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { COURSE_MODULES } from '../data';
import { CourseModule } from '../types';

interface CoursesProps {
  onModulePrefill: (moduleTitle: string) => void;
}

export default function Courses({ onModulePrefill }: CoursesProps) {
  const [selectedModule, setSelectedModule] = useState<CourseModule | null>(null);

  const handleApplyClick = (moduleTitle: string) => {
    onModulePrefill(moduleTitle);
    setSelectedModule(null); // Close modal
  };

  return (
    <section 
      id="courses" 
      className="py-24 bg-[#090514] relative border-b border-purple-950/40 overflow-hidden bg-slate-dots"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="courses-badge"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/30 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Curriculum Standard
            </span>
          </motion.div>
          <motion.h2 
            className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="courses-title"
          >
            Digital Marketing Master Program
          </motion.h2>
          <p className="mt-4 font-sans text-slate-300 text-sm sm:text-base leading-relaxed" id="courses-subtitle">
            A comprehensive, career-focused training program spanning 13 major modules. 
            Click any module below to inspect the key syllabus and skills you will master.
          </p>
          <div className="h-1.5 w-20 bg-[#a855f7] mx-auto mt-5 rounded-full shadow-lg shadow-purple-500/50" />
        </div>

        {/* Master Program Ribbon Info */}
        <div className="bg-[#12092b] border border-purple-950/75 shadow-2xl rounded-2xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6" id="master-info-card">
          <div className="space-y-4 text-center md:text-left">
            <span className="text-xs font-black bg-purple-950 text-purple-300 border border-purple-900/40 px-3 py-1 rounded-full uppercase tracking-wider">
              Program Highlights
            </span>
            <h3 className="font-display font-black text-xl sm:text-2xl text-white">
              All-In-One Academy Package
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Includes actual live client campaigns, resume development, 1-on-1 remote freelance proposals Coaching, 
              and global certification passes (Google Search, Meta Blueprint, HubSpot, etc.).
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono font-bold">
            <span className="bg-purple-950/50 border border-purple-900/30 text-slate-200 px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-xs">
              <LucideIcon name="Hourglass" className="text-[#a855f7]" size={14} />
              Practical Sprints
            </span>
            <span className="bg-purple-950/50 border border-purple-900/30 text-slate-200 px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-xs">
              <LucideIcon name="Award" className="text-[#a855f7]" size={14} />
              Dual Credentials
            </span>
            <span className="bg-purple-950/50 border border-purple-900/30 text-slate-200 px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-xs">
              <LucideIcon name="Users" className="text-[#a855f7]" size={14} />
              Small Batches
            </span>
          </div>
        </div>

        {/* Modules Interactive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="modules-grid">
          {COURSE_MODULES.map((module, i) => (
            <motion.div
              key={module.id}
              className="group p-6 bg-purple-950/20 hover:bg-purple-950/40 border border-purple-950/60 hover:border-[#7c3aed]/50 rounded-2xl shadow-lg card-vibrant-hover flex flex-col justify-between cursor-pointer relative overflow-hidden"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
              onClick={() => setSelectedModule(module)}
              whileHover={{ y: -4 }}
              id={`module-card-${module.id}`}
            >
              {/* Card visual highlight element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/5 to-indigo-505/5 rounded-full blur-xl group-hover:from-purple-500/10 transition-all duration-300" />
              
              <div>
                <div className="bg-purple-950 border border-purple-900/40 group-hover:border-purple-650 group-hover:bg-purple-900/50 text-[#c084fc] p-3 rounded-xl w-fit transition-all mb-5 shadow-xs">
                  <LucideIcon name={module.iconName} size={22} />
                </div>
                
                <h3 className="font-display font-black text-lg text-white group-hover:text-[#c084fc] transition-colors leading-snug">
                  {module.title}
                </h3>
                
                <p className="font-sans text-sm text-slate-400 mt-2.5 line-clamp-3 leading-relaxed">
                  {module.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-purple-950/50 flex items-center justify-between text-xs text-slate-400 font-semibold font-sans">
                <span className="text-[#a855f7] font-mono font-bold">
                  {module.skills.length} core topics
                </span>
                <span className="flex items-center gap-1 text-slate-400 group-hover:text-white transition-colors">
                  <span>Syllabus</span>
                  <LucideIcon name="ChevronDown" size={12} className="-rotate-90 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Detail Popover/Modal */}
      <AnimatePresence>
        {selectedModule && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModule(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 pointer-events-auto"
              id="module-modal-backdrop"
            />
            
            {/* Modal Drawer Dialog */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full max-w-2xl bg-[#12092b] border border-purple-950 rounded-2xl overflow-hidden shadow-2xl relative text-slate-100"
                id="module-modal-dialog"
              >
                {/* Header graphic */}
                <div className="bg-[#1a0f3c] p-6 sm:p-8 border-b border-purple-950/50 flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-purple-950 text-[#c084fc] p-3.5 rounded-xl border border-purple-900/40">
                      <LucideIcon name={selectedModule.iconName} size={28} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-purple-300 uppercase font-black block mb-1">
                        Course Module Details
                      </span>
                      <h3 className="font-display font-black text-xl sm:text-2xl text-white leading-tight">
                        {selectedModule.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedModule(null)}
                    className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-purple-950/50 transition-colors cursor-pointer"
                    id="btn-close-module-modal"
                  >
                    <LucideIcon name="X" size={20} />
                  </button>
                </div>

                {/* Body details */}
                <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto custom-scroll">
                  
                  {/* Detailed paragraph */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-wider font-mono text-[#a855f7] font-extrabold">
                      Overview
                    </h4>
                    <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
                      {selectedModule.details}
                    </p>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-wider font-mono text-[#a855f7] font-extrabold">
                      High-Value Skills Acquired
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="modal-skills-grid">
                      {selectedModule.skills.map((skill, index) => (
                        <div 
                          key={index} 
                          className="flex items-center space-x-2.5 p-3 bg-purple-950/40 rounded-xl border border-purple-950/60 shadow-xs"
                        >
                          <LucideIcon name="CheckCircle2" className="text-[#a855f7] flex-shrink-0" size={16} />
                          <span className="font-sans text-xs sm:text-sm text-slate-200 font-bold">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-purple-950/50 border border-purple-900/40 text-purple-300 text-xs leading-relaxed flex items-center gap-3 font-bold">
                    <LucideIcon name="Award" className="text-[#a855f7] flex-shrink-0" size={20} />
                    <span>This course module satisfies all criteria required for Google and Meta platform professional agency credentials.</span>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-6 bg-[#1a0f3c] border-t border-purple-950/50 flex flex-col sm:flex-row items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedModule(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-purple-900/40 text-slate-400 hover:text-white hover:bg-purple-950/40 text-sm font-black transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => handleApplyClick(selectedModule.title)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl vibrant-gradient text-white text-sm font-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-950/50 cursor-pointer"
                    id="btn-apply-module"
                  >
                    <span>Inquire About This Module</span>
                    <LucideIcon name="ArrowRight" size={16} />
                  </button>
                </div>

              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
