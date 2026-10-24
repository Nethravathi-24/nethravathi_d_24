import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Download, GraduationCap, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HeroVisual } from './HeroVisual.jsx';

export const Hero = () => {
  const { personal } = portfolioData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#0B0D06]">
      {/* Warm ambient champagne glow lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#b89b6f]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#b89b6f]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Pill matching Editorial style */}
            <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full glass-panel border border-[#b89b6f]/30 text-[#e2d2b8] text-xs sm:text-sm font-medium shadow-inner">
              <span className="w-2.5 h-2.5 rounded-full bg-[#b89b6f] animate-pulse" />
              <span className="flex items-center gap-1.5 font-mono">
                <GraduationCap className="w-4 h-4 text-[#b89b6f]" />
                {personal.currentStatus}
              </span>
              <span className="text-[#a89f91]">•</span>
              <span className="text-[#dcd3c4] hidden sm:inline">{personal.college}</span>
            </div>

            {/* Main Display Heading & Subheading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif-display font-normal tracking-tight text-[#f4ecdf] leading-tight">
                Hi, I'm{' '}
                <span className="italic font-serif-display text-[#b89b6f]">
                  {personal.name}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-light text-[#dcd3c4] flex items-center justify-center lg:justify-start gap-2.5">
                <Code2 className="w-6 h-6 text-[#b89b6f]" />
                <span className="tracking-wide">{personal.role}</span>
              </h2>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#a89f91] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personal.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3.5 rounded-lg font-semibold text-xs tracking-wider uppercase bg-[#b89b6f] hover:bg-[#e2d2b8] text-[#060701] shadow-lg shadow-[#b89b6f]/20 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={personal.resumeUrl}
                download="Nethravathi_D_Resume.pdf"
                className="px-6 py-3.5 rounded-lg font-semibold text-xs tracking-wider uppercase bg-[#060701] hover:bg-[#101309] text-[#e2d2b8] border border-[#b89b6f]/40 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3.5 rounded-lg font-semibold text-xs tracking-wider uppercase bg-transparent text-[#dcd3c4] hover:text-[#e2d2b8] border border-[#b89b6f]/25 hover:border-[#b89b6f]/60 transition-all hover:-translate-y-0.5"
              >
                Let's Connect
              </button>
            </div>

            {/* Social Icons */}
            <div className="pt-4 flex items-center justify-center lg:justify-start space-x-4">
              <span className="text-xs font-mono text-[#a89f91] uppercase tracking-widest mr-2">
                Connect:
              </span>
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#060701] border border-[#b89b6f]/20 text-[#a89f91] hover:text-[#e2d2b8] hover:border-[#b89b6f]/60 transition-all hover:scale-105"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#060701] border border-[#b89b6f]/20 text-[#a89f91] hover:text-[#e2d2b8] hover:border-[#b89b6f]/60 transition-all hover:scale-105"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={personal.socialLinks.email}
                className="p-2.5 rounded-lg bg-[#060701] border border-[#b89b6f]/20 text-[#a89f91] hover:text-[#e2d2b8] hover:border-[#b89b6f]/60 transition-all hover:scale-105"
                aria-label="Email Contact"
                title="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right Hero Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <HeroVisual />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
