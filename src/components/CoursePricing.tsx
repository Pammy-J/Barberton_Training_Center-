import { motion } from 'motion/react';
import { COURSES } from '../constants';
import { Check, ArrowRight, ShieldCheck, Target, Zap } from 'lucide-react';

export default function CoursePricing() {
  return (
    <section id="courses" className="py-24 bg-btc-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl mb-6">Expert <span className="text-btc-cyan">Training</span> Programs</h2>
            <p className="text-white/60 max-w-2xl text-lg font-light leading-relaxed">
              From entry-level PSIRA grades to advanced firearm proficiency and specialized tactical roles. 
              Our courses are designed for flexibility and industry success.
            </p>
          </motion.div>
        </div>

        {/* 1. PSIRA Grades & Packages */}
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          <div className="lg:col-span-2">
            <h3 className="text-3xl mb-8 flex items-center gap-3">
              <ShieldCheck className="text-btc-cyan" />
              PSIRA Self-Study Grades
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {COURSES.psiraGrades.map((course) => (
                <div key={course.grade} className="glass-card flex justify-between items-center group">
                  <div>
                    <div className="text-2xl mb-1">{course.grade}</div>
                    <div className="text-[10px] text-white/40 tracking-widest">{course.detail || "SELF-STUDY ACCREDITED"}</div>
                  </div>
                  <div className="text-3xl font-display text-btc-cyan">R{course.price.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-3xl mb-2 flex items-center gap-3">
              <Zap className="text-btc-red" />
              Combo Packages
            </h3>
            {COURSES.packages.map((pkg) => (
              <div 
                key={pkg.name} 
                className={`p-6 border-l-4 relative overflow-hidden transition-all hover:scale-[1.02] ${pkg.highlight ? 'bg-btc-red/10 border-btc-red' : 'bg-btc-dark border-btc-cyan'}`}
              >
                {pkg.highlight && (
                  <div className="absolute top-0 right-0 bg-btc-red text-white text-[10px] px-3 py-1 font-bold tracking-tighter uppercase">
                    Best Value
                  </div>
                )}
                <div className="text-xl mb-1">{pkg.name}</div>
                <div className="text-xs text-white/40 mb-4 uppercase tracking-widest leading-tight">{pkg.detail}</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-display">R{pkg.price.toLocaleString()}</div>
                  <a href="#enrol" className="text-btc-cyan hover:text-white transition-colors">
                    <ArrowRight size={24} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Specialized Courses */}
        <div className="mb-24">
          <h3 className="text-3xl mb-8 flex items-center gap-3">
            <ShieldCheck className="text-btc-red" />
            Specialised Security Courses
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.specialised.map((course) => (
              <div key={course.name} className="bg-btc-dark/50 border border-white/5 p-8 group hover:border-btc-cyan/30 transition-all">
                <h4 className="text-2xl mb-4 group-hover:text-btc-cyan transition-colors">{course.name}</h4>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-display">R{course.price.toLocaleString()}</div>
                  <a href="#enrol" className="btn-primary py-2 px-6 text-sm">ENROL</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. CTA Strip */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-btc-red p-12 text-center relative overflow-hidden group mb-24"
        >
          <div className="absolute inset-0 bg-black/10 transition-opacity opacity-0 group-hover:opacity-100" />
          <h2 className="text-4xl md:text-6xl mb-4">Ready to start your career in security?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto uppercase tracking-widest text-sm">Most accredited training centre in Mpumalanga</p>
          <a href="https://wa.me/27765164868" className="btn-primary bg-white text-btc-black border-none hover:bg-btc-black hover:text-white h-16 px-10 text-xl">
             Enrol via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
