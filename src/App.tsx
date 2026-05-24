import { motion } from 'motion/react';
import NavBar from './components/NavBar';
import Header from './components/Header';
import AboutMe from './components/AboutMe';
import CareerSkills from './components/CareerSkills';
import BlogCabinet from './components/BlogCabinet';
import ContactMe from './components/ContactMe';
import FloatingAssistant from './components/FloatingAssistant';
import { Heart, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div id="portfolio-app-root" className="min-h-screen bg-[#FFFDFE] bg-radial-at-t from-cute-50 via-[#FFFDFE] to-white text-gray-700 font-sans selection:bg-cute-100 selection:text-cute-800 pb-12 pt-4 px-4 sm:px-6">
      
      {/* Dynamic Navigation Bar Sticky Header */}
      <NavBar />

      {/* Container wrapper mimicking responsive visual bento structure */}
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Decorative background items - subtle and fully transparent enough */}
        <div className="absolute top-5 left-10 w-24 h-24 bg-pink-100/10 rounded-full blur-2xl pointer-events-none select-none floating-element" />
        <div className="absolute top-1/3 right-10 w-36 h-36 bg-cute-150/10 rounded-full blur-3xl pointer-events-none select-none" />

        {/* Header Widget */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Header />
        </motion.div>

        {/* Three Columns/Bento Core Elements */}
        <main className="space-y-6">
          {/* About Me Details card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <AboutMe />
          </motion.div>

          {/* Studies & Skills bento segment */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <CareerSkills />
          </motion.div>

          {/* Interactive Case Blog / projects */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <BlogCabinet />
          </motion.div>

          {/* Interactive Contact Me Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35 }}
          >
            <ContactMe />
          </motion.div>
        </main>

        {/* Minimal Human-Centered Footer (Simple and sweet, avoiding technical-larping logs in margin) */}
        <footer id="app-footer" className="text-center pt-8 border-t border-cute-100/40 space-y-2">
          <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 font-sans">
            <span>Made with AU empire</span>
            <Heart className="w-3 h-3 text-cute-500 fill-cute-500 hover:scale-125 transition-transform" />
            <span></span>
            <span></span>
            <span className="flex items-center gap-0.5 font-medium text-cute-500">
              <Sparkles className="w-3 h-3" />
              <span>Web Dev & UI/UX Space</span>
            </span>
          </div>
          <p className="text-[10px] text-gray-450 tracking-wider font-mono">
            © 2026 Aline Umurerwa Shumbusho. Built with React & Tailwind.
          </p>
        </footer>
      </div>

      {/* Floating Instant interactive Message Assistant */}
      <FloatingAssistant />
    </div>
  );
}
