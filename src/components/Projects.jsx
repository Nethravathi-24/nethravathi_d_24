import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Sparkles, ChevronRight, Info, Terminal, Network } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProjectArchitectureModal } from './ProjectArchitectureModal.jsx';
import { projectArchitectures } from '../data/projectArchitectures.js';

const categories = ['All', 'AI/ML', 'Full Stack', 'Backend', 'Java', 'DevOps'];

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [selectedArchProject, setSelectedArchProject] = useState(null);

  const { projects } = portfolioData;

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="projects" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Photo 2 */}
        <div className="mb-12 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              FEATURED PORTFOLIO
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Technical projects & <span className="italic text-[#b89b6f] font-normal">intelligent systems</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Real-world web applications, AI complaint systems, RAG bots, enterprise HRMS, and system tools built during my studies.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  isActive
                    ? 'bg-[#b89b6f] text-[#060701] font-bold shadow-md shadow-[#b89b6f]/20 scale-105'
                    : 'bg-[#060701] text-neutral-400 hover:text-white border border-[#b89b6f]/25 hover:border-[#b89b6f]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Cards Grid (2 Projects per row) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl p-7 border border-[#b89b6f]/20 bg-[#060701] flex flex-col justify-between hover:border-[#b89b6f]/40 transition-all group"
              >
                <div>
                  {/* Category & Badge Header */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                        {project.category}
                      </span>
                      {project.period && (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-neutral-400 bg-[#060701] border border-[#b89b6f]/20">
                          {project.period}
                        </span>
                      )}
                    </div>
                    {project.featured && (
                      <span className="flex items-center gap-1 text-[11px] font-mono text-[#b89b6f] bg-[#b89b6f]/10 px-2.5 py-0.5 rounded-full border border-[#b89b6f]/20 shrink-0">
                        <Sparkles className="w-3 h-3 text-[#b89b6f]" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  {/* Project Name */}
                  <h3 className="text-xl font-serif-display font-normal text-white group-hover:text-[#e2d2b8] transition-colors mb-1">
                    {project.name}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs font-mono text-[#b89b6f] mb-2 italic">
                      {project.subtitle}
                    </p>
                  )}

                  {/* Description */}
                  <p className="text-neutral-300 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Interactive Terminal / Mock UI Display */}
                  {project.interactiveDisplay && (
                    <div className="mb-6 rounded-xl border border-[#b89b6f]/20 bg-[#0B0D06] overflow-hidden shadow-2xl">
                      {/* Top Category Tag Bar */}
                      <div className="px-3.5 py-2 bg-[#060701] border-b border-[#1d1d26] flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-[#b89b6f] uppercase tracking-wider">
                          {project.interactiveDisplay.categoryTag}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                          {project.interactiveDisplay.statusText}
                        </span>
                      </div>

                      {/* Window Header Bar */}
                      <div className="px-3.5 py-2 bg-[#0c0c10] border-b border-[#060701] flex items-center justify-between">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                          <span className="text-[10px] sm:text-[11px] font-mono text-neutral-400 ml-2 flex items-center gap-1.5 truncate max-w-[200px] sm:max-w-none">
                            <Terminal className="w-3 h-3 text-[#b89b6f] shrink-0" />
                            {project.interactiveDisplay.windowTitle}
                          </span>
                        </div>
                      </div>

                      {/* Display Custom Visual UI Mockup Window matching reference design */}
                      {project.id === 'reunite' && (
                        <div className="p-4 space-y-3 font-sans text-xs bg-[#0c0c11]">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-[#15151c] border border-[#22222e] rounded-xl px-3 py-2 text-[11px] text-neutral-400 font-mono truncate">
                              Search lost items: "Laptop bag in Lab 3", "ID Card"...
                            </div>
                            <button className="px-3 py-2 rounded-xl text-[10px] font-bold tracking-wider uppercase bg-[#b89b6f] text-[#060701] shrink-0 font-mono">
                              + REPORT
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-2 pt-1">
                            <div className="p-2.5 rounded-xl bg-[#14141c] border border-[#20202c] text-center space-y-1.5 flex flex-col justify-between">
                              <div className="bg-[#1a1a24] rounded-lg py-2 text-[10px] font-mono text-neutral-400 font-bold">ITEM #1</div>
                              <div className="text-[11px] font-serif-display font-medium text-white line-clamp-1">Scientific Calculator</div>
                              <div className="text-[9px] text-neutral-400 font-mono">Found: Library Room 2</div>
                              <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">CLAIMED</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#14141c] border border-[#20202c] text-center space-y-1.5 flex flex-col justify-between">
                              <div className="bg-[#1a1a24] rounded-lg py-2 text-[10px] font-mono text-neutral-400 font-bold">ITEM #2</div>
                              <div className="text-[11px] font-serif-display font-medium text-white line-clamp-1">Wireless Earbuds</div>
                              <div className="text-[9px] text-neutral-400 font-mono">Found: Seminar Hall</div>
                              <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950/80 text-amber-400 border border-amber-800/40">UNCLAIMED</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#14141c] border border-[#20202c] text-center space-y-1.5 flex flex-col justify-between">
                              <div className="bg-[#1a1a24] rounded-lg py-2 text-[10px] font-mono text-neutral-400 font-bold">ITEM #3</div>
                              <div className="text-[11px] font-serif-display font-medium text-white line-clamp-1">College ID Badge</div>
                              <div className="text-[9px] text-neutral-400 font-mono">Found: Sports Ground</div>
                              <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">RECOVERED</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.id === 'library-mgmt-fastapi' && (
                        <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 font-sans text-xs bg-[#0c0c11]">
                          <div className="sm:col-span-5 space-y-2 flex flex-col justify-between">
                            <div className="text-[11px] font-serif-display font-semibold text-[#b89b6f]">FastAPI + SQLite Routes</div>
                            <div className="space-y-1.5 font-mono text-[10px]">
                              <div className="px-2 py-1 rounded bg-[#16161f] border border-[#222230] text-emerald-400 font-semibold truncate">GET /api/v1/books</div>
                              <div className="px-2 py-1 rounded bg-[#16161f] border border-[#222230] text-amber-400 font-semibold truncate">POST /api/v1/users</div>
                              <div className="px-2 py-1 rounded bg-[#16161f] border border-[#222230] text-cyan-400 font-semibold truncate">POST /api/v1/issue</div>
                            </div>
                            <button className="w-full py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase bg-[#b89b6f] text-[#060701] font-mono">
                              SWAGGER UI TESTED
                            </button>
                          </div>
                          <div className="sm:col-span-7 space-y-2">
                            <div className="text-[11px] font-serif-display font-semibold text-white">SQLite Catalog & User Records</div>
                            <div className="space-y-1.5 font-mono text-[10px]">
                              <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] flex items-center justify-between gap-1">
                                <span className="text-neutral-300 truncate">BK-9021 | Clean Architecture</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-950/80 text-amber-400 border border-amber-800/40 shrink-0">ISSUED</span>
                              </div>
                              <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] flex items-center justify-between gap-1">
                                <span className="text-neutral-300 truncate">BK-9022 | FastAPI Microservices</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 shrink-0">AVAILABLE</span>
                              </div>
                              <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] flex items-center justify-between gap-1">
                                <span className="text-neutral-300 truncate">BK-9023 | Python Data Science</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 shrink-0">AVAILABLE</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.id === 'digital-wallet-sim' && (
                        <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 font-sans text-xs bg-[#0c0c11]">
                          <div className="sm:col-span-5 space-y-2 flex flex-col justify-between">
                            <div className="text-[11px] font-serif-display font-semibold text-[#b89b6f]">Wallet Account</div>
                            <div className="p-2 rounded-lg bg-[#16161f] border border-[#222230] space-y-1">
                              <div className="text-[9px] text-neutral-400 uppercase font-mono">User: Nethravathi D</div>
                              <div className="text-sm font-bold text-white font-mono">₹ 12,450.00</div>
                            </div>
                            <button className="w-full py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase bg-[#b89b6f] text-[#060701] font-mono">
                              + TRANSFER FUNDS
                            </button>
                          </div>
                          <div className="sm:col-span-7 space-y-2">
                            <div className="text-[11px] font-serif-display font-semibold text-white">Live Appointment Registry</div>
                            <div className="space-y-1.5 font-mono text-[10px]">
                              <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] flex items-center justify-between gap-1">
                                <span className="text-neutral-300 truncate">APT-1049 | Patient: Amit K.</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 shrink-0">CONFIRMED</span>
                              </div>
                              <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] flex items-center justify-between gap-1">
                                <span className="text-neutral-300 truncate">APT-1050 | Patient: Sneha M.</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-950/80 text-amber-400 border border-amber-800/40 shrink-0">PENDING</span>
                              </div>
                              <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] flex items-center justify-between gap-1">
                                <span className="text-neutral-300 truncate">APT-1051 | Patient: Rohan V.</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 shrink-0">CONFIRMED</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.id === 'ai-code-review-assistant' && (
                        <div className="p-4 space-y-3 font-sans text-xs bg-[#0c0c11]">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-serif-display font-semibold text-white">Streamlit Code Review Console</span>
                            <button className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-[#b89b6f] text-[#060701] font-mono">
                              ⚡ ANALYZE CODE
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-xl bg-[#060701] border border-[#20202c] text-center space-y-1">
                              <div className="text-[9px] text-neutral-400 font-mono">SYNTAX AUDIT</div>
                              <div className="text-[11px] font-bold text-emerald-400 font-mono">0 Errors</div>
                            </div>
                            <div className="p-2 rounded-xl bg-[#060701] border border-[#20202c] text-center space-y-1">
                              <div className="text-[9px] text-neutral-400 font-mono">OPTIMIZATION</div>
                              <div className="text-[11px] font-bold text-amber-400 font-mono">3.2x Speed</div>
                            </div>
                            <div className="p-2 rounded-xl bg-[#060701] border border-[#20202c] text-center space-y-1">
                              <div className="text-[9px] text-neutral-400 font-mono">SECURITY</div>
                              <div className="text-[11px] font-bold text-emerald-400 font-mono">Passed</div>
                            </div>
                          </div>
                          <div className="p-2 rounded-xl bg-[#060701] border border-[#b89b6f]/30 text-[10px] font-mono text-[#e2d2b8]">
                            [AI Reviewer]: Refactored loop indexing. Improved memory efficiency & execution speed.
                          </div>
                        </div>
                      )}

                      {project.id === 'aiops-k8s' && (
                        <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 font-sans text-xs bg-[#0c0c11]">
                          <div className="sm:col-span-5 space-y-2">
                            <div className="text-[11px] font-serif-display font-semibold text-[#b89b6f]">Cluster Workloads</div>
                            <div className="space-y-1.5 font-mono text-[10px]">
                              <div className="p-1.5 rounded bg-[#16161f] border border-[#222230] flex items-center justify-between">
                                <span className="text-neutral-300">Pod/auth-api</span>
                                <span className="px-1 py-0.5 rounded text-[8px] bg-red-950 text-red-400 border border-red-800/40">OOMKilled</span>
                              </div>
                              <div className="p-1.5 rounded bg-[#16161f] border border-[#222230] flex items-center justify-between">
                                <span className="text-neutral-300">Pod/db-service</span>
                                <span className="px-1 py-0.5 rounded text-[8px] bg-emerald-950 text-emerald-400 border border-emerald-800/40">Running</span>
                              </div>
                            </div>
                          </div>
                          <div className="sm:col-span-7 space-y-2 flex flex-col justify-between">
                            <div className="text-[11px] font-serif-display font-semibold text-white">Agentic RCA Diagnosis</div>
                            <div className="p-2 rounded-lg bg-[#060701] border border-[#b89b6f]/30 text-[10px] font-mono text-[#e2d2b8]">
                              Memory limit exceeded (Exit Code 137). Recommended limit: 1Gi.
                            </div>
                            <button className="w-full py-1.5 rounded-lg text-[10px] font-bold uppercase bg-[#b89b6f] text-[#060701] font-mono">
                              REMEDIATE CLUSTER
                            </button>
                          </div>
                        </div>
                      )}

                      {project.id === 'rag-customer-support' && (
                        <div className="p-4 space-y-2.5 font-sans text-xs bg-[#0c0c11]">
                          <div className="text-[11px] font-serif-display font-semibold text-white">RAG Knowledge Retrieval & Vector Chat</div>
                          <div className="space-y-2 font-mono text-[10px]">
                            <div className="p-2 rounded-lg bg-[#060701] border border-[#20202c] text-neutral-300">
                              <span className="text-[#b89b6f] font-bold">Customer:</span> "How do I configure API webhook retries?"
                            </div>
                            <div className="p-2 rounded-lg bg-[#060701] border border-[#b89b6f]/30 text-[#e2d2b8]">
                              <span className="text-emerald-400 font-bold">AI Bot (ChromaDB Grounded):</span> "Webhooks use exponential backoff with max 5 retry cycles."
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Key Features List */}
                  {project.features && (
                    <div className="mb-6 space-y-2 bg-[#121216] rounded-xl p-4 border border-[#1a1a22]">
                      <div className="text-[11px] font-bold tracking-wider uppercase text-[#b89b6f] mb-2">
                        Key Features & Capabilities:
                      </div>
                      <div className="space-y-1.5">
                        {project.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start space-x-2 text-xs text-neutral-300">
                            <ChevronRight className="w-3.5 h-3.5 text-[#b89b6f] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#060701] text-neutral-300 border border-[#b89b6f]/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Links */}
                <div className="pt-4 border-t border-[#b89b6f]/20 flex flex-col gap-3">
                  {/* System Architecture Action Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedArchProject(project)}
                    className="inline-flex items-center justify-between space-x-2 text-xs font-mono text-[#e2d2b8] hover:text-[#f4ecdf] transition-all bg-[#0B0D06] hover:bg-[#b89b6f]/15 px-3.5 py-2.5 rounded-xl border border-[#b89b6f]/30 hover:border-[#b89b6f]/70 w-full group/arch shadow-sm focus:outline-none focus:ring-1 focus:ring-[#b89b6f]"
                    aria-haspopup="dialog"
                    aria-label={`View system architecture for ${project.name}`}
                  >
                    <div className="flex items-center space-x-2">
                      <Network className="w-4 h-4 text-[#b89b6f] group-hover/arch:scale-110 transition-transform shrink-0" />
                      <span className="font-semibold tracking-wide">System Architecture</span>
                    </div>
                    <span className="text-[10px] text-[#b89b6f] group-hover/arch:translate-x-0.5 transition-transform font-mono">
                      Explore Diagram →
                    </span>
                  </button>

                  {/* GitHub Repo Link displaying full repository slug e.g. Nethravathi-24/AI-CODE-REVIEW-ASSISSTANT */}
                  {project.githubUrl && project.githubUrl !== '#' ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between space-x-2 text-xs font-mono text-neutral-300 hover:text-[#e2d2b8] transition-colors bg-[#060701] px-3 py-2 rounded-xl border border-[#b89b6f]/25 hover:border-[#b89b6f]/40 w-full"
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <Github className="w-4 h-4 text-[#b89b6f] shrink-0" />
                        <span className="truncate font-medium">
                          {project.githubUrl.replace('https://github.com/', '')}
                        </span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-neutral-500 shrink-0" />
                    </a>
                  ) : (
                    <div className="relative">
                      <button
                        onClick={() => setActiveTooltip(activeTooltip === `${project.id}-git` ? null : `${project.id}-git`)}
                        className="inline-flex items-center space-x-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-300 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Code (Placeholder)</span>
                        <Info className="w-3 h-3 text-neutral-500" />
                      </button>
                      {activeTooltip === `${project.id}-git` && (
                        <div className="absolute bottom-full left-0 mb-2 w-48 p-2 rounded-lg bg-[#060701] border border-[#262630] text-[11px] text-neutral-300 z-20 shadow-xl">
                          Repository link placeholder. Can be updated in portfolioData.js
                        </div>
                      )}
                    </div>
                  )}

                  {/* Live Demo Link */}
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl font-semibold text-xs tracking-wider uppercase bg-[#b89b6f] text-[#060701] hover:bg-[#e2d2b8] transition-all shadow-md font-mono"
                    >
                      <span>Launch Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* System Architecture Popup Modal */}
      <ProjectArchitectureModal
        isOpen={!!selectedArchProject}
        onClose={() => setSelectedArchProject(null)}
        project={selectedArchProject}
        architecture={selectedArchProject ? projectArchitectures[selectedArchProject.id] : null}
      />
    </section>
  );
};
