import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1f1f26] bg-[#060608] py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1a1a20]">
          
          {/* Brand Info matching Photo 2 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <span className="text-2xl font-serif-display font-semibold text-white tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c59b27]" />
              <span>{personal.name}</span>
            </span>
            <span className="text-xs text-[#c59b27] font-mono uppercase tracking-wider">
              {personal.role}
            </span>
            <p className="text-xs text-neutral-500 italic pt-1">
              "Building, learning, and creating with technology."
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href={personal.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a] text-neutral-400 hover:text-[#e5b842] hover:border-[#c59b27]/60 transition-all hover:scale-105"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personal.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a] text-neutral-400 hover:text-[#e5b842] hover:border-[#c59b27]/60 transition-all hover:scale-105"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={personal.socialLinks.email}
              className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a] text-neutral-400 hover:text-[#e5b842] hover:border-[#c59b27]/60 transition-all hover:scale-105"
              aria-label="Email"
              title="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-lg bg-[#181820] border border-[#c59b27]/40 text-[#e5b842] hover:bg-[#c59b27] hover:text-black transition-all hover:scale-105 ml-2"
              aria-label="Scroll to top"
              title="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3 text-center sm:text-left font-mono">
          <div>
            © 2026 Nethravathi D. All rights reserved.
          </div>
          <div className="flex items-center space-x-2">
            <span>T. John Institute of Technology</span>
            <span>•</span>
            <span>4th Year B.E. CSE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
