import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { LeadSubmission } from '../types';

interface LeadsDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  leads: LeadSubmission[];
  onClearLeads: () => void;
  onDeleteLead: (id: string) => void;
  onUpdateStatus: (id: string, status: LeadSubmission['status']) => void;
}

export default function LeadsDashboard({
  isOpen,
  onClose,
  leads,
  onClearLeads,
  onDeleteLead,
  onUpdateStatus
}: LeadsDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLeads = leads.filter(
    (l) =>
      l.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.phone.includes(searchTerm)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950 z-50 pointer-events-auto"
            id="leads-backdrop"
          />

          {/* Drawer container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full md:w-160 bg-white border-l border-slate-200 text-slate-800 z-50 p-6 flex flex-col shadow-2xl h-full"
            id="leads-drawer-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl border border-blue-100 shadow-xs">
                  <LucideIcon name="Settings" className="animate-spin-slow text-blue-600" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 leading-tight">
                    Inquiry Leads Monitor
                  </h3>
                  <p className="text-xs text-slate-500 font-sans">
                    Testing panel displaying local forms submissions
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {leads.length > 0 && (
                  <button
                    onClick={onClearLeads}
                    className="p-2 px-3 bg-red-50 hover:bg-red-100 border border-red-150 rounded-xl text-red-650 hover:text-red-750 text-xs font-bold font-sans flex items-center gap-1 cursor-pointer transition-all"
                    id="btn-clear-all-leads"
                  >
                    <LucideIcon name="Trash2" size={12} />
                    <span>Clear All</span>
                  </button>
                )}
                
                <button
                  onClick={onClose}
                  className="p-2.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                  id="btn-close-leads"
                  title="Close panel"
                >
                  <LucideIcon name="X" size={18} />
                </button>
              </div>
            </div>

            {/* Search filtering */}
            <div className="py-5" id="leads-search-wrapper">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <LucideIcon name="Search" size={16} />
                </div>
                <input
                  type="text"
                  placeholder="Search submissions by student name, course or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-850 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-blue-105"
                />
              </div>
            </div>

            {/* Lead list content */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scroll" id="leads-list-viewer">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-20 px-4 space-y-3" id="leads-empty-state">
                  <div className="bg-slate-50 border border-slate-150 p-4 rounded-full w-fit mx-auto text-slate-400">
                    <LucideIcon name="AlertCircle" size={32} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-900">No entries logged yet</h4>
                    <p className="text-slate-500 text-xs max-w-sm mx-auto mt-1 leading-relaxed">
                      Please scroll down to the Contact Inquiry form, fill in details, and click "Submit Inquiry" to observe how leads are parsed in real time.
                    </p>
                  </div>
                </div>
              ) : (
                filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 relative group"
                    id={`lead-record-${lead.id}`}
                  >
                    {/* Delete button indicator */}
                    <button
                      onClick={() => onDeleteLead(lead.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer md:block hidden"
                      title="Delete log"
                    >
                      <LucideIcon name="Trash2" size={14} />
                    </button>
                    {/* Accessible Mobile delete button */}
                    <button
                      onClick={() => onDeleteLead(lead.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-lg text-red-600 bg-red-50 border border-red-200/40 md:hidden block cursor-pointer"
                      title="Delete log"
                    >
                      <LucideIcon name="Trash2" size={14} />
                    </button>

                    {/* Metadata top bar */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-semibold text-slate-900 text-sm">
                        {lead.fullName}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {lead.timestamp}
                      </span>
                    </div>

                    {/* Course marker */}
                    <div className="p-2.5 bg-white rounded-xl text-xs flex items-center justify-between border border-slate-150">
                      <div className="flex items-center space-x-2 text-slate-700">
                        <LucideIcon name="Award" className="text-blue-600" size={14} />
                        <span className="font-medium">{lead.course}</span>
                      </div>
                      
                      {/* Interactive lead status dropdown */}
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadSubmission['status'])}
                        className={`text-[10px] font-mono font-bold uppercase tracking-wide border rounded px-1.5 py-0.5 cursor-pointer focus:outline-none ${
                          lead.status === 'New' 
                            ? 'bg-blue-50 border-blue-200 text-blue-700' 
                            : lead.status === 'Interested'
                            ? 'bg-cyan-50 border-cyan-200 text-cyan-705 text-cyan-700'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Interested">Interested</option>
                        <option value="Contacted">Contacted</option>
                      </select>
                    </div>

                    {/* Message copy */}
                    {lead.message && (
                      <p className="font-sans text-slate-600 text-xs leading-relaxed bg-white p-3 rounded-xl border border-slate-100 italic">
                        "{lead.message}"
                      </p>
                    )}

                    {/* Access links */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-[11px] font-mono text-slate-500">
                      <a href={`tel:${lead.phone}`} className="flex items-center gap-1 hover:text-blue-650 transition-colors">
                        <LucideIcon name="Phone" size={10} className="text-slate-400" />
                        <span>{lead.phone}</span>
                      </a>
                      <a href={`mailto:${lead.email}`} className="flex items-center gap-1 hover:text-blue-650 transition-colors">
                        <LucideIcon name="Mail" size={10} className="text-slate-400" />
                        <span>{lead.email}</span>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer usage status */}
            <div className="pt-4 border-t border-slate-100 text-center text-slate-400 text-[10px] font-mono uppercase tracking-widest">
              Submissions count: {leads.length} | Sandbox environment
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
