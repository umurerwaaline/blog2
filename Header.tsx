import { motion } from 'motion/react';
import { Sparkles, Star, Heart, MapPin, Code2 } from 'lucide-react';
import { ALINE_BIO } from '../data';

export default function Header() {
  return (
    <header id="app-header" className="relative w-full overflow-hidden rounded-3xl bg-white shadow-md border border-cute-100">
      {/* Banner Section */}
      <div className="relative h-48 md:h-64 w-full bg-gradient-to-r from-cute-50 via-cute-100 to-cute-50 overflow-hidden">
        <img
          src={ALINE_BIO.banner}
          alt="Aline's Blog Banner"
          className="w-full h-full object-cover select-none object-center"
          referrerPolicy="no-referrer"
        />
        {/* Subtle decorative overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10" />
        
        {/* Decorative floating elements */}
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-cute-600 border border-white/50 flex items-center gap-1 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-cute-500 animate-pulse" />
          <span>Crafted with Love</span>
        </div>
      </div>

      {/* Profile Info Overlay & Wave Grid */}
      <div className="px-6 pb-6 pt-0 relative flex flex-col md:flex-row md:items-end gap-5">
        
        {/* Avatar with Ring */}
        <motion.div 
          className="relative -mt-16 md:-mt-20 w-32 h-32 md:w-36 md:h-36 rounded-2xl p-1 bg-white shadow-lg border border-cute-100 overflow-hidden flex-shrink-0 mx-auto md:mx-0 z-10"
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <img
            src={ALINE_BIO.avatar}
            alt="Aline's Profile Avatar"
            className="w-full h-full object-cover rounded-xl select-none"
            referrerPolicy="no-referrer"
          />
          <span className="absolute bottom-1 right-1 bg-cute-500 text-white rounded-full p-1 text-[10px] shadow-md border border-white">
            ✨
          </span>
        </motion.div>

        {/* Text and Title Details */}
        <div className="text-center md:text-left flex-grow space-y-2">
          <div className="flex flex-col md:flex-row md:items-center gap-2 justify-center md:justify-start">
            <motion.h1 
              className="font-display text-2.5xl md:text-3xl font-bold text-gray-800 tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {ALINE_BIO.name}
            </motion.h1>
            <div className="flex justify-center items-center gap-1.5">
              <span className="bg-cute-100 text-cute-600 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-cute-200">
                {ALINE_BIO.title}
              </span>
              <span className="bg-teal-50 text-teal-700 text-xs px-2.5 py-0.5 rounded-full font-medium flex items-center gap-1 border border-teal-200">
                <Sparkles className="w-3 h-3 text-teal-500 animate-pulse" />
                <span>Blogger</span>
              </span>
            </div>
          </div>

          <motion.p 
            className="text-gray-500 text-sm md:text-base font-medium flex items-center gap-2 justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Code2 className="w-4 h-4 text-cute-400" />
            <span>{ALINE_BIO.subtitle}</span>
          </motion.p>
          
          <div className="flex items-center gap-3 justify-center md:justify-start text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-cute-400" />
              <span>Developer Workspace</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>UI/UX & Frontend</span>
            </span>
          </div>

          {/* Quick interactive triggers */}
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start pt-2">
            <button
              onClick={() => {
                const element = document.getElementById('contact-me-section');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  element.classList.add('animate-pulse');
                  setTimeout(() => element.classList.remove('animate-pulse'), 1500);
                }
              }}
              className="bg-cute-500 hover:bg-cute-600 font-display text-xs font-bold px-4 py-2 rounded-xl text-white transition-all shadow-sm flex items-center gap-1 cursor-pointer hover:scale-101 active:scale-99"
            >
              <span>Send Message 💬</span>
            </button>
            <a
              href="mailto:umurerwaaline653@gmail.com"
              className="bg-cute-50 hover:bg-cute-100 text-cute-700 border border-cute-100 font-display text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>Email Aline </span>
            </a>
          </div>
        </div>

        {/* Quick Quote Card */}
        <div className="hidden lg:block max-w-xs p-3 rounded-xl bg-cute-50 border border-cute-100/60 text-right">
          <p className="text-xs italic text-cute-700/80 leading-relaxed font-sans">
            "Technology inspires me because it allows me to turn thoughts and cute sketches into living reality."
          </p>
        </div>
      </div>
    </header>
  );
}
