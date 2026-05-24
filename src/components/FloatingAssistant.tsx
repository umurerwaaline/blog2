import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, X, Send, Check, Mail, 
  Sparkles, ExternalLink, User, ArrowDown 
} from 'lucide-react';

interface LocalMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'read' | 'replied';
  replyText?: string;
}

export default function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const emailAddress = "umurerwaaline653@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !text.trim()) return;

    setIsSending(true);

    setTimeout(() => {
      const currentDate = new Date();
      const timeString = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateString = currentDate.toLocaleDateString([], { month: 'short', day: 'numeric' });

      // Randomized responses custom to the quick assistant box
      const responses = [
        `Thanks for texting, ${senderName}! 💖 I received your message of interest. I'll reach out to your email (${senderEmail}) as fast as possible to start working together! ✨ - Aline`,
        `Hi ${senderName}, nice to meet you! Your message was saved. 🚀 I studied Software Development and I look forward to working on web layout projects with you! I will email you very soon.`
      ];

      const selectedResponse = responses[Math.floor(Math.random() * responses.length)];

      const newMessage: LocalMessage = {
        id: Date.now().toString(),
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        subject: "Quick Assistant Text 💬",
        text: text.trim(),
        timestamp: `${dateString} at ${timeString}`,
        status: 'replied',
        replyText: selectedResponse
      };

      // Push to localStorage so it synchronizes with the main contact outbox list
      try {
        const existingRaw = localStorage.getItem('aline_portfolio_messages');
        const existing: LocalMessage[] = existingRaw ? JSON.parse(existingRaw) : [];
        const updated = [newMessage, ...existing];
        localStorage.setItem('aline_portfolio_messages', JSON.stringify(updated));
        
        // Trigger a custom storage event so that other components listening to localStorage update their view instantly
        window.dispatchEvent(new Event('storage'));
      } catch (err) {}

      setSenderName('');
      setSenderEmail('');
      setText('');
      setIsSending(false);
      setStep('success');
    }, 1000);
  };

  const handleScrollToContact = () => {
    setIsOpen(false);
    const element = document.getElementById('contact-me-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Apply a fast visual pulse animation to help draw user's visual attention
      element.classList.add('animate-pulse');
      setTimeout(() => element.classList.remove('animate-pulse'), 2000);
    }
  };

  return (
    <div id="quick-message-portal" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 220 }}
            className="absolute bottom-16 right-0 w-[320px] sm:w-[350px] bg-white rounded-3xl shadow-xl border border-cute-100 overflow-hidden flex flex-col max-h-[500px]"
          >
            {/* Balloon Header */}
            <div className="bg-gradient-to-r from-cute-500 via-cute-600 to-cute-700 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-sm shadow-sm backdrop-blur-xs select-none">
                  🌸
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-cute-600 rounded-full animate-ping" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-cute-600 rounded-full" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm tracking-tight flex items-center gap-1">
                    <span>Aline's Helper Agent</span>
                  </div>
                  <div className="text-[10px] text-cute-100 flex items-center gap-1 font-sans">
                    <Sparkles className="w-2.5 h-2.5 text-yellow-300 fill-yellow-300" />
                    <span>Instant Auto-Responder</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => { setIsOpen(false); setStep('form'); }}
                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors outline-none cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Bubble contents */}
            <div ref={scrollRef} className="p-4 overflow-y-auto space-y-4 flex-grow bg-[#FFFDFE]">
              {step === 'form' ? (
                <div className="space-y-3.5">
                  <div className="bg-cute-50/70 border border-cute-100 rounded-2xl p-3 text-xs text-cute-800 space-y-1 font-sans leading-relaxed">
                    <div className="font-bold flex items-center gap-1 text-cute-700 font-display">
                      <span>Welcome! ✨</span>
                    </div>
                    <p>Have a quick question or a project proposal for me? Fill out this rapid note and I'll receive it instantly.</p>
                  </div>

                  <form onSubmit={handleSend} className="space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                        <User className="w-3 h-3 text-cute-400" />
                        <span>Your Name</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-cute-50/25 border border-cute-100 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white transition-all text-gray-750"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                        <Mail className="w-3 h-3 text-cute-400" />
                        <span>Your Email</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-cute-50/25 border border-cute-100 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white transition-all text-gray-750"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 text-cute-400" />
                        <span>Short Message</span>
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Say hello or ask anything..."
                        className="w-full bg-cute-50/25 border border-cute-100 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white transition-all text-gray-750 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSending || !senderName.trim() || !senderEmail.trim() || !text.trim()}
                      className="w-full bg-cute-500 hover:bg-cute-600 text-white font-display text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm outline-none cursor-pointer"
                    >
                      {isSending ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Submit Message</span>
                          <Send className="w-3 h-3" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="space-y-4 text-center py-4">
                  <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border border-green-200">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-sm text-gray-800">Assigned & Replied!</h4>
                    <p className="text-[10px] text-gray-400 font-sans max-w-[240px] mx-auto">
                      Your message has been stored. You can see it saved in the outbox list at the bottom!
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setStep('form')}
                      className="text-xs bg-cute-50 text-cute-600 font-bold px-3 py-1.5 rounded-xl border border-cute-150 hover:bg-cute-100 transition-colors"
                    >
                      Write another message
                    </button>
                  </div>
                </div>
              )}

              {/* Instant Utilities footer drawer */}
              <div className="border-t border-cute-100/40 pt-3 space-y-2.5">
                <div className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Quick Actions</div>
                
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className={`flex-1 flex items-center justify-center gap-1 p-2 rounded-xl text-[10px] font-semibold border transition-all cursor-pointer ${
                      copied 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-white text-gray-600 border-cute-100 hover:bg-cute-50/50'
                    }`}
                  >
                    <span>{copied ? "Copied!" : "Copy Email"}</span>
                  </button>

                  <button
                    onClick={handleScrollToContact}
                    className="flex-1 flex items-center justify-center gap-1 p-2 bg-cute-50/50 text-cute-600 rounded-xl text-[10px] font-semibold border border-cute-100 hover:bg-cute-100/50 transition-all cursor-pointer"
                  >
                    <span>Full Contact Info</span>
                    <ArrowDown className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Micro Credit line */}
            <div className="bg-cute-50 p-2.5 text-center text-[9px] text-cute-500 border-t border-cute-100 font-sans font-medium">
              Aline Shumbusho • umurerwaaline653@gmail.com
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circle Floating Button Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Message Assistant"
        className="w-14 h-14 rounded-full bg-cute-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all outline-none cursor-pointer relative group-btn"
      >
        <span className="absolute inset-0 rounded-full bg-cute-400/30 scale-100 group-hover:animate-ping pointer-events-none" />
        
        {isOpen ? (
          <X className="w-6 h-6 text-white stroke-[2.5]" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6 text-white fill-white/20 stroke-[2]" />
            <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-cute-900 border border-white text-[9px] px-1 font-extrabold rounded-full animate-bounce shadow-xs">
              Chat
            </span>
          </div>
        )}
      </button>
    </div>
  );
}
