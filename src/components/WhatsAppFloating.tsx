import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { BRAND } from '../constants';

export default function WhatsAppFloating() {
  const message = encodeURIComponent("Hi, I'd like to enquire about a course at Barberton Training Centre.");
  
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      drag
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={`https://wa.me/${BRAND.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_30px_rgba(37,211,102,0.4)] flex items-center justify-center group"
    >
      <MessageSquare size={32} />
      <span className="hidden md:block max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 whitespace-nowrap font-display text-lg tracking-widest leading-none">
        ENQUIRE VIA WHATSAPP
      </span>
    </motion.a>
  );
}
