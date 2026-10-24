import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Cpu, Terminal, Sparkles, Database, User, ShieldCheck, Sparkle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const HeroVisual = () => {
  const [activeTab, setActiveTab] = useState('photo'); // 'photo' | 'code'

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center p-2 sm:p-4">
      {/* Background champagne glow layers */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#b89b6f]/20 via-[#e2d2b8]/10 to-transparent rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute -inset-4 bg-gradient-to-bl from-[#b89b6f]/15 via-[#060701]/80 to-transparent rounded-full blur-2xl" />

      {/* Main Container Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 w-full glass-card rounded-2xl p-4 sm:p-5 border border-[#b89b6f]/30 shadow-2xl shadow-black/95 bg-[#060701]/95 backdrop-blur-xl flex flex-col justify-between"
      >
        {/* Header Bar with View Switcher */}
        <div className="flex items-center justify-between pb-3 border-b border-[#b89b6f]/20 mb-4">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-[#b89b6f]/50 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#e2d2b8]/60 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#b89b6f] inline-block" />
            <span className="ml-1.5 text-xs font-mono text-[#a89f91] hidden sm:inline">
              {activeTab === 'photo' ? 'nethravathi.profile' : 'nethravathi.config.ts'}
            </span>
          </div>

          {/* Tab Toggle Controls */}
          <div className="flex items-center bg-[#0B0D06] p-1 rounded-lg border border-[#b89b6f]/20">
            <button
              onClick={() => setActiveTab('photo')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'photo'
                  ? 'bg-[#b89b6f] text-[#060701] font-bold shadow-md'
                  : 'text-[#a89f91] hover:text-[#e2d2b8]'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Portrait</span>
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'code'
                  ? 'bg-[#b89b6f] text-[#060701] font-bold shadow-md'
                  : 'text-[#a89f91] hover:text-[#e2d2b8]'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Code Config</span>
            </button>
          </div>
        </div>

        {/* Dynamic Body Content */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {activeTab === 'photo' ? (
              <motion.div
                key="photo-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-4 py-2"
              >
                {/* Photo Frame with Champagne Halo Light */}
                <div className="relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-[#b89b6f] via-[#e2d2b8] to-[#b89b6f] rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse-glow" />
                  <div className="relative w-44 h-52 sm:w-48 sm:h-56 rounded-xl overflow-hidden border-2 border-[#b89b6f] shadow-2xl bg-[#060701]">
                    <img
                      src={portfolioData.personal.profileImage}
                      alt={portfolioData.personal.name}
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060701]/90 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Verification Badge */}
                  <div className="absolute -bottom-2 -right-2 bg-[#060701] text-[#e2d2b8] p-1.5 rounded-full border border-[#b89b6f] shadow-lg" title="Verified Engineering Student">
                    <ShieldCheck className="w-5 h-5 text-[#b89b6f]" />
                  </div>
                </div>

                {/* Profile Caption Tag */}
                <div className="space-y-1">
                  <h3 className="text-lg font-serif-display font-semibold text-[#f4ecdf] tracking-wide flex items-center justify-center gap-1.5">
                    <span>{portfolioData.personal.name}</span>
                    <Sparkle className="w-4 h-4 text-[#b89b6f] fill-[#b89b6f]" />
                  </h3>
                  <p className="text-xs font-mono text-[#e2d2b8] uppercase tracking-wider">
                    {portfolioData.personal.currentStatus}
                  </p>
                  <p className="text-xs text-[#a89f91]">
                    {portfolioData.personal.college}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="code-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full font-mono-code text-xs sm:text-sm space-y-2 text-[#dcd3c4] leading-relaxed overflow-x-auto text-left py-2"
              >
                <div>
                  <span className="text-[#b89b6f]">const</span>{' '}
                  <span className="text-[#e2d2b8]">student</span> = {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-[#a89f91]">name:</span>{' '}
                  <span className="text-[#e2d2b8]">"Nethravathi D"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#a89f91]">program:</span>{' '}
                  <span className="text-[#e2d2b8]">"B.E. Computer Science"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#a89f91]">college:</span>{' '}
                  <span className="text-[#e2d2b8]">"T. John Inst. of Tech"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#a89f91]">status:</span>{' '}
                  <span className="text-[#b89b6f]">"B.E. Computer Science Engineer"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#a89f91]">focusAreas:</span> [
                </div>
                <div className="pl-8 text-[#dcd3c4]">
                  "Full-Stack Dev", "AI/ML Solutions", "RAG & XAI"
                </div>
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-[#a89f91]">seeking:</span>{' '}
                  <span className="text-[#b89b6f]">"Internships & Placements"</span>
                </div>
                <div>{'}'};</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Status Line */}
        <div className="mt-3 pt-3 border-t border-[#b89b6f]/20 flex items-center justify-between text-xs text-[#a89f91] font-mono">
          <div className="flex items-center space-x-1.5 text-[#e2d2b8]">
            <span className="w-2 h-2 rounded-full bg-[#b89b6f] animate-ping" />
            <span>Ready for Opportunities</span>
          </div>
          <span className="text-[#b89b6f] font-semibold">CSE 2027</span>
        </div>
      </motion.div>

      {/* Floating Technology Badges */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-3 -right-2 z-20 editorial-pill px-3.5 py-2 rounded-full flex items-center space-x-2 text-xs font-medium shadow-lg"
      >
        <Cpu className="w-4 h-4 text-[#b89b6f]" />
        <span>Explainable AI</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-4 -left-2 z-20 editorial-pill px-3.5 py-2 rounded-full flex items-center space-x-2 text-xs font-medium shadow-lg"
      >
        <Code className="w-4 h-4 text-[#b89b6f]" />
        <span>React & Node.js</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-12 -right-4 z-20 editorial-pill px-3.5 py-2 rounded-full flex items-center space-x-2 text-xs font-medium shadow-lg"
      >
        <Sparkles className="w-4 h-4 text-[#b89b6f]" />
        <span>RAG & LangChain</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-12 -left-6 z-20 editorial-pill px-3.5 py-2 rounded-full flex items-center space-x-2 text-xs font-medium shadow-lg"
      >
        <Database className="w-4 h-4 text-[#b89b6f]" />
        <span>K8s & Docker</span>
      </motion.div>
    </div>
  );
};

