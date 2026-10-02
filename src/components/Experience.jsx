import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building2, FileCheck, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 relative bg-[#08080a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Photo 2 */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#c59b27]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#c59b27] uppercase">
              PRACTICAL EXPERIENCE
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Internships & <span className="italic text-[#c59b27] font-normal">industry exposure</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Hands-on technical contributions, hardware interfacing, and Agentic AI engineering internships.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-[#1f1f26] space-y-12">
          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[#08080a] border-2 border-[#c59b27] flex items-center justify-center group-hover:scale-125 group-hover:bg-[#c59b27] transition-all shadow-md shadow-[#c59b27]/20">
                <span className="w-2 h-2 rounded-full bg-[#c59b27] group-hover:bg-black" />
              </div>

              {/* Card Container */}
              <div className="glass-card rounded-2xl p-7 border border-[#1f1f26] bg-[#0c0c0f] hover:border-[#c59b27]/40 transition-all space-y-4">
                
                {/* Role & Company Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f1f26] pb-4">
                  <div>
                    <h3 className="text-xl font-serif-display font-normal text-white group-hover:text-[#e5b842] transition-colors">
                      {item.role}
                    </h3>
                    <div className="flex items-center space-x-2 text-xs font-semibold text-[#c59b27] uppercase tracking-wider mt-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{item.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono text-neutral-400 bg-[#141419] border border-[#22222a] w-fit">
                    <Calendar className="w-3.5 h-3.5 text-[#c59b27]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Description & Bullet Highlights */}
                {item.highlights && item.highlights.length > 0 ? (
                  <ul className="space-y-2 text-neutral-300 text-sm sm:text-base leading-relaxed">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27] shrink-0 mt-2" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                )}

                {/* Linked Official PDF Certificates */}
                {item.certificates && item.certificates.length > 0 && (
                  <div className="pt-3 border-t border-[#1f1f26] space-y-2">
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Official Internship Certificates:</div>
                    <div className="flex flex-wrap gap-2">
                      {item.certificates.map((cert, cIdx) => (
                        <a
                          key={cIdx}
                          href={cert.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16161c] text-[#e5b842] border border-[#c59b27]/30 hover:bg-[#c59b27] hover:text-black transition-all"
                        >
                          <FileCheck className="w-3.5 h-3.5" />
                          <span>{cert.name}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 ml-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skill Badges */}
                {item.skills && item.skills.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {item.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#141419] text-neutral-300 border border-[#22222a]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
