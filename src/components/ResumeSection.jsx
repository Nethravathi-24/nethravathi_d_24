import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Info } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const ResumeSection = () => {
  const [showNotice, setShowNotice] = useState(false);
  const { personal } = portfolioData;

  const handleResumeClick = () => {
    setShowNotice(true);
    setTimeout(() => setShowNotice(false), 5000);
  };

  return (
    <section id="resume-section" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 sm:p-14 border border-[#b89b6f]/30 bg-[#060701] text-center space-y-6 relative overflow-hidden shadow-2xl"
        >
          {/* Background gold glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#b89b6f]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#060701] text-[#e2d2b8] text-xs font-mono tracking-wider uppercase border border-[#b89b6f]/30">
            <FileText className="w-4 h-4 text-[#b89b6f]" />
            <span>CURRICULUM VITAE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif-display font-normal text-white tracking-tight">
            Interested in <span className="italic text-[#b89b6f]">working together?</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Take a closer look at my experience, technical skills, and academic engineering background.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={personal.resumeUrl}
              download="Nethravathi_D_Resume.pdf"
              onClick={handleResumeClick}
              className="w-full sm:w-auto px-8 py-4 rounded-lg font-semibold text-xs tracking-wider uppercase bg-[#b89b6f] hover:bg-[#e2d2b8] text-[#060701] shadow-xl shadow-[#b89b6f]/20 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-3"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          {/* Quick Notice Helper */}
          {showNotice && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded-xl bg-[#060701] border border-[#262630] text-xs text-neutral-300 max-w-md mx-auto flex items-center justify-center space-x-2"
            >
              <Info className="w-4 h-4 text-[#b89b6f] shrink-0" />
              <span>
                Resume targets <code className="text-[#e2d2b8] font-mono">public/resume.pdf</code>.
              </span>
            </motion.div>
          )}

          <div className="pt-4 text-xs font-mono text-neutral-500 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>Entry-Level SWE Roles</span>
            <span>•</span>
            <span>AI &amp; Backend Engineering</span>
            <span>•</span>
            <span>Full-Stack Development</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
