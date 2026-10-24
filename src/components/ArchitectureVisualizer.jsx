import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ArrowRight, Layers, Workflow, CheckCircle, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const ArchitectureVisualizer = () => {
  const { architectures } = portfolioData;
  const [activeArchId, setActiveArchId] = useState(architectures?.[0]?.id || '');

  if (!architectures || architectures.length === 0) return null;

  const currentArch = architectures.find((a) => a.id === activeArchId) || architectures[0];

  return (
    <section id="architecture" className="py-24 relative bg-[#0B0D06] border-t border-[#1a1a22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              SYSTEM DESIGN & ARCHITECTURE
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Engineering <span className="italic text-[#b89b6f] font-normal">workflows & data pipelines</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Visualizing multi-layer stateful AI pipelines, Agentic AI execution paths, and cloud infrastructure telemetry loops.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          {architectures.map((arch) => {
            const isActive = arch.id === activeArchId;
            return (
              <button
                key={arch.id}
                onClick={() => setActiveArchId(arch.id)}
                className={`px-5 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center space-x-2.5 ${
                  isActive
                    ? 'bg-[#b89b6f] text-[#060701] shadow-lg shadow-[#b89b6f]/20 scale-105 font-bold'
                    : 'bg-[#060701] text-neutral-400 hover:text-white border border-[#b89b6f]/25 hover:border-[#b89b6f]/40'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{arch.title}</span>
              </button>
            );
          })}
        </div>

        {/* Architecture Diagram Container */}
        <div className="glass-card rounded-2xl p-8 sm:p-10 border border-[#b89b6f]/20 bg-[#060701] shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                {currentArch.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-display text-white mt-3 font-normal">
                {currentArch.title}
              </h3>
              <p className="text-xs font-mono text-neutral-400 mt-1">
                {currentArch.subtitle}
              </p>
            </div>
            <Workflow className="w-8 h-8 text-[#b89b6f] hidden sm:block shrink-0 opacity-80" />
          </div>

          <p className="text-neutral-300 text-sm mb-10 leading-relaxed max-w-3xl">
            {currentArch.description}
          </p>

          {/* Flow Pipeline Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {currentArch.steps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="p-5 rounded-xl bg-[#14141a] border border-[#22222d] group-hover:border-[#b89b6f]/50 transition-all h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold text-[#b89b6f] bg-[#b89b6f]/10 px-2 py-0.5 rounded border border-[#b89b6f]/20">
                        STEP {step.num}
                      </span>
                      {idx < currentArch.steps.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-neutral-600 hidden md:block" />
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
