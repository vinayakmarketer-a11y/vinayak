import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import WhyChooseUs from './components/WhyChooseUs';
import SuccessStories from './components/SuccessStories';
import Placement from './components/Placement';
import JoinProfiles from './components/JoinProfiles';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LeadsDashboard from './components/LeadsDashboard';
import LucideIcon from './components/LucideIcon';
import { LeadSubmission } from './types';

const STORAGE_KEY = 'cyberwise_leads_v1';

const MOCK_LEADS: LeadSubmission[] = [
  {
    id: 'lead-mock-1',
    fullName: 'Jithin Lal',
    phone: '+91 94950 12345',
    email: 'jithinlal24@gmail.com',
    course: 'Digital Marketing Master Program',
    message: 'Hi CyberWise, is there an active weekend batch available for working professionals?',
    timestamp: '2026-06-21, 10:15 AM',
    status: 'New'
  },
  {
    id: 'lead-mock-2',
    fullName: 'Dr. Shubeer Hussain',
    phone: '+91 90480 98765',
    email: 'shubeerclinic@gmail.com',
    course: 'Google Ads (PPC)',
    message: 'I own a diagnostics clinic in Perinthalmanna and want to master local search ads coordinates or hire a digital marketing consult.',
    timestamp: '2026-06-21, 11:02 AM',
    status: 'Interested'
  }
];

export default function App() {
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [isLeadsOpen, setIsLeadsOpen] = useState(false);
  
  // Prefill states triggered by Hero / Course card button clicks
  const [prefillMessage, setPrefillMessage] = useState('');
  const [prefillCourse, setPrefillCourse] = useState('');

  // Submit success modal dialog
  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);

  // Load leads from storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setLeads(JSON.parse(stored));
      } else {
        // Hydrate with high-value testing mock templates
        setLeads(MOCK_LEADS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_LEADS));
      }
    } catch {
      setLeads(MOCK_LEADS);
    }
  }, []);

  // Save leads to storage helper
  const updateStorageAndState = (newLeads: LeadSubmission[]) => {
    setLeads(newLeads);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newLeads));
    } catch (e) {
      console.error('Failed to write storage:', e);
    }
  };

  // 1. Submit form lead
  const handleInquirySubmit = (formData: { fullName: string; phone: string; email: string; course: string; message: string }) => {
    const formattedDate = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}`,
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      course: formData.course,
      message: formData.message,
      timestamp: formattedDate,
      status: 'New'
    };

    updateStorageAndState([newLead, ...leads]);
    setSubmittedLead(newLead);
  };

  // 2. Prefill trigger helper
  const handlePrefillAction = (msg: string = '', courseVal: string = '') => {
    if (msg) setPrefillMessage(msg);
    if (courseVal) setPrefillCourse(courseVal);

    // Smoothly route viewport to form coordinates
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // 3. Clear prefills resets
  const handleClearPrefills = () => {
    setPrefillMessage('');
    setPrefillCourse('');
  };

  // 4. Delete single log
  const handleDeleteLead = (id: string) => {
    updateStorageAndState(leads.filter((l) => l.id !== id));
  };

  // 5. Clear all storage logs
  const handleClearAllLeads = () => {
    if (window.confirm('Are you absolutely sure you want to purge all submitted Leads? This action is irreversible.')) {
      updateStorageAndState([]);
    }
  };

  // 6. Update status workflow
  const handleUpdateStatus = (id: string, status: LeadSubmission['status']) => {
    updateStorageAndState(
      leads.map((l) => (l.id === id ? { ...l, status } : l))
    );
  };

  return (
    <div className="bg-[#090514] min-h-screen text-slate-100 selection:bg-purple-600 selection:text-white" id="root-layout">
      
      {/* Top sticky Navbar */}
      <Navbar 
        onOpenLeads={() => setIsLeadsOpen(true)} 
        leadsCount={leads.length} 
      />

      {/* Main sections sequence */}
      <main className="relative pb-0">
        
        {/* HERO */}
        <Hero onActionClick={(msg) => handlePrefillAction(msg, 'Digital Marketing Master Program')} />
        
        {/* ABOUT */}
        <About />

        {/* INTERACTIVE COURSES */}
        <Courses onModulePrefill={(title) => handlePrefillAction(`Hi, I am interested in training packages or sessions covering the ${title} module!`, title)} />

        {/* WHY CHOOSE US */}
        <WhyChooseUs />

        {/* VERIFIED SUCCESS STORIES */}
        <SuccessStories />

        {/* PLACEMENT & RECRUITS ROADMAP */}
        <Placement />

        {/* ELIGIBLE COHORTS AUDIENCE */}
        <JoinProfiles />

        {/* HELP DESK FAQs */}
        <FAQ />

        {/* INTAKE FORM INTERACTION */}
        <Contact 
          onFormSubmit={handleInquirySubmit}
          prefillMessage={prefillMessage}
          prefillCourse={prefillCourse}
          onClearPrefills={handleClearPrefills}
        />

      </main>

      {/* FOOTER */}
      <Footer />

      {/* ADMIN LEADS LOGS DRAWER SIDEBAR */}
      <LeadsDashboard 
        isOpen={isLeadsOpen}
        onClose={() => setIsLeadsOpen(false)}
        leads={leads}
        onClearLeads={handleClearAllLeads}
        onDeleteLead={handleDeleteLead}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* LEAD SUBMISSION COMPLETE DIALOG PANEL */}
      <AnimatePresence>
        {submittedLead && (
          <>
            {/* Backdrop overlays */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSubmittedLead(null)}
              className="fixed inset-0 bg-slate-900 z-50 pointer-events-auto"
              id="success-alert-backdrop"
            />

            {/* Notification alert container */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 20, stiffness: 180 }}
                className="w-full max-w-md bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl text-center space-y-6 shadow-2xl relative overflow-hidden text-slate-800"
                id="success-alert-modal"
              >
                {/* Decorative particles */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl" />

                {/* Checked badge graphic */}
                <div className="mx-auto h-16 w-16 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10">
                  <LucideIcon name="CheckCircle2" size={32} />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                    Inquiry Standard Logged!
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-650 leading-relaxed max-w-sm mx-auto">
                    Thank you, <strong>{submittedLead.fullName}</strong>. Your inquiries relative to: 
                    <span className="text-blue-600 block mt-1.5 font-semibold">"{submittedLead.course}"</span> 
                    have been received successfully.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60 text-left space-y-2 text-xs font-sans">
                  <span className="text-slate-400 block font-mono uppercase font-bold text-[10px]">What happens next?</span>
                  <div className="flex items-center space-x-2 text-slate-600">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span>Our placement expert will email your prospectus folder.</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-600">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span>A direct booking link will reach your WhatsApp line.</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSubmittedLead(null);
                      setIsLeadsOpen(true);
                    }}
                    className="w-full py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-sans text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    id="btn-alert-inspect-leads"
                  >
                    <LucideIcon name="Settings" size={14} />
                    <span>Inspect Leads Monitor</span>
                  </button>

                  <button
                    onClick={() => setSubmittedLead(null)}
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-sm tracking-wide transition-colors shadow-lg shadow-blue-500/15 cursor-pointer"
                    id="btn-alert-close"
                  >
                    Got it, Thanks!
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
