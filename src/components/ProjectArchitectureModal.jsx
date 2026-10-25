import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Network,
  ArrowRight,
  Cpu,
  Globe,
  Server,
  Database,
  Terminal,
  Layers,
  Workflow,
  CheckCircle2,
  ExternalLink,
  Github,
  Sparkles
} from 'lucide-react';

// Icon mapping helper
const iconMap = {
  Terminal: Terminal,
  Globe: Globe,
  Workflow: Workflow,
  Cpu: Cpu,
  Layers: Layers,
  Server: Server,
  Database: Database,
  Network: Network
};

export const ProjectArchitectureModal = ({ isOpen, onClose, project, architecture }) => {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousActiveElement = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Save previously focused element and manage focus
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement;
      // Prevent background scrolling
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      // Focus close button after animation frame
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);

      return () => {
        document.body.style.overflow = originalOverflow;
        clearTimeout(timer);
        if (previousActiveElement.current && typeof previousActiveElement.current.focus === 'function') {
          previousActiveElement.current.focus();
        }
      };
    }
  }, [isOpen]);

  // Handle Escape key and Tab focus trapping
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trap
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!project || !architecture) return null;

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.2 } },
    exit: { opacity: 0, transition: { duration: shouldReduceMotion ? 0 : 0.15 } }
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.95,
      y: shouldReduceMotion ? 0 : 15
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.95,
      y: shouldReduceMotion ? 0 : 15,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.15
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-labelledby="arch-modal-title"
            aria-describedby="arch-modal-desc"
            className="relative z-10 w-full max-w-5xl my-auto glass-card rounded-2xl sm:rounded-3xl border border-[#b89b6f]/35 bg-[#060701] text-[#dcd3c4] shadow-2xl shadow-black/95 flex flex-col max-h-[92vh] overflow-hidden"
          >
            {/* Top Golden Ambient Light Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#b89b6f] to-transparent opacity-80" />

            {/* Modal Header */}
            <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-5 border-b border-[#b89b6f]/20 flex items-start justify-between gap-4 bg-[#0B0D06]/70">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                    <Network className="w-3 h-3 text-[#b89b6f]" />
                    <span>{architecture.categoryBadge}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#b89b6f]/80 uppercase tracking-wider hidden sm:inline">
                    System Architecture
                  </span>
                </div>

                <h2
                  id="arch-modal-title"
                  className="text-2xl sm:text-3xl font-serif-display font-normal text-[#f4ecdf] tracking-tight"
                >
                  {architecture.projectName}
                </h2>

                <p className="text-xs sm:text-sm font-mono text-[#b89b6f]">
                  {architecture.subtitle}
                </p>
              </div>

              {/* Close Button */}
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="p-2 sm:p-2.5 rounded-xl bg-[#060701] border border-[#b89b6f]/25 text-[#a89f91] hover:text-[#f4ecdf] hover:border-[#b89b6f]/70 hover:bg-[#b89b6f]/10 transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-[#b89b6f]"
                aria-label="Close architecture modal"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="px-6 sm:px-8 py-6 space-y-8 overflow-y-auto custom-modal-scroll">
              
              {/* Architecture Overview */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#b89b6f] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f]" />
                  <span>Architecture Overview</span>
                </h3>
                <p id="arch-modal-desc" className="text-sm sm:text-base text-[#dcd3c4] leading-relaxed">
                  {architecture.overview}
                </p>
              </div>

              {/* Visual System Architecture Diagram */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#b89b6f] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f]" />
                    <span>Interactive Node-Flow Diagram</span>
                  </h3>
                  <span className="text-[10px] font-mono text-[#a89f91] hidden sm:inline">
                    Scroll horizontally on smaller screens →
                  </span>
                </div>

                {/* Diagram Canvas */}
                <div className="p-4 sm:p-6 rounded-2xl bg-[#0B0D06] border border-[#b89b6f]/25 shadow-inner overflow-x-auto">
                  <div className="min-w-[680px] flex items-center justify-between py-2">
                    {architecture.diagram.nodes.map((node, index) => {
                      const IconComponent = iconMap[node.icon] || Server;
                      const hasNext = index < architecture.diagram.nodes.length - 1;
                      const connection = architecture.diagram.connections[index];

                      return (
                        <React.Fragment key={node.id}>
                          {/* Node Box */}
                          <div className="flex-1 max-w-[170px] group/node">
                            <div className="p-3.5 rounded-xl bg-[#060701] border border-[#b89b6f]/30 hover:border-[#b89b6f]/80 hover:shadow-lg hover:shadow-[#b89b6f]/10 transition-all flex flex-col justify-between h-[150px] relative">
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <div className="p-2 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/25 text-[#b89b6f] group-hover/node:scale-105 transition-transform">
                                    <IconComponent className="w-4 h-4" />
                                  </div>
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#b89b6f]/10 text-[#e2d2b8] border border-[#b89b6f]/20 uppercase">
                                    {node.type}
                                  </span>
                                </div>
                                <h4 className="text-xs font-semibold text-[#f4ecdf] line-clamp-1 mb-1">
                                  {node.name}
                                </h4>
                              </div>
                              <p className="text-[10px] text-[#a89f91] leading-tight line-clamp-3">
                                {node.desc}
                              </p>
                            </div>
                          </div>

                          {/* Connection Arrow / Flow Label */}
                          {hasNext && (
                            <div className="px-2 flex flex-col items-center justify-center shrink-0 w-20 text-center">
                              <span className="text-[9px] font-mono text-[#b89b6f] mb-1 leading-tight line-clamp-2 px-1">
                                {connection ? connection.label : 'Data Flow'}
                              </span>
                              <div className="w-full flex items-center justify-center">
                                <div className="h-[1px] bg-gradient-to-r from-[#b89b6f]/40 to-[#b89b6f] flex-1" />
                                <ArrowRight className="w-3.5 h-3.5 text-[#b89b6f] -ml-1 shrink-0" />
                              </div>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* End-to-End Data Flow Steps */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#b89b6f] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f]" />
                  <span>Data Flow Execution Sequence</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {architecture.dataFlow.map((flow) => (
                    <div
                      key={flow.step}
                      className="p-4 rounded-xl bg-[#0B0D06] border border-[#b89b6f]/20 flex flex-col justify-between space-y-2"
                    >
                      <div>
                        <span className="text-xs font-mono font-bold text-[#b89b6f] bg-[#b89b6f]/15 px-2 py-0.5 rounded border border-[#b89b6f]/25 inline-block mb-2">
                          STEP {flow.step}
                        </span>
                        <h4 className="text-xs sm:text-sm font-semibold text-[#f4ecdf] mb-1">
                          {flow.action}
                        </h4>
                      </div>
                      <p className="text-xs text-[#a89f91] leading-relaxed">
                        {flow.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Component Breakdown */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#b89b6f] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f]" />
                  <span>Component Responsibilities</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {architecture.components.map((comp, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#0B0D06] border border-[#b89b6f]/20 hover:border-[#b89b6f]/40 transition-all space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#f4ecdf]">
                          {comp.name}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/25 shrink-0">
                          {comp.tech}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-[#b89b6f]">
                        Role: {comp.role}
                      </p>
                      <p className="text-xs text-[#a89f91] leading-relaxed">
                        {comp.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Design Decisions & Engineering Tradeoffs */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#b89b6f] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f]" />
                  <span>Key Architecture Decisions & Rationale</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {architecture.designDecisions.map((decision, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#0B0D06] border border-[#b89b6f]/20 space-y-2 flex flex-col justify-between"
                    >
                      <div className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#b89b6f] shrink-0 mt-0.5" />
                        <h4 className="text-xs sm:text-sm font-semibold text-[#f4ecdf]">
                          {decision.title}
                        </h4>
                      </div>
                      <p className="text-xs text-[#a89f91] leading-relaxed pl-6">
                        {decision.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack Tags */}
              <div className="pt-2">
                <span className="text-[11px] font-mono text-[#a89f91] block uppercase tracking-wider mb-2">
                  Technologies Utilized:
                </span>
                <div className="flex flex-wrap gap-2">
                  {architecture.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-[#0B0D06] text-[#e2d2b8] border border-[#b89b6f]/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#b89b6f]/20 bg-[#0B0D06]/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                {project.githubUrl && project.githubUrl !== '#' && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-mono text-[#dcd3c4] hover:text-[#f4ecdf] bg-[#060701] border border-[#b89b6f]/25 hover:border-[#b89b6f]/50 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-[#b89b6f]" />
                    <span>View Repository</span>
                    <ExternalLink className="w-3 h-3 text-[#a89f91]" />
                  </a>
                )}
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#b89b6f] hover:text-[#e2d2b8] transition-colors"
                  >
                    <span>Live Deployment</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider bg-[#b89b6f] text-[#060701] hover:bg-[#e2d2b8] transition-colors shadow-md ml-auto"
              >
                Close Architecture
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
