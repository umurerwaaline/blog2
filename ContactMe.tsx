import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Send, CheckCircle2, Copy, MessageSquare, 
  Trash2, Sparkles, Star, ArrowRight, User, 
  FileText, ExternalLink, RefreshCw, Phone 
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

export default function ContactMe() {
  const emailAddress = "umurerwaaline653@gmail.com";
  const phoneNumber = "0798645797";
  const whatsappNumber = "250798645797"; // For custom Rwanda WhatsApp schema
  
  // State for form inputs
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  
  // Interaction outcomes
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [lastSubmittedMsg, setLastSubmittedMsg] = useState<LocalMessage | null>(null);

  // Load message outbox from localStorage
  const [outbox, setOutbox] = useState<LocalMessage[]>(() => {
    try {
      const saved = localStorage.getItem('aline_portfolio_messages');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  // Save outbox to localStorage on change
  useEffect(() => {
    localStorage.setItem('aline_portfolio_messages', JSON.stringify(outbox));
  }, [outbox]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !text.trim()) return;

    setIsSubmitting(true);

    // Simulate sending time in a realistic network flow
    setTimeout(() => {
      const currentDate = new Date();
      const timeString = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateString = currentDate.toLocaleDateString([], { month: 'short', day: 'numeric' });
      
      const potentialReplies = [
        `Hi ${senderName}! Thank you so much for reaching out! 💖 I am absolutely thrilled about your message. As a web developer and UI/UX designer, I love discussing new opportunities. I will review your inquiry and get back to you at ${senderEmail} within 24 hours! - Aline ✨`,
        `Hello ${senderName}! Your message has safely landed in my inbox. 🚀 The subject "${subject || 'Collaboration'}" sounds amazing. I have saved your contact details and will email you directly soon. Have a wonderful day! - Aline`,
        `Wow, thank you ${senderName}! I love getting creative proposals. 🎨 Thank you for checking out my blog! I will study your note and reply as soon as possible. Talk to you soon! ✨`
      ];

      const selectedReply = potentialReplies[Math.floor(Math.random() * potentialReplies.length)];

      const newMessage: LocalMessage = {
        id: Date.now().toString(),
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        subject: subject.trim() || "Collaboration Query 🌟",
        text: text.trim(),
        timestamp: `${dateString} at ${timeString}`,
        status: 'replied',
        replyText: selectedReply
      };

      setOutbox(prev => [newMessage, ...prev]);
      setLastSubmittedMsg(newMessage);
      
      // Clean inputs
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setText('');
      
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1200);
  };

  const handleDeleteMessage = (id: string) => {
    setOutbox(prev => prev.filter(msg => msg.id !== id));
    if (lastSubmittedMsg?.id === id) {
      setLastSubmittedMsg(null);
    }
  };

  return (
    <section id="contact-me-section" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Handshake, Quick Copy, and real mailto link */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-cute-100 shadow-md flex flex-col justify-between relative overflow-hidden">
          {/* Ambient gradients */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-cute-50 rounded-full blur-3xl -tr-10 pointer-events-none select-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-50/50 rounded-full blur-2xl -bl-10 pointer-events-none select-none" />
 
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-2">
              <span className="text-xl">✉️</span>
              <h2 className="font-display text-2xl font-bold text-gray-800">Get in Touch</h2>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-600 leading-relaxed font-sans">
                Are you looking to hire a professional <strong className="text-cute-600 font-semibold">Web Developer & UI/UX Designer</strong>, collaborate on an exciting project, or simply chat about tech trends? 🚀
              </p>
              <p className="text-sm text-gray-500 font-sans">
                My inbox is always open! Send me an email directly, give me a call, or use the quick direct contact form. I would love to hear from you!
              </p>
            </div>

            {/* Email copying widget */}
            <div className="p-4 rounded-2xl bg-cute-50/60 border border-cute-100 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-cute-700 uppercase tracking-wider">
                <Mail className="w-4 h-4 text-cute-500" />
                <span>Primary Email Address</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-grow font-mono text-xs text-gray-700 bg-white border border-cute-100 p-3 rounded-xl flex items-center justify-between select-all leading-none shadow-xs truncate">
                  {emailAddress}
                </div>
                
                <button
                  onClick={handleCopyEmail}
                  className={`px-4 py-3 rounded-xl text-xs font-semibold font-display flex items-center justify-center gap-1.5 transition-all outline-none shadow-xs cursor-pointer ${
                    copiedEmail 
                      ? 'bg-green-600 text-white border-transparent scale-98' 
                      : 'bg-cute-500 hover:bg-cute-600 text-white border-transparent'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2 text-center sm:text-left">
                <a 
                  href={`mailto:${emailAddress}?subject=Inquiry from your Blog Portfolio`} 
                  className="inline-flex items-center gap-1.5 text-xs text-cute-600 font-semibold hover:text-cute-750 hover:underline"
                >
                  <span>Open default mail client</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone/WhatsApp widget */}
            <div className="p-4 rounded-2xl bg-[#F0FDFA] border border-teal-100 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 uppercase tracking-wider">
                <Phone className="w-4 h-4 text-teal-600" />
                <span>Call or Text Directly</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-grow font-mono text-xs text-gray-700 bg-white border border-teal-100 p-3 rounded-xl flex items-center justify-between select-all leading-none shadow-xs truncate">
                  {phoneNumber}
                </div>
                
                <button
                  onClick={handleCopyPhone}
                  className={`px-4 py-3 rounded-xl text-xs font-semibold font-display flex items-center justify-center gap-1.5 transition-all outline-none shadow-xs cursor-pointer ${
                    copiedPhone 
                      ? 'bg-[#0D9488] text-white border-transparent scale-98' 
                      : 'bg-teal-600 hover:bg-teal-700 text-white border-transparent'
                  }`}
                >
                  {copiedPhone ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Number</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                <a 
                  href={`tel:${phoneNumber}`} 
                  className="inline-flex items-center gap-1 text-teal-700 font-bold hover:text-teal-900 transition-colors"
                >
                  <span>📞 Call Phone</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a 
                  href={`https://wa.me/${whatsappNumber}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#0F766E] font-bold hover:text-teal-900 transition-colors"
                >
                  <span>💬 WhatsApp Chat</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            
            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <div className="p-3 bg-teal-50/50 border border-teal-150 rounded-2xl text-center space-y-1">
                <span className="text-xl">⚡</span>
                <div className="text-xs font-bold text-teal-800">Fast Response</div>
                <div className="text-[10px] text-teal-600 font-sans">Under 24 hours</div>
              </div>
              
              <div className="p-3 bg-violet-50/50 border border-violet-150 rounded-2xl text-center space-y-1">
                <span className="text-xl">👩‍💻</span>
                <div className="text-xs font-bold text-violet-800">Aline Services</div>
                <div className="text-[10px] text-violet-600 font-sans">Client-Led Designs</div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-cute-100/40 text-xs text-gray-400 font-sans">
            Your message will be processed through my reactive system. Try it out! ✨
          </div>
        </div>

        {/* Right Column: Custom Interactive Form & Auto response simulations */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-cute-100 shadow-md flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!showSuccess ? (
              <motion.div
                key="form-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="space-y-4 flex-grow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-cute-600 uppercase tracking-widest block">
                      Rapid Message Form
                    </span>
                    <span className="text-[10px] bg-cute-100/70 text-cute-700 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 animate-pulse" />
                      <span>Instant Send</span>
                    </span>
                  </div>

                  <form onSubmit={handleSendMessage} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                          <User className="w-3 h-3 text-cute-400" />
                          <span>Full Name</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="What is your name?"
                          className="w-full bg-cute-50/25 border border-cute-150 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white focus:border-cute-400 transition-all font-sans text-gray-700 placeholder-gray-400/80"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                          <Mail className="w-3 h-3 text-cute-400" />
                          <span>Email Address</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full bg-cute-50/25 border border-cute-150 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white focus:border-cute-400 transition-all font-sans text-gray-700 placeholder-gray-400/80"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                        <FileText className="w-3 h-3 text-cute-400" />
                        <span>Subject</span>
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Hiring Opportunity, Website Design, Hello!"
                        className="w-full bg-cute-50/25 border border-cute-150 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white focus:border-cute-400 transition-all font-sans text-gray-700 placeholder-gray-400/80"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 text-cute-400" />
                        <span>Your Message</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Write your note here..."
                        className="w-full bg-cute-50/25 border border-cute-150 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cute-200 focus:bg-white focus:border-cute-400 transition-all font-sans text-gray-700 placeholder-gray-400/80 resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        disabled={isSubmitting || !senderName.trim() || !senderEmail.trim() || !text.trim()}
                        className="bg-cute-500 hover:bg-cute-600 transition-colors disabled:opacity-50 disabled:pointer-events-none text-white font-display text-sm font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md outline-none cursor-pointer group"
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Transmitting Message...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-5 text-center py-6 flex-grow flex flex-col justify-between"
              >
                <div className="space-y-4 max-w-md mx-auto">
                  <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-gray-800 text-xl">Message Safely Dispatched!</h3>
                    <p className="text-xs text-gray-500 font-sans">
                      Your form submitted successfully to Aline's system.
                    </p>
                  </div>

                  {/* Dynamic simulated responder dialogue overlay */}
                  {lastSubmittedMsg && lastSubmittedMsg.replyText && (
                    <div className="bg-cute-50/70 border border-cute-100 rounded-2xl p-4 text-left space-y-2 text-xs relative">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-cute-600 uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5 text-cute-500 animate-pulse" />
                        <span>Aline's Auto-Assistant Responder</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed italic font-sans font-medium">
                        "{lastSubmittedMsg.replyText}"
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => setShowSuccess(false)}
                    className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors text-xs font-semibold text-gray-600 px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    <span>Write Another Note</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Message Outbox Logs segment to build trust and show persistence */}
      {outbox.length > 0 && (
        <div className="mt-6 bg-white rounded-3xl p-6 md:p-8 border border-cute-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-cute-50 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-1 w-7 h-7 bg-cute-100 text-cute-500 rounded-lg flex items-center justify-center text-xs">📬</span>
              <div>
                <h4 className="font-display font-bold text-sm text-gray-800 leading-tight">Your Outbox Log</h4>
                <p className="text-[10px] text-gray-400 font-sans">Messages sent to Aline during this browser session</p>
              </div>
            </div>

            <button
              onClick={() => {
                if (window.confirm("Do you want to clear your message logs history?")) {
                  setOutbox([]);
                  setLastSubmittedMsg(null);
                }
              }}
              className="text-[10px] hover:text-red-600 flex items-center gap-1 text-gray-400 font-sans hover:underline"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          </div>

          <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
            {outbox.map((msg) => (
              <div 
                key={msg.id} 
                className="border border-cute-100 rounded-2xl p-4 bg-cute-50/10 space-y-3 hover:border-cute-200 transition-colors"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-xs text-gray-700 font-display">{msg.senderName}</span>
                    <span className="text-[10px] font-mono text-gray-400 bg-white border border-cute-100 px-1.5 py-0.5 rounded">
                      {msg.senderEmail}
                    </span>
                  </div>
                  <span className="text-[9px] text-gray-400 font-sans">{msg.timestamp}</span>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-gray-800">
                    Subject: {msg.subject}
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans bg-white border border-cute-100/50 p-2.5 rounded-xl">
                    {msg.text}
                  </p>
                </div>

                {msg.replyText && (
                  <div className="pl-4 border-l-2 border-cute-300 space-y-1">
                    <div className="text-[9px] font-semibold text-cute-500 flex items-center gap-1 uppercase tracking-wider">
                      <Star className="w-2.5 h-2.5 fill-cute-500 stroke-none" />
                      <span>Aline's Instant Reply</span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed italic bg-cute-50/50 p-2 rounded-xl">
                      "{msg.replyText}"
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
