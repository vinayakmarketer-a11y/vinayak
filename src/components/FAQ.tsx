import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('f1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section 
      id="faq" 
      className="py-24 bg-[#090514] border-b border-purple-950/40 relative overflow-hidden bg-slate-dots"
    >
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="faq-badge"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/30 px-3 py-1.5 rounded-full inline-block mb-3">
              Help Desk FAQ
            </span>
          </motion.div>
          <motion.h2 
            className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            id="faq-title"
          >
            Frequently Asked Questions
          </motion.h2>
          <p className="mt-4 font-sans text-slate-300 text-sm leading-relaxed" id="faq-subtitle">
            Can't find the answers you need? Feel free to reach out directly using our email or online enquiry channels.
          </p>
          <div className="h-1.5 w-20 bg-[#a855f7] mx-auto mt-4 rounded-full shadow-lg shadow-purple-500/50" />
        </div>

        {/* Accordions Container */}
        <div className="space-y-4" id="faq-accordions-group">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'bg-[#12092b]/40 border-purple-600/60' : 'bg-[#12092b]/10 border-purple-950 hover:border-purple-800 shadow-xl'
                }`}
                id={`faq-item-${faq.id}`}
              >
                {/* Accordion Header bar */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 sm:px-8 flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-950/30 transition-colors"
                  id={`faq-btn-${faq.id}`}
                >
                  <span className={`font-display font-black text-base sm:text-lg transition-colors ${
                    isOpen ? 'text-[#c084fc]' : 'text-white'
                  }`}>
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-lg border transition-all duration-300 ${
                    isOpen ? 'rotate-180 text-white border-purple-600 bg-[#a855f7]' : 'bg-purple-950 text-slate-400 border-purple-900/40'
                  }`}>
                    <LucideIcon name="ChevronDown" size={16} />
                  </div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 sm:px-8 sm:pb-8 border-t border-purple-950/60 pt-4 text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
