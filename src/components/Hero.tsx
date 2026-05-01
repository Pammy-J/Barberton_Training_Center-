import { motion } from 'motion/react';
import { Shield, Target, Award, ArrowRight } from 'lucide-react';
import { BRAND } from '../constants';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with BTC feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-btc-black via-btc-black/80 to-btc-black md:bg-btc-black/70" />
        {/* Placeholder for an actual background image if available, otherwise a tactical grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #00C8C8 1px, transparent 0)`,
            backgroundSize: `48px 48px`
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-btc-cyan/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-1 border border-btc-cyan/30 rounded-full bg-btc-cyan/5">
            <span className="text-btc-cyan font-display tracking-[0.2em] text-sm md:text-base">
              PSIRA REGISTERED: {BRAND.psira}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl lg:text-9xl mb-8 leading-[0.9] tracking-tight">
            South Africa's <span className="text-btc-cyan">Premier</span> <br />
            Security & Firearm <br />
            Training Centre
          </h1>
          
          <p className="text-white/80 text-lg md:text-2xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Elite instruction for security professionals and firearm enthusiasts. 
            Accredited courses, self-study flexibility, and affordable pricing in Barberton.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#courses" className="btn-primary min-w-[200px] h-16 text-xl px-10 group">
              View Courses
              <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="#enrol" className="btn-outline min-w-[200px] h-16 text-xl px-10">
              Enrol Now
            </a>
          </div>
        </motion.div>

        {/* Floating Trust Metrics */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24"
        >
          <div className="flex flex-col items-center">
            <div className="text-btc-cyan mb-2"><Shield size={28} /></div>
            <div className="font-display text-2xl">PSIRA Accredited</div>
            <div className="text-xs text-white/40 uppercase tracking-widest">Registration Guaranteed</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-btc-red mb-2"><Target size={28} /></div>
            <div className="font-display text-2xl">Expert Ballistics</div>
            <div className="text-xs text-white/40 uppercase tracking-widest">Indoor Shooting Range</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-btc-cyan mb-2"><Award size={28} /></div>
            <div className="font-display text-2xl">Sasseta Aligned</div>
            <div className="text-xs text-white/40 uppercase tracking-widest">Industry Standards</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-white mb-2 italic text-3xl font-display">5.0 ★</div>
            <div className="font-display text-2xl">Google Rating</div>
            <div className="text-xs text-white/40 uppercase tracking-widest">Student Reviews</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
