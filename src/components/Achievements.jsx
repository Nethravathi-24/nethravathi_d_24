import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, ExternalLink, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Achievements = () => {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Photo 2 */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              HONORS & COMPETITIONS
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Achievements & <span className="italic text-[#b89b6f] font-normal">hackathons</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Hackathon victories, technical competitions, skill olympics, and residential technology bootcamps.
          </p>
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="glass-card rounded-3xl p-8 border border-[#b89b6f]/20 bg-[#060701] hover:border-[#b89b6f]/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-[#060701] border border-[#b89b6f]/30 text-[#b89b6f]">
                    <Award className="w-6 h-6 text-[#b89b6f]" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-serif-display font-normal text-white group-hover:text-[#e2d2b8] transition-colors pt-2">
                  {item.title}
                </h3>

                <div className="inline-block text-xs font-mono font-semibold text-[#b89b6f] bg-[#060701] px-3 py-1 rounded-full border border-[#b89b6f]/25">
                  {item.domain}
                </div>

                <p className="text-neutral-300 text-sm leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#b89b6f]/20 flex items-center justify-between text-xs text-neutral-400">
                <span className="flex items-center space-x-1.5 text-emerald-400 font-mono">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Achievement</span>
                </span>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30 hover:bg-[#b89b6f] hover:text-[#060701] transition-all"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>View Post</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
