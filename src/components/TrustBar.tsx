import { ACCREDITATIONS } from '../constants';

export default function TrustBar() {
  return (
    <section className="bg-btc-dark py-12 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-shrink-0 text-center md:text-left">
            <h3 className="text-xl text-white/40 mb-1">Proudly Accredited By</h3>
            <div className="h-1 w-24 bg-btc-cyan mx-auto md:mx-0"></div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 hover:opacity-100 transition-opacity">
            {ACCREDITATIONS.map((item) => (
              <div key={item.name} className="flex flex-col items-center">
                <span className="font-display text-4xl md:text-6xl text-white tracking-[0.2em]">{item.name}</span>
                <span className="text-[10px] text-white/30 tracking-widest mt-1">CERTIFIED</span>
              </div>
            ))}
            <div className="flex flex-col items-center">
              <span className="font-display text-4xl md:text-6xl text-white tracking-[0.2em]">NRCS</span>
              <span className="text-[10px] text-white/30 tracking-widest mt-1">APPROVED</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-4xl md:text-6xl text-white tracking-[0.2em]">NATSHOT</span>
              <span className="text-[10px] text-white/30 tracking-widest mt-1">AFFILIATED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
