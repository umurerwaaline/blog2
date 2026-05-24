import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, MessageSquare, Compass } from 'lucide-react';

interface NavLink {
  label: string;
  targetId: string;
  emoji: string;
}

export default function NavBar() {
  const [activeSection, setActiveSection] = useState<string>('app-header');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const navLinks: NavLink[] = [
    { label: 'Home', targetId: 'app-header', emoji: '🏡' },
    { label: 'About Me', targetId: 'about-section', emoji: '✨' },
    { label: 'My Studies', targetId: 'studies-skills-section', emoji: '📚' },
    { label: 'Blog & Code', targetId: 'blog-space-section', emoji: '💻' },
    { label: 'Contact', targetId: 'contact-me-section', emoji: '✉️' }
  ];

  // 1. Monitor scroll depth to make the navbar slightly more compact & shadow-rich when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Setup IntersectionObserver to track the active section highlighted as users scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -65% 0px', // Trigger near center-top of viewport
      threshold: 0
    };

    const targetIds = ['app-header', 'about-section', 'studies-skills-section', 'blog-space-section', 'contact-me-section'];
    
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    targetIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      targetIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  // Smooth scroll handler with offset fallback
  const scrollToSection = (targetId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      setActiveSection(targetId);

      // Add a quick visual ping effect directly to the element to guide visitors
      if (targetId !== 'app-header') {
        element.classList.add('animate-pulse');
        setTimeout(() => element.classList.remove('animate-pulse'), 1500);
      }
    }
  };

  return (
    <div className="sticky top-0 z-40 w-full px-1 py-3 transition-all duration-300">
      {/* Dynamic pill-shaped floating navbar matched with the portfolio's lavender-violet bento palette */}
      <nav 
        id="main-navigation-bar"
        className={`w-full max-w-5xl mx-auto rounded-2xl transition-all duration-300 font-sans border ${
          scrolled 
            ? 'glass-panel shadow-md py-2 px-4 border-cute-200' 
            : 'bg-white border-cute-100 py-3 px-5 shadow-xs'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo Brand Accent with playful design */}
          <button 
            onClick={() => scrollToSection('app-header')}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-cute-500 hover:bg-cute-600 transition-colors flex items-center justify-center text-sm shadow-xs select-none">
              🌸
            </div>
            <div>
              <span className="font-display font-bold text-gray-800 text-sm tracking-tight hover:text-cute-600 transition-colors block">
                Aline Shumbusho
              </span>
              <span className="text-[9px] text-cute-500 font-medium tracking-widest block uppercase">
                Portfolio Blog
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1.5 p-1 bg-cute-50/40 rounded-xl border border-cute-100/50">
            {navLinks.map((link) => {
              const isActive = activeSection === link.targetId;
              return (
                <button
                  key={link.targetId}
                  onClick={() => scrollToSection(link.targetId)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                    isActive 
                      ? 'text-cute-700' 
                      : 'text-gray-500 hover:text-cute-600 hover:bg-cute-50/30'
                  }`}
                >
                  {/* Sliding active color background using motion context */}
                  {isActive && (
                    <motion.div
                      layoutId="active-desktop-pill"
                      className="absolute inset-0 bg-white border border-cute-100 rounded-lg shadow-2xs"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 text-[10px]">{link.emoji}</span>
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Action button: Instant Chat shortcut (Visible on both mobile and desktop) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToSection('contact-me-section')}
              className="flex items-center gap-1.5 bg-cute-500 hover:bg-cute-600 text-white font-display text-xs font-bold py-2 px-3.5 rounded-xl transition-all shadow-2xs hover:scale-102 active:scale-98 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </button>

            {/* Mobile Burger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-500 hover:text-cute-600 hover:bg-cute-50 rounded-lg transition-colors md:hidden focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden md:hidden"
            >
              <div className="pt-3 pb-2 mt-2 border-t border-cute-100 flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.targetId;
                  return (
                    <button
                      key={link.targetId}
                      onClick={() => scrollToSection(link.targetId)}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-display font-bold text-left transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-cute-500 text-white shadow-xs' 
                          : 'text-gray-600 hover:bg-cute-50/50 hover:text-cute-600'
                      }`}
                    >
                      <span className="text-sm">{link.emoji}</span>
                      <span>{link.label}</span>
                      {isActive && (
                        <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />
                      )}
                    </button>
                  );
                })}
                
                {/* Instant mobile direct-message line */}
                <button
                  onClick={() => scrollToSection('contact-me-section')}
                  className="mt-2 w-full bg-cute-50 text-cute-600 hover:bg-cute-100 font-display font-extrabold text-xs py-3 px-4 rounded-xl text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Send Direct Message</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
