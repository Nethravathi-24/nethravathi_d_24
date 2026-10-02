import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Brain, Rocket, CheckCircle2, MapPin, Mail, Github, Linkedin, Award, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const { personal } = portfolioData;

  const focusCards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-[#c59b27]" />,
      title: "CSE Candidate",
      desc: "Currently pursuing 4th Year B.E. Computer Science & Engineering at T. John Institute of Technology."
    },
    {
      icon: <Code className="w-5 h-5 text-[#c59b27]" />,
      title: "Project Builder",
      desc: "Developing full-stack web applications, campus management portals, and software backend tools."
    },
    {
      icon: <Brain className="w-5 h-5 text-[#c59b27]" />,
      title: "AI Enthusiast",
      desc: "Exploring Explainable AI (XAI), Retrieval-Augmented Generation (RAG), and intelligent agents."
    },
    {
      icon: <Rocket className="w-5 h-5 text-[#c59b27]" />,
      title: "Practical Thinker",
      desc: "Driven by solving real-world challenges through clean code, algorithms, and modern frameworks."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#08080a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#c59b27]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#c59b27] uppercase">
              ABOUT NETHRAVATHI
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Engineering student & <span className="italic text-[#c59b27] font-normal">technical explorer</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Dedicated to learning, building, and exploring practical technology solutions.
          </p>
        </div>

        {/* About Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Profile Photo Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 glass-card rounded-2xl p-6 border border-[#c59b27]/30 bg-[#0c0c0f] flex flex-col justify-between items-center text-center relative overflow-hidden group"
          >
            {/* Background Lighting */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-[#c59b27]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-[#e5b842]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="w-full flex flex-col items-center space-y-5">
              {/* Photo Frame */}
              <div className="relative group/photo mt-2">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#c59b27] to-[#e5b842] rounded-2xl blur opacity-50 group-hover/photo:opacity-100 transition duration-300 animate-pulse-glow" />
                <div className="relative w-48 h-60 rounded-xl overflow-hidden border-2 border-[#c59b27]/80 shadow-2xl bg-black">
                  <img
                    src={personal.profileImage}
                    alt={personal.name}
                    className="w-full h-full object-cover object-top transform group-hover/photo:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
              </div>

              {/* Identity & Status Details */}
              <div className="space-y-2 w-full">
                <h3 className="text-xl font-serif-display font-semibold text-white tracking-wide">
                  {personal.name}
                </h3>
                <p className="text-xs font-mono text-[#e5b842] tracking-wider uppercase">
                  {personal.currentStatus}
                </p>
                <div className="flex items-center justify-center space-x-2 text-xs text-neutral-400">
                  <MapPin className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Bengaluru, Karnataka, India</span>
                </div>
              </div>

              {/* Stats / Badges pill list */}
              <div className="w-full pt-4 border-t border-[#1f1f26] grid grid-cols-2 gap-2 text-left">
                <div className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a]">
                  <span className="text-[10px] font-mono text-neutral-500 block uppercase">Degree</span>
                  <span className="text-xs font-semibold text-white">B.E. CSE</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a]">
                  <span className="text-[10px] font-mono text-neutral-500 block uppercase">Graduation</span>
                  <span className="text-xs font-semibold text-[#e5b842]">2026 Batch</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a]">
                  <span className="text-[10px] font-mono text-neutral-500 block uppercase">Focus</span>
                  <span className="text-xs font-semibold text-white">AI/ML & Web</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#141419] border border-[#22222a]">
                  <span className="text-[10px] font-mono text-neutral-500 block uppercase">Hackathon</span>
                  <span className="text-xs font-semibold text-[#e5b842]">4th Rank</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="w-full pt-5 mt-4 border-t border-[#1f1f26] flex items-center justify-center space-x-3">
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#141419] border border-[#22222a] text-neutral-400 hover:text-[#e5b842] hover:border-[#c59b27]/60 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#141419] border border-[#22222a] text-neutral-400 hover:text-[#e5b842] hover:border-[#c59b27]/60 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personal.socialLinks.email}
                className="p-2 rounded-lg bg-[#141419] border border-[#22222a] text-neutral-400 hover:text-[#e5b842] hover:border-[#c59b27]/60 transition-all"
                title="Email Nethravathi"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Narrative & Focus Cards */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            
            {/* Narrative Bio Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-[#1f1f26] bg-[#0c0c0f] space-y-6"
            >
              <h3 className="text-2xl font-serif-display font-normal text-white flex items-center gap-2">
                <span>Building Foundations for the Future</span>
              </h3>
              
              {personal.bioParagraphs.map((paragraph, index) => (
                <p key={index} className="text-neutral-300 leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}

              <div className="pt-6 border-t border-[#1f1f26]">
                <h4 className="text-xs font-bold text-[#c59b27] tracking-[0.2em] uppercase mb-4">
                  Core Engineering Focus Areas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Full-Stack Web Development",
                    "AI/ML & Explainable AI",
                    "Database Architecture & SQL",
                    "DevOps & Container Workloads",
                    "Algorithmic Problem Solving",
                    "Software Quality & Testing"
                  ].map((interest, i) => (
                    <div key={i} className="flex items-center space-x-2.5 text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-[#c59b27] shrink-0" />
                      <span>{interest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* 4 Focus Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {focusCards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-xl p-5 border border-[#1f1f26] bg-[#0c0c0f] hover:border-[#c59b27]/40 transition-all group flex items-start space-x-4"
                >
                  <div className="p-3 rounded-lg bg-[#141419] border border-[#22222a] shrink-0 group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white group-hover:text-[#e5b842] transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

