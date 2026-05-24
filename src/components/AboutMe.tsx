import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { ALINE_BIO } from '../data';

// Helper to resolve icon dynamically from Lucide-react
function IconWrapper({ name, className }: { name: string; className?: string }) {
  const LucideIcon = (Icons as any)[name];
  if (!LucideIcon) return <Icons.Sparkles className={className} />;
  return <LucideIcon className={className} />;
}

export default function AboutMe() {
  return (
    <section id="about-section" className="space-y-6 scroll-mt-24">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-cute-100 flex flex-col md:flex-row gap-6 items-start relative overflow-hidden">
        
        {/* Cute background decoration */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-cute-100/30 rounded-full blur-xl -mr-6 -mt-6" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cute-100/20 rounded-full blur-2xl -ml-12 -mb-12" />

        <div className="space-y-4 md:max-w-2xl relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <h2 className="font-display text-2xl font-bold text-gray-800">About Me</h2>
          </div>
          
          <div className="prose prose-indigo text-gray-600 leading-relaxed space-y-4 text-sm md:text-base">
            <p className="font-sans">
              Hi! I’m <strong className="text-cute-600 font-semibold">Aline Umurerwa Shumbusho</strong>, a passionate and creative girl who loves technology, design, and learning new things every day. Welcome to my personal blog where I share my journey, experiences, and dreams. ✨
            </p>
            <p className="font-sans">
              I studied Software Development and I enjoy building websites, exploring UI/UX design, and creating beautiful digital projects. Technology inspires me because it allows me to turn ideas into reality.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <span className="bg-cute-50 hover:bg-cute-100 transition-colors text-cute-700 text-xs px-3 py-1.5 rounded-full font-medium border border-cute-100">
              💻 Software Development
            </span>
            <span className="bg-violet-50 hover:bg-violet-100 transition-colors text-violet-700 text-xs px-3 py-1.5 rounded-full font-medium border border-violet-100">
              🎨 UI/UX Design
            </span>
            <span className="bg-teal-50 hover:bg-teal-100 transition-colors text-teal-700 text-xs px-3 py-1.5 rounded-full font-medium border border-teal-100">
              ☕ Constant Learning
            </span>
          </div>
        </div>

        {/* Quick status widget on the side */}
        <div className="bg-cute-50/50 border border-cute-100/60 rounded-2xl p-4 w-full md:w-64 space-y-3.5 static z-10 flex-shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cute-600 uppercase tracking-wider">
            <Icons.Cpu className="w-3.5 h-3.5" />
            <span>Developer Status</span>
          </div>
          <div className="space-y-2.5 text-xs text-gray-500">
            <div className="flex justify-between items-center py-1 border-b border-cute-100/30">
              <span>Current Status</span>
              <span className="font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">Active Learning</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-cute-100/30">
              <span>Active Focus</span>
              <span className="font-medium text-gray-700">Frontend + UI-UX</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-cute-100/30">
              <span>Study Path</span>
              <span className="font-medium text-gray-700">Software Eng. Graduate</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span>Life Philosophy</span>
              <span className="font-medium text-cute-600">Design Meets Code!</span>
            </div>

            {/* Rapid reach-out action */}
            <div className="pt-2 border-t border-cute-100/40">
              <button
                onClick={() => {
                  const element = document.getElementById('contact-me-section');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    element.classList.add('animate-pulse');
                    setTimeout(() => element.classList.remove('animate-pulse'), 1500);
                  }
                }}
                className="w-full bg-cute-500 hover:bg-cute-600 text-white text-xs font-bold py-2 rounded-xl text-center shadow-xs cursor-pointer transition-all hover:scale-101 active:scale-99 flex items-center justify-center gap-1.5"
              >
                <span>Hire / Message Me ✉️</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Interests / Hobbies */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-2">
          <span className="text-xl">💻</span>
          <h3 className="font-display text-xl font-bold text-gray-800">My Career Focus</h3>
        </div>
        
        <p className="text-sm md:text-base text-gray-500 px-2 max-w-3xl">
          {ALINE_BIO.careerGoal}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {ALINE_BIO.hobbies.map((hobby, index) => (
            <motion.div
              key={index}
              className="bg-white hover:bg-cute-50/20 rounded-2xl p-4 border border-cute-100 shadow-sm hover:shadow transition-all group flex flex-col justify-between"
              whileHover={{ y: -3 }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-cute-100/50 flex items-center justify-center text-cute-500 group-hover:bg-cute-500 group-hover:text-white transition-all">
                  <IconWrapper name={hobby.icon} className="w-5 h-5 transition-transform group-hover:scale-110" />
                </div>
                <h4 className="font-display font-bold text-gray-700 text-sm group-hover:text-cute-600 transition-colors">
                  {hobby.name}
                </h4>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  {hobby.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
