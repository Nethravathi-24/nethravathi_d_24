import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 relative bg-[#08080a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Matching Photo 2 */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#c59b27]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#c59b27] uppercase">
              SKILLS & EXPERTISE
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Fluent in <span className="italic text-[#c59b27] font-normal">both</span> software & AI engineering.
          </h2>
        </div>

        {/* Outer Frame Grid matching Photo 2 */}
        <div className="border border-[#1f1f26] bg-[#0b0b0e] rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-[#1f1f26]">
            {skills.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-8 border-b md:border-b-0 border-r-0 lg:border-r border-[#1f1f26] last:border-r-0 flex flex-col justify-between hover:bg-[#101015]/60 transition-colors"
              >
                <div>
                  {/* Category Title matching Photo 2 */}
                  <h3 className="text-xs font-bold tracking-[0.2em] text-[#c59b27] uppercase mb-6 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                    <span>{group.category}</span>
                  </h3>

                  {/* Skill Badges matching Photo 2 */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-1.5 rounded-full text-xs font-normal text-neutral-300 bg-[#141419] border border-[#25252e] hover:border-[#c59b27]/60 hover:text-[#e5b842] transition-colors cursor-default"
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
