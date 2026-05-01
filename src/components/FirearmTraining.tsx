import { motion } from 'motion/react';
import { Target, Shield, BookOpen, UserCheck, Crosshair } from 'lucide-react';

const firearmServices = [
  {
    title: "Basic Proficiency",
    desc: "Comprehensive training and assessments for Law, Handgun, Shotgun, Self-Loading Rifle, and Bolt Action Rifle.",
    items: ["SAPS Accredited", "Legal Knowledge", "Practical Assessment"]
  },
  {
    title: "Business Purposes",
    desc: "Advanced tactical training for security professionals requiring firearm usage in high-risk environments.",
    items: ["CIT & Armed Response", "Tactical Handling", "Advanced Drills"]
  }
];

export default function FirearmTraining() {
  return (
    <section id="firearms" className="py-24 relative overflow-hidden bg-btc-dark">
      <div className="absolute top-0 right-0 p-24 opacity-5 pointer-events-none">
        <Target size={600} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 text-btc-red mb-6 uppercase tracking-[0.3em] font-display text-lg">
              <Crosshair size={24} />
              Barberton Indoor Shooting Range
            </div>
            <h2 className="text-5xl md:text-8xl mb-8 leading-tight">Firearm Proficiency <br /> <span className="text-btc-red">Training</span></h2>
            <p className="text-white/60 text-lg mb-10 leading-relaxed font-light">
              Our state-of-the-art facility provides a safe and professional environment for both basic proficiency and business purposes training. 
              Accredited by NRCS and Natshot.
            </p>

            <div className="space-y-6">
              {firearmServices.map((service) => (
                <div key={service.title} className="p-8 border border-white/5 bg-btc-black/40 hover:border-btc-red/30 transition-all group">
                  <h4 className="text-2xl mb-3 group-hover:text-btc-red transition-colors">{service.title}</h4>
                  <p className="text-sm text-white/50 mb-6 font-light">{service.desc}</p>
                  <div className="flex flex-wrap gap-4">
                    {service.items.map(item => (
                      <span key={item} className="text-[10px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full text-white/40">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a href="#enrol" className="btn-red min-w-[280px]">
                Book Training Session
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="aspect-square bg-btc-black border border-white/5 flex flex-col items-center justify-center p-8 text-center glass-card">
                 <Shield size={40} className="text-btc-cyan mb-4" />
                 <h5 className="text-xl">Safety Protocols</h5>
                 <p className="text-[10px] text-white/40 uppercase tracking-widest mt-2">Zero accidents record</p>
              </div>
              <div className="aspect-[3/4] bg-btc-red flex flex-col items-center justify-end p-8 text-white relative overflow-hidden group">
                <Target size={120} className="absolute -top-10 -right-10 opacity-20 rotate-12 group-hover:scale-125 transition-transform" />
                <div className="relative z-10">
                  <h5 className="text-3xl mb-1">Live Range</h5>
                  <p className="text-sm uppercase tracking-widest font-bold">Indoor Facility</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="aspect-[3/4] bg-btc-black border border-white/5 flex flex-col items-center justify-center p-8 text-center glass-card">
                 <BookOpen size={40} className="text-btc-red mb-4" />
                 <h5 className="text-xl">Theory & Law</h5>
                 <p className="text-[10px] text-white/40 uppercase tracking-widest mt-2">Legal frameworks</p>
              </div>
              <div className="aspect-square bg-btc-cyan text-btc-black flex flex-col items-center justify-center p-8 text-center">
                 <UserCheck size={40} className="mb-4" />
                 <h5 className="text-xl">Expert Coaching</h5>
                 <p className="text-[10px] text-btc-black/60 uppercase tracking-widest mt-2">Certified Instructors</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
