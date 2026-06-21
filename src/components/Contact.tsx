import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import { COURSE_MODULES } from '../data';

interface ContactProps {
  onFormSubmit: (data: { fullName: string; phone: string; email: string; course: string; message: string }) => void;
  prefillMessage: string;
  prefillCourse: string;
  onClearPrefills: () => void;
}

export default function Contact({ onFormSubmit, prefillMessage, prefillCourse, onClearPrefills }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('Digital Marketing Master Program');
  const [message, setMessage] = useState('');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Apply parent prefills
  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
    }
    if (prefillCourse) {
      setCourse(prefillCourse);
    }
  }, [prefillMessage, prefillCourse]);

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    
    if (!phone.trim()) {
      tempErrors.phone = 'Phone Number is required';
    } else if (!/^\+?[\d\s-]{10,13}$/.test(phone.replace(/\s/g, ''))) {
      tempErrors.phone = 'Please specify a valid 10-digit phone number';
    }

    if (!email.trim()) {
      tempErrors.email = 'Email Address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      tempErrors.email = 'Specify a valid email address';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate brief agency processing delay
    setTimeout(() => {
      onFormSubmit({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        course,
        message: message.trim()
      });

      // Clear input fields (not the prefills props directly, parent clears them)
      setFullName('');
      setPhone('');
      setEmail('');
      setCourse('Digital Marketing Master Program');
      setMessage('');
      setErrors({});
      setIsSubmitting(false);
      onClearPrefills();
    }, 800);
  };

  const handlePhoneCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  const handleWhatsApp = () => {
    const encodedText = encodeURIComponent(`Hi CyberWise Skillsversity, I would like to make an inquiry about the ${course}.`);
    window.open(`https://wa.me/919876543210?text=${encodedText}`, '_blank');
  };

  const handleDirections = () => {
    window.open('https://maps.google.com/?q=Perinthalmanna,Malappuram,Kerala', '_blank');
  };

  return (
    <section 
      id="contact" 
      className="py-24 bg-[#090514] border-b border-purple-950/40 relative overflow-hidden bg-slate-dots text-slate-100"
    >
      {/* Visual background decorators */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#cbd5e1] font-black bg-purple-950/60 border border-purple-900/40 px-3 py-1.5 rounded-full inline-block mb-3">
            Inquire Now
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight" id="contact-title">
            Start Your Digital Career Today
          </h2>
          <p className="mt-4 font-sans text-slate-300 text-sm leading-relaxed" id="contact-subtitle">
            Fill in the instant inquiry form below, dial our direct coaching desk, or text us via WhatsApp. 
            We respond to all student and business queries within 2 Hours.
          </p>
          <div className="h-1.5 w-20 bg-[#a855f7] mx-auto mt-4 rounded-full shadow-lg shadow-purple-500/50" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start" id="contact-content-grid">
          
          {/* Left Column: Coordinates & Direct Quick links */}
          <div className="lg:col-span-5 space-y-8" id="contact-info-col">
            <div className="bg-[#12092b]/40 border border-purple-950 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl">
              <h3 className="font-display font-black text-xl text-white border-b border-purple-950/65 pb-3 flex items-center gap-2">
                <LucideIcon name="Map" className="text-[#a855f7]" size={18} />
                <span>CyberWise Skillsversity</span>
              </h3>

              {/* Physical Address Block */}
              <div className="flex items-start space-x-4">
                <div className="bg-purple-950 text-[#c084fc] p-2.5 rounded-xl border border-purple-900/40 shadow-xs mt-1">
                  <LucideIcon name="MapPin" size={20} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-white text-sm">Academy Location</h4>
                  <p className="font-sans text-xs text-slate-300 mt-1 leading-relaxed">
                    Perinthalmanna, Malappuram District, Kerala State, India
                  </p>
                </div>
              </div>

              {/* Communication methods */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-950 text-[#c084fc] p-2.5 rounded-xl border border-purple-900/40 mt-1">
                    <LucideIcon name="Phone" size={20} className="text-[#c084fc]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-white text-sm">Phone Line</h4>
                    <p className="font-sans text-xs text-slate-300 mt-0.5">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-950 text-[#c084fc] p-2.5 rounded-xl border border-purple-900/40 mt-1">
                    <LucideIcon name="Mail" size={20} />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-white text-sm">Email Mailbox</h4>
                    <p className="font-sans text-xs text-slate-300 mt-0.5">info@cyberwiseskillsversity.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-950 text-[#c084fc] p-2.5 rounded-xl border border-purple-900/40 mt-1">
                    <LucideIcon name="Globe" size={20} className="text-[#c084fc]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-white text-sm">Official Web Domain</h4>
                    <p className="font-sans text-xs text-slate-300 mt-0.5">www.cyberwiseskillsversity.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons requested */}
            <div className="bg-[#12092b]/40 border border-purple-950 p-6 sm:p-8 rounded-3xl space-y-4 shadow-2xl">
              <h4 className="font-display font-black text-white text-sm tracking-wide">
                Direct Touchpoint Actions
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={handlePhoneCall}
                  className="bg-purple-950 hover:bg-purple-900/50 border border-purple-850 text-purple-305 text-purple-300 hover:text-white font-sans text-xs font-black py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md shadow-purple-950/20"
                  id="btn-contact-call"
                >
                  <LucideIcon name="Phone" size={14} />
                  <span>Call Now</span>
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-black py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all hover:scale-103 cursor-pointer shadow-md shadow-emerald-950/20"
                  id="btn-contact-whatsapp"
                >
                  <LucideIcon name="MessageCircle" size={14} />
                  <span>whatsapp</span>
                </button>

                <button
                  onClick={handleDirections}
                  className="bg-purple-950 hover:bg-purple-900/50 text-[#cbd5e1] hover:text-white font-sans text-xs font-black py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all border border-purple-850 cursor-pointer"
                  id="btn-contact-directions"
                >
                  <LucideIcon name="Map" size={14} className="text-slate-400" />
                  <span>Directions</span>
                </button>
              </div>
            </div>

            {/* Interactive Embedded Location Map Placeholder */}
            <div className="rounded-3xl overflow-hidden border border-purple-950 h-44 relative bg-purple-950/20" id="map-mockup-frame">
              <div className="absolute inset-0 bg-purple-950/10" />
              {/* Map abstract graphics using pure grids and badges */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                <div className="flex items-center space-x-2 bg-purple-950/90 border border-purple-900/40 px-3 py-1.5 rounded-xl w-fit shadow-xs">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-mono uppercase font-black text-slate-300">GPS Coords: Perinthalmanna</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white font-sans font-black text-sm block">CyberWise Campus</span>
                    <span className="text-slate-400 text-[10px] block font-sans">Malappuram region training node</span>
                  </div>
                  <button 
                    onClick={handleDirections}
                    className="p-2.5 rounded-xl bg-[#a855f7] hover:bg-purple-500 text-white transition-colors cursor-pointer shadow-sm shadow-purple-500/30"
                  >
                    <LucideIcon name="ExternalLink" size={14} />
                  </button>
                </div>
              </div>
              <div className="h-full w-full bg-[radial-gradient(#a855f7_1px,transparent_1px)] bg-[size:16px_16px] opacity-15" />
            </div>
          </div>

          {/* Right Column: Inquiry Input Forms */}
          <div className="lg:col-span-7 bg-[#12092b]/40 border border-purple-950 p-8 sm:p-10 rounded-3xl shadow-2xl" id="contact-form-col">
            <h3 className="font-display font-black text-xl text-white mb-6 flex items-center gap-2">
              <LucideIcon name="Send" className="text-[#a855f7]" size={18} />
              <span>Inquiry Intake Registry</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5" id="inquiry-form">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullname" className="block text-xs font-mono uppercase tracking-wide text-slate-300 mb-1.5 font-black">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-purple-950/45 border text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/10 transition-all ${
                      errors.fullName ? 'border-red-400 focus:ring-red-100' : 'border-purple-950 focus:border-purple-600 focus:bg-purple-950/60'
                    }`}
                    placeholder="e.g. Anand Krishna"
                  />
                  {errors.fullName && (
                    <span className="text-red-500 text-[10px] block mt-1 font-sans">{errors.fullName}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wide text-slate-300 mb-1.5 font-black">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-purple-950/45 border text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/10 transition-all ${
                      errors.phone ? 'border-red-400 focus:ring-red-100' : 'border-purple-950 focus:border-purple-600 focus:bg-purple-950/60'
                    }`}
                    placeholder="e.g. +91 98950 00000"
                  />
                  {errors.phone && (
                    <span className="text-red-500 text-[10px] block mt-1 font-sans">{errors.phone}</span>
                  )}
                </div>
              </div>

              {/* Row 2: Mail & Course */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wide text-slate-300 mb-1.5 font-black">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-purple-950/45 border text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/10 transition-all ${
                      errors.email ? 'border-red-400 focus:ring-red-100' : 'border-purple-950 focus:border-purple-600 focus:bg-purple-950/60'
                    }`}
                    placeholder="anand@example.com"
                  />
                  {errors.email && (
                    <span className="text-red-500 text-[10px] block mt-1 font-sans">{errors.email}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="course" className="block text-xs font-mono uppercase tracking-wide text-slate-300 mb-1.5 font-black">
                    Course Interested <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#090514]/90 border border-purple-950 text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-600 focus:bg-[#12092b]/95 transition-all cursor-pointer"
                  >
                    <option value="Digital Marketing Master Program">Digital Marketing Master Program (Full Curriculum)</option>
                    {COURSE_MODULES.map((module) => (
                      <option key={module.id} value={module.title} className="bg-[#090514] text-white">
                        {module.title} Module
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wide text-slate-300 mb-1.5 font-black">
                  Personalized Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/45 border border-purple-950 text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-600 focus:bg-purple-950/60 transition-all resize-none"
                  placeholder="Tell us about your background or ask any specific curriculum questions..."
                />
              </div>

              {/* Submission button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#a855f7] hover:bg-purple-500 disabled:bg-purple-950 text-white font-sans font-black py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-purple-500/20 active:scale-98 flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-purple-900/40"
                id="btn-submit-lead"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending Submission...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <LucideIcon name="Send" size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
