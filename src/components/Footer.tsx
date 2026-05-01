import { Phone, Mail, MapPin, Building, ShieldCheck } from 'lucide-react';
import { BRAND } from '../constants';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 bg-btc-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="lg:col-span-1">
          <h4 className="text-3xl text-btc-cyan mb-6">Barberton <br />Training Centre</h4>
          <p className="text-white/40 text-sm leading-relaxed mb-8">
            South Africa's premier security and firearm training organization. 
            Fully accredited and committed to professional excellence.
          </p>
          <div className="flex items-center gap-2 text-btc-cyan">
             <ShieldCheck size={20} />
             <span className="text-[10px] uppercase tracking-widest font-bold">PSIRA Accredited 3948267</span>
          </div>
        </div>

        <div>
          <h4 className="text-xl mb-6">Navigation</h4>
          <ul className="space-y-4">
            {['Home', 'Courses', 'Firearm Training', 'About', 'Enrolment'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-white/50 hover:text-btc-cyan transition-colors text-sm uppercase tracking-widest">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl mb-6">Contact Detail</h4>
          <div className="space-y-6">
            <div className="flex gap-4">
              <MapPin className="text-btc-cyan shrink-0" size={20} />
              <span className="text-sm text-white/70">{BRAND.address}</span>
            </div>
            <div className="flex gap-4">
              <Phone className="text-btc-cyan shrink-0" size={20} />
              <div className="flex flex-col">
                <span className="text-sm text-white/70">{BRAND.phones[0]}</span>
                <span className="text-sm text-white/70">{BRAND.phones[1]}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="text-btc-cyan shrink-0" size={20} />
              <span className="text-sm text-white/70">{BRAND.email}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xl mb-6">Accreditations</h4>
          <div className="grid grid-cols-2 gap-4 opacity-50 grayscale">
            <div className="font-display text-xl">PSIRA</div>
            <div className="font-display text-xl">SASSETA</div>
            <div className="font-display text-xl">NRCS</div>
            <div className="font-display text-xl">NATSHOT</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-[10px] uppercase tracking-[0.3em] text-white/20">
          © {new Date().getFullYear()} {BRAND.company}. PRN: {BRAND.psira}
        </div>
        <div className="flex gap-8">
           <a href="#" className="text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors">Privacy Policy</a>
           <a href="#" className="text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
