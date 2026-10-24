import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Terminal, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const AiPlayground = () => {
  const { aiPlayground } = portfolioData;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [customQuery, setCustomQuery] = useState('');
  const [activeAnswer, setActiveAnswer] = useState(aiPlayground.sampleQuestions[0].a);
  const [isThinking, setIsThinking] = useState(false);

  const handleQuestionSelect = (idx) => {
    setSelectedIdx(idx);
    setIsThinking(true);
    setTimeout(() => {
      setActiveAnswer(aiPlayground.sampleQuestions[idx].a);
      setIsThinking(false);
    }, 300);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    setIsThinking(true);
    setTimeout(() => {
      setActiveAnswer(`[RAG Retrieval System Grounding]: Match found in Resume PDF. Nethravathi specialises in Python, FastAPI, React, LangChain, and Agentic AI. For exact query details: "${customQuery.trim()}", please refer to her detailed resume or live project repositories.`);
      setIsThinking(false);
      setCustomQuery('');
    }, 400);
  };

  return (
    <section id="ai-playground" className="py-24 relative bg-[#060608] border-t border-[#1a1a22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              INTERACTIVE AI PLAYGROUND
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Test my <span className="italic text-[#b89b6f] font-normal">Agentic AI & RAG</span> engine.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Interact with a simulated RAG Assistant grounded in Nethravathi's professional resume.
          </p>
        </div>

        {/* Playground Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Sample Queries */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[#b89b6f]/20 bg-[#060701] space-y-5 h-full flex flex-col justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#b89b6f] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Select a Sample RAG Prompt:</span>
              </div>

              <div className="space-y-3 flex-1 flex flex-col justify-center">
                {aiPlayground.sampleQuestions.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuestionSelect(idx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl text-xs sm:text-sm transition-all flex items-start space-x-3 ${
                      selectedIdx === idx
                        ? 'bg-[#b89b6f]/15 text-[#e2d2b8] border border-[#b89b6f]/40 shadow-md font-medium'
                        : 'bg-[#060701] text-neutral-300 border border-[#b89b6f]/25 hover:border-[#b89b6f]/30 hover:text-white'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 shrink-0 mt-0.5 text-[#b89b6f]" />
                    <span>{item.q}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Simulated Chat Window */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-[#b89b6f]/20 bg-[#060701] flex flex-col justify-between shadow-2xl">
            
            {/* Terminal Top Bar */}
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#1a1a22]">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-neutral-400 ml-2 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#b89b6f]" />
                    rag-agent-v1.0.py
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800/40">
                  Vector Store: Ready
                </span>
              </div>

              {/* RAG Context Display */}
              <div className="space-y-4 mb-6">
                <div className="p-3.5 rounded-xl bg-[#14141a] border border-[#22222d] text-xs text-neutral-300 font-mono flex items-center justify-between">
                  <span className="text-neutral-400">Selected Prompt:</span>
                  <span className="text-[#e2d2b8] font-medium">{aiPlayground.sampleQuestions[selectedIdx].q}</span>
                </div>

                <div className="p-5 rounded-xl bg-[#09090c] border border-[#1d1d26] text-xs leading-relaxed text-neutral-200 min-h-[140px] flex items-center">
                  {isThinking ? (
                    <div className="flex items-center space-x-2 text-[#b89b6f] font-mono">
                      <span className="animate-spin text-base">⚙</span>
                      <span>Retrieving vector embeddings & synthesizing answer...</span>
                    </div>
                  ) : (
                    <p className="text-neutral-200 leading-relaxed font-sans text-sm">
                      {activeAnswer}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Prompt Input Form */}
            <form onSubmit={handleCustomSubmit} className="relative">
              <input
                type="text"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                placeholder="Ask custom question about Nethravathi's experience..."
                className="w-full bg-[#060701] border border-[#22222e] rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#b89b6f] transition-colors pr-12"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 p-1.5 rounded-lg bg-[#b89b6f] text-[#060701] hover:bg-[#e2d2b8] transition-colors"
                title="Send Prompt"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
