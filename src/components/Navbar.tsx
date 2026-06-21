import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { LeadSubmission } from '../types';
import logoImg from '../assets/images/cyberwise_logo_1782068195487.jpg';

interface NavbarProps {
  onOpenLeads: () => void;
  leadsCount: number;
}

export default function Navbar({ onOpenLeads, leadsCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section highlighters
      const sections = ['hero', 'about', 'courses', 'why-us', 'success', 'audience', 'faq', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Courses', id: 'courses' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'Testimonials', id: 'success' },
    { label: 'Careers', id: 'audience' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'glass-nav text-white shadow-xl py-3 border-b border-purple-950/40' 
            : 'bg-[#090514]/40 backdrop-blur-md text-slate-100 py-4 border-b border-purple-950/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('hero')} 
              className="flex items-center space-x-2 text-left group"
              id="nav-logo"
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-xl transition-all shadow-md group-hover:scale-105 bg-slate-950 flex items-center justify-center border border-purple-900/30">
                <img
                  src={logoImg}
                  alt="CyberWise Logo"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className={`font-display font-black text-xl tracking-tight block leading-tight ${isScrolled ? 'text-white' : 'text-slate-100'}`}>
                  CyberWise
                </span>
                <span className="text-xs font-sans tracking-widest text-[#a855f7] block uppercase font-extrabold">
                  Skillsversity
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg font-sans text-sm font-extrabold transition-all duration-200 ${
                    activeSection === item.id
                      ? 'text-[#c084fc] bg-purple-950/65 border border-purple-900/40 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-purple-950/30'
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Leads Monitor */}
              <button
                onClick={onOpenLeads}
                className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-purple-950/30 transition-colors group cursor-pointer"
                title="View Submissions"
                id="btn-nav-leads"
              >
                <LucideIcon name="Settings" size={20} className="group-hover:rotate-45 transition-transform duration-300 text-slate-300" />
                {leadsCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-[10px] font-bold text-white animate-bounce">
                    {leadsCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleNavClick('contact')}
                className="vibrant-gradient text-white px-5 py-2 rounded-full font-sans text-sm font-black shadow-lg shadow-purple-900/45 hover:shadow-xl hover:shadow-purple-700/50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                id="btn-enroll-nav"
              >
                Enroll Now
              </button>
            </div>

            {/* Mobile Actions Block */}
            <div className="flex lg:hidden items-center space-x-3">
              {/* Mobile Leads Badge */}
              <button
                onClick={onOpenLeads}
                className="relative p-2 rounded-lg text-slate-500 hover:text-slate-850 hover:bg-slate-100/50 transition-colors cursor-pointer"
                id="btn-nav-leads-mobile"
              >
                <LucideIcon name="Settings" size={20} />
                {leadsCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[9px] font-bold text-white">
                    {leadsCount}
                  </span>
                )}
              </button>

              {/* Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 active:scale-95 cursor-pointer"
                id="btn-hamburger"
              >
                <LucideIcon name={mobileMenuOpen ? 'X' : 'Menu'} size={24} />
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden"
              id="mobile-drawer-backdrop"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#11072c] text-slate-100 z-50 p-6 flex flex-col shadow-2xl lg:hidden border-l border-purple-900/30"
              id="mobile-drawer"
            >
              <div className="flex items-center justify-between pb-6 border-b border-purple-950/40">
                <div className="flex items-center space-x-2">
                  <div className="relative h-8 w-8 overflow-hidden rounded-lg shadow-sm bg-slate-900 flex items-center justify-center border border-purple-800/40">
                    <img
                      src={logoImg}
                      alt="CyberWise Logo"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="font-display font-black uppercase tracking-wider text-sm text-[#cbd5e1]">
                    CyberWise<span className="text-[#a855f7] ml-1">Academy</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-md hover:bg-purple-950/50 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  id="btn-close-mobile-drawer"
                >
                  <LucideIcon name="X" size={20} />
                </button>
              </div>

              {/* Navigation list */}
              <div className="flex-1 overflow-y-auto py-6 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-extrabold transition-all duration-250 ${
                      activeSection === item.id
                        ? 'bg-purple-950/60 text-[#c084fc] border-l-4 border-[#a855f7]'
                        : 'text-slate-300 hover:bg-purple-950/35 hover:text-white'
                    }`}
                    id={`mobile-nav-link-${item.id}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Drawer footer */}
              <div className="pt-6 border-t border-purple-950/40 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLeads();
                  }}
                  className="flex items-center justify-center space-x-2 w-full border border-purple-900/40 hover:border-purple-800/60 py-3 rounded-xl text-sm font-extrabold text-[#c084fc] bg-[#090514]/50 cursor-pointer hover:bg-[#12092b]"
                  id="btn-drawer-leads"
                >
                  <LucideIcon name="Settings" size={16} />
                  <span>Leads Dashboard ({leadsCount})</span>
                </button>
                
                <button
                  onClick={() => handleNavClick('contact')}
                  className="block w-full text-center vibrant-gradient text-white py-3 rounded-xl font-black shadow-lg shadow-purple-950/50 cursor-pointer scale-100 hover:scale-[1.02] active:scale-98 transition-transform"
                  id="btn-drawer-enroll"
                >
                  Enroll Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
