import LucideIcon from './LucideIcon';
import logoImg from '../assets/images/cyberwise_logo_1782068195487.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#05030d] border-t border-purple-950/60 text-slate-350 py-16 relative" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Logo & Pitch branding */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative h-9 w-9 overflow-hidden rounded-xl bg-purple-950/40 flex items-center justify-center border border-purple-900 shadow-md">
                <img
                  src={logoImg}
                  alt="CyberWise Logo"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-black text-white text-lg tracking-tight block leading-tight">
                  CyberWise
                </span>
                <span className="text-[10px] font-sans tracking-widest text-[#a855f7] block uppercase font-black">
                  Skillsversity
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering the next generation of Digital Marketing Professionals through practical training, 
              industry expertise, and career-focused learning.
            </p>

            <p className="font-sans text-xs font-black text-white tracking-wider uppercase">
              Learn. Grow. Succeed.
            </p>
          </div>

          {/* Location details summary */}
          <div className="lg:col-span-4 space-y-3 font-sans text-xs sm:text-sm">
            <h4 className="text-white font-display font-black text-sm">Academy Node</h4>
            <div className="flex items-start space-x-2">
              <LucideIcon name="MapPin" size={16} className="text-[#c084fc] flex-shrink-0 mt-0.5" />
              <span>Perinthalmanna, Malappuram, Kerala, India</span>
            </div>
            <div className="flex items-center space-x-2">
              <LucideIcon name="Phone" size={16} className="text-[#c084fc] flex-shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2">
              <LucideIcon name="Mail" size={16} className="text-[#c084fc] flex-shrink-0" />
              <span>info@cyberwiseskillsversity.com</span>
            </div>
          </div>

          {/* Quick links block */}
          <div className="lg:col-span-3 space-y-3 font-sans text-xs sm:text-sm">
            <h4 className="text-white font-display font-black text-sm">Navigation Shortcuts</h4>
            <div className="grid grid-cols-2 gap-2 text-slate-400 font-bold">
              <a href="#about" className="hover:text-[#c084fc] transition-colors">About Inst.</a>
              <a href="#courses" className="hover:text-[#c084fc] transition-colors">Master Program</a>
              <a href="#why-us" className="hover:text-[#c084fc] transition-colors">Our Pillars</a>
              <a href="#success" className="hover:text-[#c084fc] transition-colors">Reviews</a>
              <a href="#audience" className="hover:text-[#c084fc] transition-colors">Eligibility</a>
              <a href="#faq" className="hover:text-[#c084fc] transition-colors">Help Desk</a>
            </div>
          </div>

        </div>

        {/* SEO Keywords as explicitly requested */}
        <div className="border-t border-purple-950/60 py-6 text-center text-slate-500 text-[10px] sm:text-xs font-sans tracking-wide leading-relaxed" id="footer-seo-notes">
          <p className="font-black uppercase tracking-wider text-slate-400 mb-2">Primary Index Identifiers</p>
          <p>
            Best Digital Marketing Institute in Perinthalmanna | Digital Marketing Course in Malappuram | 
            SEO Training | Google Ads | Social Media Marketing | AI Marketing Training
          </p>
        </div>

        {/* Deep copyright and scroll up */}
        <div className="border-t border-purple-950/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
          <span>
            © {currentYear} CyberWise Skillsversity. All rights verified. Produced for professional academy placements.
          </span>
          
          <button
            onClick={handleScrollToTop}
            className="flex items-center space-x-2 hover:text-white transition-colors group cursor-pointer bg-purple-950/60 hover:bg-purple-900/55 hover:border-purple-800 border border-purple-900/40 px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider uppercase font-black"
            title="Scroll to summit"
          >
            <span>Back to summit</span>
            <LucideIcon name="ChevronDown" size={12} className="rotate-180 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
