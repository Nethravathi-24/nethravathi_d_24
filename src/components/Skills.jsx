import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              SKILLS & EXPERTISE
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-[#f4ecdf] leading-tight">
            Fluent in <span className="italic text-[#b89b6f] font-normal">both</span> software & AI engineering.
          </h2>
        </div>

        {/* Outer Frame Grid */}
        <div className="border border-[#b89b6f]/20 bg-[#060701] rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-[#b89b6f]/15">
            {skills.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-8 border-b md:border-b-0 border-r-0 lg:border-r border-[#b89b6f]/15 last:border-r-0 flex flex-col justify-between hover:bg-[#101309]/50 transition-colors"
              >
                <div>
                  {/* Category Title */}
                  <h3 className="text-xs font-bold tracking-[0.2em] text-[#b89b6f] uppercase mb-6 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b89b6f]" />
                    <span>{group.category}</span>
                  </h3>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-1.5 rounded-full text-xs font-normal text-[#dcd3c4] bg-[#0B0D06] border border-[#b89b6f]/25 hover:border-[#b89b6f]/80 hover:text-[#e2d2b8] transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
