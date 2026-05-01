import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import CoursePricing from './components/CoursePricing';
import FirearmTraining from './components/FirearmTraining';
import About from './components/About';
import Enrolment from './components/Enrolment';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';

export default function App() {
  return (
    <div className="min-h-screen bg-btc-black selection:bg-btc-cyan selection:text-btc-black">
      <Navbar />
      <main>
        {/* Sections identified by IDs for smooth scrolling navigation */}
        <Hero />
        <TrustBar />
        
        {/* Why Choose Us / Highlights */}
        <section className="bg-btc-black py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
            <div className="p-8 border-t-2 border-btc-cyan bg-btc-dark/50 hover:bg-btc-dark transition-colors">
              <h4 className="text-2xl text-btc-cyan mb-4">Accredited</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                Registered PSIRA training provider (3948267/T501). SASSETA aligned.
              </p>
            </div>
            <div className="p-8 border-t-2 border-btc-red bg-btc-dark/50 hover:bg-btc-dark transition-colors">
              <h4 className="text-2xl text-btc-red mb-4">Flexibility</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                Self-study options for Grades E-A. Learn at your own pace.
              </p>
            </div>
            <div className="p-8 border-t-2 border-white/20 bg-btc-dark/50 hover:bg-btc-dark transition-colors">
              <h4 className="text-2xl text-white mb-4">Affordable</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                Competitive pricing and combination package discounts.
              </p>
            </div>
            <div className="p-8 border-t-2 border-btc-cyan bg-btc-dark/50 hover:bg-btc-dark transition-colors">
              <h4 className="text-2xl text-btc-cyan mb-4">Support</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                Complete registration assistance from student ID to certificate.
              </p>
            </div>
          </div>
        </section>

        <CoursePricing />
        <FirearmTraining />
        <About />
        <Enrolment />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
