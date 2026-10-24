import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BookOpen, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Photo 2 */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              ACADEMIC BACKGROUND
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Undergraduate <span className="italic text-[#b89b6f] font-normal">Education</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Undergraduate degree in Computer Science and Engineering.
          </p>
        </div>

        {/* Education Highlight Card */}
        <div className="max-w-3xl mx-auto">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8 sm:p-10 border border-[#b89b6f]/20 bg-[#060701] hover:border-[#b89b6f]/40 transition-all space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#b89b6f]/20 pb-6">
                <div className="space-y-1">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                    Bachelor of Engineering
                  </span>
                  <h3 className="text-2xl font-serif-display font-normal text-white pt-2">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center space-x-2 text-neutral-300 font-medium">
                    <MapPin className="w-4 h-4 text-[#b89b6f]" />
                    <span>{edu.institution}</span>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-xl bg-[#060701] border border-[#b89b6f]/30 text-[#e2d2b8] text-xs font-mono text-center w-fit">
                  {edu.status}
                </div>
              </div>

              <p className="text-neutral-300 text-base leading-relaxed">
                {edu.description}
              </p>

              {/* Core Coursework Grid */}
              <div className="pt-2">
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#b89b6f] mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#b89b6f]" />
                  <span>Key Coursework & Focus Areas:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {edu.coreSubjects.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center space-x-2.5 p-3.5 rounded-xl bg-[#121216] border border-[#b89b6f]/20 text-xs sm:text-sm text-neutral-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#b89b6f] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
