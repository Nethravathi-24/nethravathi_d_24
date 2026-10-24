import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Award, CheckCircle2, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Publications = () => {
  const { publications } = portfolioData;

  if (!publications || publications.length === 0) return null;

  return (
    <section id="publications" className="py-24 relative bg-[#060608] border-t border-[#1a1a22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              RESEARCH & PUBLICATIONS
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Peer-reviewed <span className="italic text-[#b89b6f] font-normal">research & literature</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Academic research work focusing on Explainable AI (XAI), multi-factorial risk modeling, and conversational AI assistants.
          </p>
        </div>

        {/* Publication Cards Grid */}
        <div className="space-y-8">
          {publications.map((pub) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-2xl p-8 border border-[#b89b6f]/20 bg-[#060701] hover:border-[#b89b6f]/40 transition-all shadow-xl"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="space-y-4 flex-1">
                  
                  {/* Badges & Year */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#b89b6f]/10 text-[#e2d2b8] border border-[#b89b6f]/30">
                      <Award className="w-3.5 h-3.5 text-[#b89b6f]" />
                      <span>{pub.badge}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono text-neutral-400 bg-[#060701] border border-[#b89b6f]/25">
                      {pub.journal} • {pub.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-serif-display text-white font-normal leading-snug">
                    {pub.title}
                  </h3>

                  {/* Domain & Abstract */}
                  <p className="text-sm font-mono text-[#b89b6f]/90 uppercase tracking-wider">
                    Domain: {pub.domain}
                  </p>
                  
                  <p className="text-neutral-300 text-sm leading-relaxed max-w-4xl">
                    {pub.abstract}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {pub.highlights.map((h, i) => (
                      <div key={i} className="flex items-center space-x-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-[#b89b6f] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Right Action Button */}
                <div className="shrink-0 flex items-center">
                  <span className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30 shadow-md">
                    <BookOpen className="w-4 h-4 text-[#b89b6f]" />
                    <span>Published in IJSRED 2026</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
