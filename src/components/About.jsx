import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Brain, Rocket, CheckCircle2, MapPin, Mail, Github, Linkedin, Award, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const { personal } = portfolioData;

  const focusCards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-[#b89b6f]" />,
      title: "Final-Year B.E. CSE",
      desc: "9.11/10 CGPA (through 6th semester) at T John Institute of Technology, graduating 2027."
    },
    {
      icon: <Code className="w-5 h-5 text-[#b89b6f]" />,
      title: "Backend & Full-Stack",
      desc: "Building RESTful APIs and web apps with FastAPI, NestJS, TypeScript, React.js, and SQL databases."
    },
    {
      icon: <Brain className="w-5 h-5 text-[#b89b6f]" />,
      title: "Agentic AI & RAG",
      desc: "Developing LangChain, LangGraph, RAG, and Explainable AI (XAI) applications grounded in data."
    },
    {
      icon: <Rocket className="w-5 h-5 text-[#b89b6f]" />,
      title: "Practical Engineering",
      desc: "Focused on writing reliable, well-tested software across internships, hackathons, and team projects."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              ABOUT NETHRAVATHI
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-[#f4ecdf] leading-tight">
            Engineering student & <span className="italic text-[#b89b6f] font-normal">technical explorer</span>.
          </h2>
          <p className="text-[#a89f91] text-base sm:text-lg max-w-2xl">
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
            className="lg:col-span-4 glass-card rounded-2xl p-6 border border-[#b89b6f]/30 bg-[#060701] flex flex-col justify-between items-center text-center relative overflow-hidden group shadow-2xl"
          >
            {/* Background Lighting */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-[#b89b6f]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-[#e2d2b8]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="w-full flex flex-col items-center space-y-5">
              {/* Photo Frame */}
              <div className="relative group/photo mt-2">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#b89b6f] to-[#e2d2b8] rounded-2xl blur opacity-50 group-hover/photo:opacity-100 transition duration-300 animate-pulse-glow" />
                <div className="relative w-48 h-60 rounded-xl overflow-hidden border-2 border-[#b89b6f]/80 shadow-2xl bg-[#060701]">
                  <img
                    src={personal.profileImage}
                    alt={personal.name}
                    className="w-full h-full object-cover object-top transform group-hover/photo:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060701]/80 via-transparent to-transparent" />
                </div>
              </div>

              {/* Identity & Status Details */}
              <div className="space-y-2 w-full">
                <h3 className="text-xl font-serif-display font-semibold text-[#f4ecdf] tracking-wide">
                  {personal.name}
                </h3>
                <p className="text-xs font-mono text-[#e2d2b8] tracking-wider uppercase">
                  {personal.currentStatus}
                </p>
                <div className="flex items-center justify-center space-x-2 text-xs text-[#a89f91]">
                  <MapPin className="w-3.5 h-3.5 text-[#b89b6f]" />
                  <span>Bengaluru, Karnataka, India</span>
                </div>
              </div>

              {/* Stats / Badges pill list */}
              <div className="w-full pt-4 border-t border-[#b89b6f]/20 grid grid-cols-2 gap-2 text-left">
                <div className="p-2.5 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20">
                  <span className="text-[10px] font-mono text-[#a89f91] block uppercase">CGPA</span>
                  <span className="text-xs font-semibold text-[#e2d2b8]">9.11 / 10</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20">
                  <span className="text-[10px] font-mono text-[#a89f91] block uppercase">Graduation</span>
                  <span className="text-xs font-semibold text-[#f4ecdf]">2027 Batch</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20">
                  <span className="text-[10px] font-mono text-[#a89f91] block uppercase">Focus</span>
                  <span className="text-xs font-semibold text-[#f4ecdf]">AI & Backend</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20">
                  <span className="text-[10px] font-mono text-[#a89f91] block uppercase">Hackathon</span>
                  <span className="text-xs font-semibold text-[#e2d2b8]">4th Rank</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="w-full pt-5 mt-4 border-t border-[#b89b6f]/20 flex items-center justify-center space-x-3">
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20 text-[#a89f91] hover:text-[#e2d2b8] hover:border-[#b89b6f]/60 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20 text-[#a89f91] hover:text-[#e2d2b8] hover:border-[#b89b6f]/60 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personal.socialLinks.email}
                className="p-2 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20 text-[#a89f91] hover:text-[#e2d2b8] hover:border-[#b89b6f]/60 transition-all"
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
              className="glass-card rounded-2xl p-6 sm:p-8 border border-[#b89b6f]/20 bg-[#060701] space-y-6 shadow-xl"
            >
              <h3 className="text-2xl font-serif-display font-normal text-[#f4ecdf] flex items-center gap-2">
                <span>Building Foundations for the Future</span>
              </h3>
              
              {personal.bioParagraphs.map((paragraph, index) => (
                <p key={index} className="text-[#dcd3c4] leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}

              <div className="pt-6 border-t border-[#b89b6f]/20">
                <h4 className="text-xs font-bold text-[#b89b6f] tracking-[0.2em] uppercase mb-4">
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
                    <div key={i} className="flex items-center space-x-2.5 text-sm text-[#dcd3c4]">
                      <CheckCircle2 className="w-4 h-4 text-[#b89b6f] shrink-0" />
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
                  className="glass-card rounded-xl p-5 border border-[#b89b6f]/20 bg-[#060701] hover:border-[#b89b6f]/50 transition-all group flex items-start space-x-4 shadow-lg"
                >
                  <div className="p-3 rounded-lg bg-[#0B0D06] border border-[#b89b6f]/20 shrink-0 group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#f4ecdf] group-hover:text-[#e2d2b8] transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-xs text-[#a89f91] mt-1 leading-relaxed">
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

