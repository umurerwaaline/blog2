import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { STUDY_ITEMS } from '../data';
import { StudyItem } from '../types';

function IconWrapper({ name, className }: { name: string; className?: string }) {
  const LucideIcon = (Icons as any)[name];
  if (!LucideIcon) return <Icons.BookOpen className={className} />;
  return <LucideIcon className={className} />;
}

// Mini Quiz data relevant to studied concepts to make the component highly interactive
const INTERACTIVE_QUIZZES: Record<string, { question: string; options: string[]; answerIndex: number; hint: string }> = {
  html: {
    question: "Which HTML5 semantic element is most appropriate for a side column containing related links?",
    options: ["<aside>", "<section>", "<div>", "<sidebar>"],
    answerIndex: 0,
    hint: "<aside> represents content that is tangentially related to the content around it."
  },
  css: {
    question: "In CSS Flexbox, which property controls alignment along the cross-axis?",
    options: ["justify-content", "align-items", "flex-direction", "grid-template"],
    answerIndex: 1,
    hint: "While justify-content aligns items along the main axis, align-items aligns them along the cross axis."
  },
  react: {
    question: "What is the primary rule of React Hooks regarding execution order?",
    options: ["They can be called inside conditional blocks", "They must always be called at the very top level of your component", "They should only be triggered inside loops", "They can be called anywhere as long as they are capitalized"],
    answerIndex: 1,
    hint: "Hooks cannot be placed inside conditions, loops, or nested functions to guarantee they run in the exact same sequence on every render."
  },
  javascript: {
    question: "Which array method creates a new array filtered down to elements that pass a test?",
    options: [".map()", ".forEach()", ".find()", ".filter()"],
    answerIndex: 3,
    hint: "The filter() method creates a shallow copy of a portion of a given array, filtered down to just the elements."
  },
  php: {
    question: "In PHP, how do you declare a variable?",
    options: ["var myVar;", "let $myVar;", "$myVar;", "myVar = $val;"],
    answerIndex: 2,
    hint: "All variables in PHP must begin with a dollar sign symbol ($)."
  },
  database: {
    question: "What does SQL stand for?",
    options: ["Simple Query Language", "Structured Query Language", "Schema Queue Logic", "Server Query Link"],
    answerIndex: 1,
    hint: "Structured Query Language is standard for interacting with relational databases."
  },
  networking: {
    question: "What is the standard HTTP status code for 'Unauthorized' access?",
    options: ["403 Forbidden", "401 Unauthorized", "404 Not Found", "500 Server Error"],
    answerIndex: 1,
    hint: "401 is Unauthorized, whereas 403 is Forbidden where authentication is valid but doesn't grant access."
  },
  uiux: {
    question: "What is the main purpose of building a 'wireframe' during UI design?",
    options: ["Adding final colorful details", "Validating structural layouts and element hierarchies", "Writing backend integrations", "Exporting photos"],
    answerIndex: 1,
    hint: "Wireframes focus on skeletal layouts, structural flow, and functional placement before assets join."
  }
};

