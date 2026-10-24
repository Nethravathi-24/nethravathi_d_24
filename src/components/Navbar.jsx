import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navItems = [
  { name: 'HOME', href: '#hero' },
  { name: 'ABOUT', href: '#about' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'RESEARCH', href: '#publications' },
  { name: 'ARCHITECTURE', href: '#architecture' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'CERTIFICATIONS', href: '#certifications' },
  { name: 'CONTACT', href: '#contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [timeString, setTimeString] = useState('');

  // Live Location & Clock tick (Matching reference site "• Dubai 20:17")
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
      });
      setTimeString(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Section intersection detection
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3.5 shadow-xl shadow-black/60 border-b border-[#b89b6f]/20' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Name on Left */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, '#hero')}
          className="flex items-center space-x-3 group whitespace-nowrap shrink-0"
        >
          <div className="relative">
            <img
              src={portfolioData.personal.profileImage}
              alt={portfolioData.personal.name}
              className="w-8 h-8 rounded-full border border-[#b89b6f] object-cover object-top shadow-md group-hover:scale-105 transition-transform"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#b89b6f] border border-black animate-pulse" />
          </div>
          <span className="text-[#e2d2b8] font-serif-display font-semibold text-lg sm:text-xl tracking-tight group-hover:text-[#b89b6f] transition-colors whitespace-nowrap">
            {portfolioData.personal.name}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 shrink">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`relative px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-semibold tracking-[0.12em] transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#e2d2b8] font-bold' : 'text-[#a89f91] hover:text-[#e2d2b8]'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#b89b6f] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Corner: Live Time & Resume Button */}
        <div className="hidden sm:flex items-center space-x-5">
          {timeString && (
            <div className="flex items-center space-x-2 text-[11px] font-mono text-[#a89f91] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f] animate-ping" />
              <span>Bengaluru {timeString}</span>
            </div>
          )}

          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/40 hover:bg-[#b89b6f] hover:text-[#060701] transition-all shadow-md"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile menu hamburger button */}
        <div className="flex lg:hidden items-center space-x-3">
          {timeString && (
            <span className="text-[10px] font-mono text-neutral-400 sm:hidden">
              {timeString}
            </span>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#e2d2b8] hover:text-[#b89b6f] hover:bg-[#060701] focus:outline-none transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#b89b6f]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden glass-nav border-t border-[#b89b6f]/20 px-4 pt-3 pb-6 space-y-2 mt-3 overflow-hidden shadow-2xl"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#b89b6f]/15 text-[#e2d2b8] border border-[#b89b6f]/30 font-bold'
                      : 'text-[#dcd3c4] hover:bg-[#060701] hover:text-[#e2d2b8]'
                  }`}
                >
                  <span>{item.name}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#b89b6f]' : 'text-[#a89f91]'}`} />
                </a>
              );
            })}

            <div className="pt-4 border-t border-[#b89b6f]/20">
              <a
                href={portfolioData.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-semibold text-xs tracking-wider uppercase bg-[#b89b6f] hover:bg-[#e2d2b8] text-[#060701] shadow-lg transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
