import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail, Building2, CreditCard, ChevronRight } from 'lucide-react';
import { BRAND, BANKING, COURSES } from '../constants';

export default function Enrolment() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="enrol" className="py-24 bg-btc-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Left Side: Contact & Banking */}
          <div>
            <h2 className="text-5xl md:text-7xl mb-12">Contact & <span className="text-btc-cyan">Enrol</span></h2>
            
            <div className="space-y-12">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="text-btc-cyan"><MapPin size={24} /></div>
                  <div>
                    <h5 className="font-display text-xl mb-2">Visit Us</h5>
                    <p className="text-sm text-white/50 leading-relaxed">{BRAND.address}</p>
                    <a 
                      href="https://www.google.com/maps?q=18+Platt+Street+Barberton" 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-btc-cyan text-xs uppercase tracking-widest mt-2 inline-block hover:underline"
                    >
                      Open Google Maps
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-btc-cyan"><Phone size={24} /></div>
                  <div>
                    <h5 className="font-display text-xl mb-2">Call/WhatsApp</h5>
                    {BRAND.phones.map(p => (
                      <p key={p} className="text-sm text-white/50 leading-relaxed">{p}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Banking Block */}
              <div className="bg-btc-black p-8 border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 -mr-8 -mt-8 pointer-events-none group-hover:scale-110 transition-transform">
                  <Building2 size={160} />
                </div>
                <div className="relative z-10">
                  <h5 className="font-display text-2xl text-btc-cyan mb-6 flex items-center gap-3">
                    <CreditCard />
                    Banking Details
                  </h5>
                  <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Account Name</p>
                      <p className="text-sm font-medium">{BANKING.accountName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Bank</p>
                      <p className="text-sm font-medium">{BANKING.bank}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Account Number</p>
                      <p className="text-lg font-display tracking-wider text-btc-cyan">{BANKING.accountNumber}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Branch Code</p>
                      <p className="text-sm font-medium">{BANKING.branchCode}</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/5">
                    <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Reference (CRITICAL)</p>
                    <p className="text-sm text-btc-red font-bold uppercase tracking-widest">{BANKING.reference}</p>
                  </div>
                </div>
              </div>

              <div className="bg-btc-cyan/10 p-6 flex items-center gap-4 border border-btc-cyan/20">
                <Mail className="text-btc-cyan" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-btc-cyan font-bold">Email Enquiries</p>
                  <p className="text-white/80">{BRAND.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Enrolment Form */}
          <div className="bg-btc-black p-8 md:p-12 border-t-4 border-btc-cyan shadow-2xl">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-20 h-20 bg-btc-cyan/20 rounded-full flex items-center justify-center text-btc-cyan">
                   <Send size={40} />
                </div>
                <h3 className="text-3xl text-btc-cyan">Thank You!</h3>
                <p className="text-white/60">Your enrolment request has been sent. Our team will contact you via WhatsApp or Email shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-sm underline opacity-50 hover:opacity-100">Send another message</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                    <input required type="text" className="w-full bg-btc-dark border border-white/10 p-4 focus:border-btc-cyan outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">ID Number</label>
                    <input required type="text" className="w-full bg-btc-dark border border-white/10 p-4 focus:border-btc-cyan outline-none transition-colors" placeholder="Identification Number" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Phone / WhatsApp</label>
                    <input required type="tel" className="w-full bg-btc-dark border border-white/10 p-4 focus:border-btc-cyan outline-none transition-colors" placeholder="+27 ..." />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-btc-dark border border-white/10 p-4 focus:border-btc-cyan outline-none transition-colors" placeholder="email@example.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Select Course</label>
                  <select required className="w-full bg-btc-dark border border-white/10 p-4 focus:border-btc-cyan outline-none transition-colors appearance-none">
                    <option value="">Choose a category...</option>
                    <option value="grades">PSIRA Grades E-A</option>
                    <option value="packages">Combo Packages</option>
                    <option value="firearms">Firearm Training</option>
                    <option value="specialized">Specialized Courses</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Message (Optional)</label>
                  <textarea className="w-full bg-btc-dark border border-white/10 p-4 focus:border-btc-cyan outline-none transition-colors h-32 resize-none" placeholder="Add any extra details or questions..."></textarea>
                </div>

                <div className="pt-4">
                  <button type="submit" className="btn-red w-full flex items-center justify-center gap-3">
                    SUBMIT ENROLMENT
                    <ChevronRight size={20} />
                  </button>
                </div>
                
                <p className="text-[10px] text-white/30 text-center uppercase tracking-widest italic">
                  By submitting, you agree to being contacted regarding your course interest.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
