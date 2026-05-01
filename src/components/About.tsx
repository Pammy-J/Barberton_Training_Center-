import { motion } from 'motion/react';
import { BRAND, ACCREDITATIONS } from '../constants';
import { Shield, Users, Clock, MapPin } from 'lucide-react';

const stats = [
  { icon: <Shield />, label: "Accredited", value: "PSIRA & SASSETA" },
  { icon: <Clock />, label: "Experience", value: "Established Excellence" },
  { icon: <Users />, label: "Graduates", value: "Thousands Certified" },
  { icon: <MapPin />, label: "HQ", value: "Barberton" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-btc-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-btc-cyan tracking-[0.4em] uppercase text-sm mb-4">The Organization</h4>
            <h2 className="text-5xl md:text-7xl mb-8">Ultra Ultimate <br /> Security <span className="text-btc-cyan">CC</span></h2>
            <div className="space-y-6 text-white/70 text-lg font-light leading-relaxed">
              <p>
                Barberton Training Centre is a premier division of Ultra Ultimate Security CC, 
                operating with a mission to uplift the standards of security and firearm competence in South Africa.
              </p>
              <p>
                With a Strategic Memorandum of Understanding (MOU) with SES, we provide end-to-end 
                training solutions that are not just about compliance, but about real-world tactical readiness.
              </p>
              <p>
                Our facility at 18 Platt Street is the hub of security excellence in Mpumalanga, 
                offering students a blend of self-study flexibility and professional in-person assessments.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              {stats.map((stat) => (
                <div key={stat.label} className="flex gap-4">
                  <div className="text-btc-cyan mt-1">{stat.icon}</div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{stat.label}</div>
                    <div className="font-display text-xl">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video bg-btc-dark border border-white/10 relative group overflow-hidden">
               {/* This would be an auto-playing video or BTC branding image */}
               <div className="absolute inset-0 bg-gradient-to-tr from-btc-black to-transparent z-10" />
               <div className="absolute inset-0 flex items-center justify-center z-20">
                  <img src="/btc-logo-large.png" alt="BTC Logo" className="w-48 h-48 opacity-20 grayscale brightness-0 invert group-hover:scale-110 transition-transform duration-700" />
               </div>
               <div className="absolute inset-0 flex items-end p-8 z-30">
                 <div>
                   <p className="font-display text-3xl mb-1">REGISTERED CENTRE</p>
                   <p className="text-xs uppercase tracking-[0.3em] text-btc-cyan">Registration No: 3948267/T501</p>
                 </div>
               </div>
            </div>
            
            <div className="mt-12 p-8 border-l-2 border-btc-red bg-btc-red/5">
               <h5 className="text-xl mb-2">Our Accreditations</h5>
               <p className="text-sm text-white/50 mb-6 font-light">We maintain strict adherence to national standards and are regularly audited by:</p>
               <div className="flex flex-wrap gap-6 grayscale opacity-40">
                  {ACCREDITATIONS.slice(0, 2).map(acc => (
                    <span key={acc.name} className="font-display text-2xl">{acc.name}</span>
                  ))}
                  <span className="font-display text-2xl">NRCS</span>
                  <span className="font-display text-2xl">NATSHOT</span>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
