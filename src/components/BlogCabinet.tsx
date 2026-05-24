import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Sparkles, Heart, MessageSquare, Copy, 
  RefreshCw, Check, ArrowUpRight, Grid, Layout, Cpu, Calendar 
} from 'lucide-react';
import { BLOG_POSTS, PROJECT_ITEMS } from '../data';
import { BlogPost, Comment } from '../types';

export default function BlogCabinet() {
  const [activeTab, setActiveTab] = useState<'learning' | 'playgrounds'>('learning');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // Local storage likes manager
  const [likesState, setLikesState] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('aline_blog_likes');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {};
  });

  // Local storage comments manager
  const [commentsState, setCommentsState] = useState<Record<string, Comment[]>>(() => {
    try {
      const saved = localStorage.getItem('aline_blog_comments');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    
    // Initial cute mock comments to start with helper values
    const initialComments: Record<string, Comment[]> = {
      'week-one': [
        { id: '1', author: 'Sarah K.', text: 'This is so inspirational Aline! Welcome to web development, you are going to be fantastic!', timestamp: 'May 2026' },
        { id: '2', author: 'Dan Dev', text: 'Tip: Focus on building small things. This blog itself is already so polished!', timestamp: 'May 2026' }
      ],
      'web-dev-dreams': [
        { id: '3', author: 'Lily UI', text: 'Quicksand is such a gorgeous font choice! Grid/Flexbox explanation is very neat.', timestamp: 'May 2026' }
      ]
    };
    return initialComments;
  });

  const [commentInput, setCommentInput] = useState('');
  const [authorInput, setAuthorInput] = useState('');

  // Project Interactive states
  // 1. Color Palette Builder
  const [activePalette, setActivePalette] = useState<string[]>(['#F5F3FF', '#EDE9FE', '#DDD6FE', '#C4B5FD', '#8B5CF6']);
  const [copiedColorIndex, setCopiedColorIndex] = useState<number | null>(null);

  // 2. Wireframe Sandbox Frame
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);

  // Sync likes and comments with localStorage
  useEffect(() => {
    localStorage.setItem('aline_blog_likes', JSON.stringify(likesState));
  }, [likesState]);

  useEffect(() => {
    localStorage.setItem('aline_blog_comments', JSON.stringify(commentsState));
  }, [commentsState]);

  // Color generator
  const generateRandomPastelColors = () => {
    const freshPastels = [
      ['#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0284C7'], // Classic Blue Ocean
      ['#EEF2FF', '#DCE2FF', '#B5C2FF', '#8FA3FF', '#637CFF'], // Dreamy Indigo
      ['#F0FDFA', '#CCFBF1', '#99F6E4', '#5EEAD4', '#14B8A6'], // Clear Mint
      ['#FFFBEB', '#FEF3C7', '#FDE68A', '#FCD34D', '#FBBF24'], // Sweet Sunlight
      ['#ECFDF5', '#D1FAE5', '#A7F3D0', '#34D399', '#059669'], // Soft Emerald
      ['#FAF5FF', '#F3E8FF', '#E9D5FF', '#D8B4FE', '#C084FC']  // Magic Lilac
    ];
    const randomIndex = Math.floor(Math.random() * freshPastels.length);
    setActivePalette(freshPastels[randomIndex]);
  };

  const handleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikesState(prev => ({
      ...prev,
      [postId]: (prev[postId] || 0) + 1
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim() || !authorInput.trim()) return;
    const freshComment: Comment = {
      id: Date.now().toString(),
      author: authorInput.trim(),
      text: commentInput.trim(),
      timestamp: 'Just now'
    };
    setCommentsState(prev => ({
      ...prev,
      [postId]: [freshComment, ...(prev[postId] || [])]
    }));
    setCommentInput('');
    setAuthorInput('');
  };

  const handleCopyColor = (color: string, idx: number) => {
    navigator.clipboard.writeText(color);
    setCopiedColorIndex(idx);
    setTimeout(() => setCopiedColorIndex(null), 1500);
  };

  return (
    <section id="blog-space-section" className="space-y-6 scroll-mt-24">
      
      {/* Tab Select Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-2 text-center rounded-2xl shadow-sm border border-cute-100">
        <div className="flex w-full sm:w-auto p-1 bg-cute-50/50 rounded-xl gap-1">
          <button
            onClick={() => setActiveTab('learning')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-display font-semibold transition-all ${
              activeTab === 'learning'
                ? 'bg-cute-500 text-white shadow-sm'
                : 'text-gray-500 hover:text-cute-600'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>My Learning Journey 📚</span>
          </button>
          <button
            onClick={() => setActiveTab('playgrounds')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-display font-semibold transition-all ${
              activeTab === 'playgrounds'
                ? 'bg-cute-500 text-white shadow-sm'
                : 'text-gray-500 hover:text-cute-600'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Interactive Playgrounds 💻</span>
          </button>
        </div>

        <div className="text-xs text-gray-400 font-sans px-3">
          Sharing lessons and active conceptual code tools
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Tab 1: Learning Journey & Blog Posts */}
        {activeTab === 'learning' && (
          <motion.div
            key="learning-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post) => {
                const totalLikes = post.likes + (likesState[post.id] || 0);
                const postComments = commentsState[post.id] || [];
                return (
                  <motion.div
                    key={post.id}
                    id={`post-card-${post.id}`}
                    onClick={() => setSelectedPost(post)}
                    className="bg-white rounded-3xl p-6 shadow-sm border border-cute-100 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    {/* Tiny visual card decorative item */}
                    <div className="absolute top-0 right-0 w-2 h-full bg-cute-200 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="space-y-4">
                      {/* Meta layout */}
                      <div className="flex items-center justify-between text-xs text-gray-400 font-sans">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-cute-400" />
                          {post.date}
                        </span>
                        <span className="bg-cute-50 border border-cute-100/60 font-semibold px-2 py-0.5 rounded-full text-cute-600 text-[10px]">
                          {post.category}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-gray-800 leading-snug group-hover:text-cute-600 transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-gray-500 text-xs md:text-sm font-sans line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="border-t border-cute-50 pt-4 mt-5 flex items-center justify-between text-xs text-gray-400 font-medium">
                      <span className="text-cute-500 font-semibold">{post.readTime}</span>
                      
                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => handleLike(post.id, e)}
                          className="flex items-center gap-1 hover:text-cute-650 group/btn"
                        >
                          <Heart className={`w-4 h-4 group-hover/btn:scale-125 transition-transform ${likesState[post.id] ? 'fill-cute-500 text-cute-500' : 'text-gray-400'}`} />
                          <span>{totalLikes}</span>
                        </button>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4 text-gray-400" />
                          <span>{postComments.length}</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Immersive Selected Post Slider Modal */}
            {selectedPost && (
              <motion.div 
                id="blog-post-viewer"
                className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-cute-100 space-y-6 relative"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {/* Close Button or back arrow */}
                <div className="flex justify-between items-center pb-4 border-b border-cute-100/50">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-cute-100 text-cute-600 px-3 py-1 rounded-full font-bold">
                      Reading {selectedPost.category} Article
                    </span>
                    <span className="text-xs text-gray-400 font-sans">• {selectedPost.readTime}</span>
                  </div>
                  <button 
                    onClick={() => { setSelectedPost(null); setCommentInput(''); setAuthorInput(''); }}
                    className="text-xs hover:text-cute-600 font-bold bg-cute-50/75 border border-cute-100 text-gray-500 px-3 py-1.5 rounded-xl transition-all"
                  >
                    Close Article
                  </button>
                </div>

                {/* Article Header title */}
                <div className="space-y-2">
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold text-gray-800 leading-tight">
                    {selectedPost.title}
                  </h2>
                  <div className="text-xs text-cute-500 font-medium font-sans flex flex-wrap gap-1">
                    {selectedPost.tags.map(tag => (
                      <span key={tag} className="bg-cute-550/10 text-cute-600 px-2.5 py-0.5 rounded-md border border-cute-200/50">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Article Body content */}
                <div className="prose max-w-none text-gray-600 leading-relaxed font-sans text-sm md:text-base space-y-4">
                  {selectedPost.content.split('\n\n').map((para, i) => {
                    if (para.startsWith('### ')) {
                      return <h4 key={i} className="font-display font-bold text-lg text-gray-800 pt-3">{para.replace('### ', '')}</h4>;
                    }
                    if (para.startsWith('* ')) {
                      return (
                        <ul key={i} className="list-disc pl-5 space-y-1 my-2">
                          {para.split('\n').map((li, idx) => (
                            <li key={idx} className="text-gray-600">{li.replace('* ', '')}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{para}</p>;
                  })}
                </div>

                {/* Like incrementer banner */}
                <div className="bg-cute-50 rounded-2xl p-4 border border-cute-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Heart className="w-5 h-5 text-cute-500 fill-cute-500 animate-pulse" />
                    <div>
                      <div className="text-xs font-bold text-cute-850">Did you enjoy Aline's article?</div>
                      <div className="text-[10px] text-cute-600">Support her efforts by hitting the heart icon!</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleLike(selectedPost.id, e)}
                    className="bg-cute-500 hover:bg-cute-600 transition-colors text-white font-display text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm"
                  >
                    Heart Project (+{likesState[selectedPost.id] || 0})
                  </button>
                </div>

                {/* Real-time Interaction Platform (Client persistence comments) */}
                <div className="space-y-4 pt-4 border-t border-cute-100/60">
                  <h3 className="font-display font-extrabold text-gray-800 text-base flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-cute-500" />
                    <span>Reader Comments ({ (commentsState[selectedPost.id] || []).length })</span>
                  </h3>

                  {/* Form to comment */}
                  <div className="bg-cute-50/20 border border-cute-100 p-4 rounded-2xl space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans">Your Name / Handle</label>
                        <input
                          type="text"
                          value={authorInput}
                          onChange={(e) => setAuthorInput(e.target.value)}
                          placeholder="e.g. CreativeReader ✨"
                          className="w-full bg-white border border-cute-100/90 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-cute-300 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-sans">Message</label>
                        <input
                          type="text"
                          value={commentInput}
                          onChange={(e) => setCommentInput(e.target.value)}
                          placeholder="Leave some encouragement or tips!"
                          className="w-full bg-white border border-cute-100/90 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-cute-300 outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => handleAddComment(selectedPost.id)}
                        disabled={!commentInput.trim() || !authorInput.trim()}
                        className="bg-cute-500 hover:bg-cute-600 transition-colors disabled:opacity-50 disabled:pointer-events-none text-white font-display text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1"
                      >
                        Submit Post
                      </button>
                    </div>
                  </div>

                  {/* Comments lists */}
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {(commentsState[selectedPost.id] || []).length === 0 ? (
                      <p className="text-xs text-gray-400 italic py-2 text-center font-sans">
                        Quiet here. Be the first to say something inspiring! ✨
                      </p>
                    ) : (
                      (commentsState[selectedPost.id] || []).map((comment) => (
                        <div key={comment.id} className="bg-cute-50/20 border border-cute-100/40 p-3 rounded-xl space-y-1 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-gray-700 font-display">{comment.author}</span>
                            <span className="text-[10px] text-gray-400">{comment.timestamp}</span>
                          </div>
                          <p className="text-gray-600 font-sans leading-relaxed">{comment.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Tab 2: Interactive Playgrounds (Her customized code sandbox widgets) */}
        {activeTab === 'playgrounds' && (
          <motion.div
            key="playgrounds-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left side: Project Details Board */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-3xl p-5 border border-cute-100 shadow-sm space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-cute-600 uppercase tracking-wider">
                    <Grid className="w-3.5 h-3.5" />
                    <span>Project Case Files</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-gray-800">Studied Implementations</h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    Interactive proof-of-concept components representing Aline's studies in HTML/CSS frameworks, modular state logic, and visual layout systems.
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  {PROJECT_ITEMS.map((proj) => (
                    <div 
                      key={proj.id}
                      className="border border-cute-100/80 rounded-2xl p-4 bg-cute-50/10 space-y-3 hover:border-cute-200 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{proj.emoji}</span>
                        <div className="font-display font-bold text-sm text-gray-700">{proj.title}</div>
                      </div>
                      <p className="text-xs text-gray-500 font-sans">{proj.description}</p>
                      
                      <div className="flex flex-wrap gap-1">
                        {proj.tech.map((t) => (
                          <span key={t} className="bg-white border border-cute-100 text-[10px] px-2 py-0.5 rounded font-medium text-gray-400 font-mono">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="space-y-1 border-t border-cute-50 pt-2.5">
                        {proj.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[10px] text-gray-600 font-sans">
                            <span className="w-1 h-1 bg-cute-400 rounded-full flex-shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Functional widgets in action */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* PLAYGROUND WIDGET 1: Pixel Palette Generator */}
              <div className="bg-white rounded-3xl p-5 md:p-6 border border-cute-100 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cute-50 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-violet-100 rounded-xl text-violet-500 fill-violet-100 font-sans">🎨</span>
                    <div>
                      <h4 className="font-display font-bold text-base text-gray-800 leading-tight">Pixel Palette Generator</h4>
                      <p className="text-[10px] text-gray-400 font-sans">UX Theory: High contrast pastel scales</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={generateRandomPastelColors}
                    className="bg-cute-500 hover:bg-cute-600 transition-colors text-white font-display text-xs font-bold px-3 py-1.5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
                    <span>Generate Colors</span>
                  </button>
                </div>

                {/* The Palette block */}
                <div className="grid grid-cols-5 gap-1.5 md:gap-3">
                  {activePalette.map((color, idx) => {
                    const isCopied = copiedColorIndex === idx;
                    return (
                      <div key={idx} className="space-y-1.5">
                        <button
                          onClick={() => handleCopyColor(color, idx)}
                          style={{ backgroundColor: color }}
                          className="w-full h-16 md:h-20 rounded-xl shadow-inner border border-black/5 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center group"
                        >
                          {isCopied ? (
                            <Check className="w-4 h-4 text-gray-800 bg-white/70 rounded-full p-0.5 shadow-sm" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-800/20 group-hover:text-gray-800/75 transition-colors opacity-0 group-hover:opacity-100" />
                          )}
                        </button>
                        <div className="text-[10px] md:text-xs text-center font-mono font-semibold text-gray-500">
                          {color}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Practical Demo application of selected palette colors */}
                <div className="p-4 rounded-2xl border border-cute-100/60 transition-colors text-xs space-y-3" style={{ backgroundColor: activePalette[0] }}>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold" style={{ color: activePalette[4] }}>Mock Brand UI Preview</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full border bg-white" style={{ borderColor: activePalette[2] }}>Live Colors Applied</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="p-3 bg-white/90 rounded-xl border space-y-2 border-black/5">
                      <div className="h-2 w-12 rounded bg-gray-200" />
                      <div className="h-4 w-24 rounded font-bold text-gray-800">Cute UI Card component</div>
                      <div className="h-2 w-full rounded bg-gray-100" />
                      <div className="flex gap-1.5">
                        <button className="px-2 py-1.5 rounded-lg text-[9px] text-white" style={{ backgroundColor: activePalette[4] }}>Button Accent</button>
                        <button className="px-2 py-1.5 rounded-lg text-[9px] text-gray-500 border border-gray-200 uppercase">Secondary</button>
                      </div>
                    </div>

                    <div className="p-3 bg-white/90 rounded-xl border flex flex-col justify-between border-black/5">
                      <p className="text-[10px] text-gray-400 italic">"Good design comes from selecting colors with unified visual contrast and alignment rules."</p>
                      <div className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: activePalette[3] }} />
                        <span className="text-[9px] font-bold text-gray-700">Aline Designer API</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PLAYGROUND WIDGET 2: Responsive Sandbox Wireframe Sim */}
              <div className="bg-white rounded-3xl p-5 md:p-6 border border-cute-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-cute-50 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-teal-100 rounded-xl text-teal-500">📐</span>
                    <div>
                      <h4 className="font-display font-bold text-base text-gray-800 leading-tight">Responsive UI Sandbox</h4>
                      <p className="text-[10px] text-gray-400 font-sans">UX Concept: Layout blueprints vs High Fidelity styling</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setWireframeMode(!wireframeMode)}
                    className={`text-xs font-display font-bold px-3 py-1.5 rounded-xl transition-all border ${
                      wireframeMode
                        ? 'bg-gray-800 text-white border-transparent'
                        : 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100'
                    }`}
                  >
                    {wireframeMode ? "Switch to Hi-Fi ✨" : "Switch to Blueprint Mode 📐"}
                  </button>
                </div>

                {/* Actual Sandbox card renderer */}
                <div className={`p-4 border rounded-2xl transition-all space-y-4 ${
                  wireframeMode 
                    ? 'border-dashed border-gray-300 bg-gray-50 font-mono text-gray-400' 
                    : 'border-cute-100 bg-gradient-to-tr from-cute-50/40 via-white to-cute-100/10'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        wireframeMode ? 'bg-gray-200 border border-dashed border-gray-400 text-gray-400' : 'bg-cute-100 text-cute-500 shadow-sm'
                      }`}>
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        {wireframeMode ? (
                          <div className="h-3.5 w-24 bg-gray-200 rounded border border-dashed border-gray-400" />
                        ) : (
                          <div className="font-display font-bold text-xs text-gray-800">Dynamic App Container</div>
                        )}
                        <span className="text-[9px] text-gray-450">{wireframeMode ? "[CONTAINER_LABEL_META]" : "v2.6 Stable"}</span>
                      </div>
                    </div>

                    <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded-full font-semibold">
                      {wireframeMode ? "GRID_1X" : "Aline Tech Stack"}
                    </span>
                  </div>

                  {/* Body elements responsive grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className={`p-3 rounded-xl border ${wireframeMode ? 'border-dashed border-gray-300 bg-white space-y-2' : 'bg-white shadow-xs border-cute-100/50 space-y-1'}`}>
                      {wireframeMode ? (
                        <>
                          <div className="h-3 w-12 bg-gray-200 rounded" />
                          <div className="h-2 w-full bg-gray-100 rounded animate-pulse" />
                          <div className="h-2 w-2/3 bg-gray-100 rounded" />
                        </>
                      ) : (
                        <>
                          <div className="text-[9px] uppercase tracking-widest text-cute-400 font-bold">1. Front-End</div>
                          <p className="text-xs font-bold font-display text-gray-700">Modular React</p>
                          <p className="text-[10px] text-gray-400 leading-snug font-sans">Using reactive hooks to control fluid interfaces.</p>
                        </>
                      )}
                    </div>

                    <div className={`p-3 rounded-xl border ${wireframeMode ? 'border-dashed border-gray-300 bg-white space-y-2' : 'bg-white shadow-xs border-cute-100/50 space-y-1'}`}>
                      {wireframeMode ? (
                        <>
                          <div className="h-3 w-12 bg-gray-200 rounded" />
                          <div className="h-2 w-full bg-gray-100 rounded animate-pulse" />
                          <div className="h-2 w-2/3 bg-gray-100 rounded" />
                        </>
                      ) : (
                        <>
                          <div className="text-[9px] uppercase tracking-widest text-teal-500 font-bold">2. Styling</div>
                          <p className="text-xs font-bold font-display text-gray-700">Tailwind Engine</p>
                          <p className="text-[10px] text-gray-400 leading-snug font-sans">Constructing custom palettes with structural utilities.</p>
                        </>
                      )}
                    </div>

                    <div className={`p-3 rounded-xl border ${wireframeMode ? 'border-dashed border-gray-300 bg-white space-y-2' : 'bg-white shadow-xs border-cute-100/50 space-y-1'}`}>
                      {wireframeMode ? (
                        <>
                          <div className="h-3 w-12 bg-gray-200 rounded" />
                          <div className="h-2 w-full bg-gray-100 rounded animate-pulse" />
                          <div className="h-2 w-2/3 bg-gray-100 rounded" />
                        </>
                      ) : (
                        <>
                          <div className="text-[9px] uppercase tracking-widest text-amber-500 font-bold">3. Database</div>
                          <p className="text-xs font-bold font-display text-gray-700">SQL Schema</p>
                          <p className="text-[10px] text-gray-400 leading-snug font-sans">Designing strict logic arrays for reliable storage maps.</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