export default function CareerSkills() {
  const [selectedId, setSelectedId] = useState<string>("html");
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);

  const selectedSkill = STUDY_ITEMS.find(item => item.id === selectedId) || STUDY_ITEMS[0];
  const activeQuiz = INTERACTIVE_QUIZZES[selectedSkill.id];

  const handleSelectSkill = (id: string) => {
    setSelectedId(id);
    setQuizAnswered(null);
    setShowHint(false);
  };

  return (
    <section id="studies-skills-section" className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-cute-100 space-y-6 scroll-mt-24">
      
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cute-100/50 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xl">📚</span>
            <h2 className="font-display text-2xl font-bold text-gray-800">What I Studied</h2>
          </div>
          <p className="text-xs md:text-sm text-gray-400 font-sans">
            Every day I continue learning to improve my skills and grow in the tech industry.
          </p>
        </div>
        
        {/* Study Motto Badge */}
        <div className="flex items-center gap-1 bg-cute-50 border border-cute-100 rounded-full px-3 py-1 self-start">
          <Icons.Bookmark className="w-3.5 h-3.5 text-cute-500" />
          <span className="text-xs font-semibold text-cute-700">Code & Concept Mastery</span>
        </div>
      </div>

      {/* Grid: Toggles / Menu and Details card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Toggle navigation on left (col 12 to 5) */}
        <div className="lg:col-span-5 space-y-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-2 block mb-2">
            Select Curriculum Subject
          </span>
          <div className="flex flex-row overflow-x-auto lg:flex-col gap-2 pb-2 lg:pb-0 scrollbar-none snap-x">
            {STUDY_ITEMS.map((item) => {
              const isActive = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  id={`skill-btn-${item.id}`}
                  onClick={() => handleSelectSkill(item.id)}
                  className={`flex items-center gap-3 w-full p-3.5 rounded-2xl transition-all text-left snap-start min-w-[150px] md:min-w-[180px] lg:min-w-0 ${
                    isActive
                      ? 'bg-cute-500 text-white shadow-md shadow-cute-100 border-transparent translate-r-1'
                      : 'bg-cute-50/20 hover:bg-cute-50 text-gray-600 border border-cute-100/50 hover:border-cute-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isActive ? 'bg-white/20 text-white' : 'bg-cute-100/50 text-cute-500'
                  }`}>
                    <IconWrapper name={item.id === 'html' ? 'ChevronRight' : item.id === 'css' ? 'Palette' : item.id === 'react' ? 'Atom' : item.id === 'javascript' ? 'FileCode' : item.id === 'php' ? 'Code' : item.id === 'database' ? 'Database' : item.id === 'networking' ? 'Globe' : 'Figma'} className="w-4 h-4" />
                  </div>
                  <div className="flex-grow">
                    <div className="text-sm font-display font-medium leading-none mb-1">{item.title}</div>
                    <span className={`text-[10px] uppercase tracking-wider ${isActive ? 'text-white/80' : 'text-gray-400'}`}>
                      {item.difficulty}
                    </span>
                  </div>
                  <Icons.ArrowRight className={`w-4 h-4 opacity-50 ${isActive ? 'block' : 'hidden md:block'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Subject Details on right (col 12 to 7) */}
        <div className="lg:col-span-7 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="bg-cute-50/30 border border-cute-100/80 rounded-2xl p-5 md:p-6 space-y-5"
            >
              {/* Skill Brief Banner */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 id={`details-title-${selectedSkill.id}`} className="font-display font-bold text-xl text-gray-800">
                    {selectedSkill.title}
                  </h3>
                  <span className="text-xs bg-cute-100 text-cute-600 px-2 py-0.5 rounded-full font-medium">
                    {selectedSkill.difficulty} Scale
                  </span>
                </div>
                <p className="text-sm text-gray-500 font-sans leading-relaxed">
                  {selectedSkill.description}
                </p>
              </div>

              {/* Dynamic Checkboxes lists */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-cute-600 uppercase tracking-widest">
                  Key Learnings & Milestones
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {selectedSkill.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs md:text-sm text-gray-600 font-sans leading-snug">
                      <div className="rounded-full bg-green-100 p-0.5 mt-0.5 text-green-600 flex-shrink-0">
                        <Icons.Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive self-tester playground */}
              {activeQuiz && (
                <div className="border-t border-cute-100/65 pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cute-500 uppercase tracking-wider flex items-center gap-1">
                      <Icons.Play className="w-3 h-3 fill-cute-500 stroke-none" />
                      Aline's Study Tester
                    </span>
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className="text-[10px] text-gray-400 hover:text-cute-500 hover:underline flex items-center gap-0.5 font-sans"
                    >
                      <Icons.HelpCircle className="w-3 h-3" />
                      {showHint ? "Hide Hint" : "Need Hint?"}
                    </button>
                  </div>

                  <p className="text-xs md:text-sm font-semibold text-gray-700 leading-snug">
                    {activeQuiz.question}
                  </p>

                  {/* Options layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {activeQuiz.options.map((option, idx) => {
                      const isCorrect = idx === activeQuiz.answerIndex;
                      const hasSelected = quizAnswered !== null;
                      const isSelectedByUser = quizAnswered === idx;

                      let btnStyle = "bg-white hover:bg-cute-50/50 text-gray-600 border border-cute-100/80";
                      if (hasSelected) {
                        if (isCorrect) {
                          btnStyle = "bg-green-100 text-green-700 border-green-300 font-medium";
                        } else if (isSelectedByUser) {
                          btnStyle = "bg-red-100 text-red-700 border-red-300";
                        } else {
                          btnStyle = "bg-white text-gray-300 border-gray-100 pointer-events-none";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          id={`quiz-option-${idx}`}
                          disabled={hasSelected}
                          onClick={() => setQuizAnswered(idx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{option}</span>
                          {hasSelected && isCorrect && <Icons.ThumbsUp className="w-3.5 h-3.5 text-green-600" />}
                          {hasSelected && isSelectedByUser && !isCorrect && <Icons.AlertCircle className="w-3.5 h-3.5 text-red-600" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback line or hints */}
                  <AnimatePresence>
                    {showHint && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-amber-50 rounded-xl p-3 text-xs text-amber-800 border border-amber-100 font-sans font-medium"
                      >
                        💡 <strong>Hint:</strong> {activeQuiz.hint}
                      </motion.div>
                    )}

                    {quizAnswered !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-xl p-3 text-xs flex items-center justify-between font-sans ${
                          quizAnswered === activeQuiz.answerIndex
                            ? 'bg-green-50 text-green-800 border border-green-100'
                            : 'bg-red-50 text-red-800 border border-red-100'
                        }`}
                      >
                        <span>
                          {quizAnswered === activeQuiz.answerIndex
                            ? "🎉 Fantastic! That is 100% correct. Keep learning!"
                            : `❌ Oh! That's incorrect, but don't worry. The correct answer was "${activeQuiz.options[activeQuiz.answerIndex]}".`}
                        </span>
                        <button
                          onClick={() => setQuizAnswered(null)}
                          className="hover:underline font-bold text-cute-500 uppercase tracking-wide text-[10px]"
                        >
                          Retry
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="bg-yellow-50/50 rounded-2xl p-4 border border-yellow-100 text-xs text-yellow-800 leading-relaxed font-sans flex items-start gap-2">
            <Icons.Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Continual Refinement Policy:</strong> Aline exercises structural logic by coding mini sandboxes and auditing secure code practices. New subjects like Advanced React Server Components and dynamic frameworks are being reviewed daily!
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
