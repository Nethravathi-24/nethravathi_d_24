import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, GitBranch, Star, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const GithubMetrics = () => {
  const { githubStats } = portfolioData;

  if (!githubStats) return null;

  return (
    <section id="github-stats" className="py-20 relative bg-[#08080a] border-t border-[#1a1a22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card rounded-2xl p-8 sm:p-10 border border-[#1f1f26] bg-[#0c0c0f] shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            
            {/* Left Overview */}
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center space-x-3">
                <Github className="w-6 h-6 text-[#c59b27]" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#c59b27] uppercase">
                  GITHUB PROFILE & REPOSITORY INDEX
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-serif-display text-white font-normal leading-tight">
                Explore <span className="italic text-[#c59b27]">source code & projects</span> on GitHub.
              </h3>

              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                Check out active repositories featuring full-stack applications, Agentic AI algorithms, FastAPI endpoints, and Java database simulation engines.
              </p>

              <div className="pt-2">
                <a
                  href={githubStats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-xs tracking-wider uppercase bg-[#181820] text-[#e5b842] border border-[#c59b27]/40 hover:bg-[#c59b27] hover:text-black transition-all shadow-md"
                >
                  <Github className="w-4 h-4" />
                  <span>Visit github.com/{githubStats.username}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Repo Quick Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0 lg:w-1/2">
              {githubStats.repos.map((repo, i) => (
                <a
                  key={i}
                  href={`${githubStats.profileUrl}/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-[#14141a] border border-[#22222d] hover:border-[#c59b27]/50 transition-all block group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-white group-hover:text-[#e5b842] transition-colors truncate max-w-[170px]">
                      {repo.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#c59b27] bg-[#c59b27]/10 px-2 py-0.5 rounded border border-[#c59b27]/20">
                      {repo.lang}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 truncate">
                    {repo.desc}
                  </p>
                </a>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
