import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Activity, BarChart3, Search, Sparkles, AlertCircle, Award, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const FinalYearProject = () => {
  const { finalYearProject } = portfolioData;

  const architectureSteps = [
    {
      icon: <BarChart3 className="w-5 h-5 text-[#b89b6f]" />,
      title: "Data Processing & Preprocessing",
      desc: "Cleansing and normalizing multi-modal behavioral & workload indicators."
    },
    {
      icon: <Activity className="w-5 h-5 text-[#b89b6f]" />,
      title: "Machine Learning Risk Modeling",
      desc: "Training classification algorithms to recognize emerging workload strain patterns."
    },
    {
      icon: <Search className="w-5 h-5 text-[#b89b6f]" />,
      title: "Explainable AI (XAI) Engine",
      desc: "Utilizing feature attribution (e.g. SHAP values) to quantify input contributions."
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#b89b6f]" />,
      title: "Model Interpretability Reports",
      desc: "Translating complex model decision trees into intuitive, human-understandable visual summaries."
    }
  ];

  return (
    <section id="final-year-project" className="py-24 relative bg-[#0B0D06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#b89b6f]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header matching Photo 2 */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              CAPSTONE ACADEMIC RESEARCH
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Cognitive Early Burnout Analysis using <span className="italic text-[#b89b6f] font-normal">Explainable AI</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Applying Explainable AI (XAI) to model interpretability and risk factor analysis.
          </p>
        </div>

        {/* Featured Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-8 sm:p-12 border border-[#b89b6f]/30 bg-[#060701] shadow-2xl relative overflow-hidden"
        >
          {/* Subtle top banner accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#b89b6f] via-[#e2d2b8] to-[#b8860b]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#e2d2b8] bg-[#b89b6f]/10 px-3 py-1 rounded-full border border-[#b89b6f]/20">
                  <Brain className="w-4 h-4 text-[#b89b6f]" />
                  <span>AI &amp; Model Interpretability</span>
                </div>
                {finalYearProject.awardBadge && (
                  <a
                    href="#achievements"
                    className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold text-[#060701] bg-[#b89b6f] hover:bg-[#e2d2b8] px-3 py-1 rounded-full transition-colors shadow-md"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{finalYearProject.awardBadge}</span>
                  </a>
                )}
              </div>

              <h3 className="text-2xl sm:text-4xl font-serif-display font-normal text-white leading-tight">
                {finalYearProject.title}
              </h3>

              <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
                {finalYearProject.concept}
              </p>

              {finalYearProject.awardDetail && (
                <div className="p-4 rounded-xl bg-[#0B0D06] border border-[#b89b6f]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="flex items-start space-x-3 text-[#e2d2b8]">
                    <Award className="w-5 h-5 text-[#b89b6f] shrink-0 mt-0.5" />
                    <span>{finalYearProject.awardDetail}</span>
                  </div>
                  <a
                    href="#achievements"
                    className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold text-[#b89b6f] hover:text-[#e2d2b8] shrink-0 transition-colors"
                  >
                    <span>View Award &amp; Photos</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Responsible AI Disclaimer Box */}
              <div className="p-4 rounded-xl bg-[#121216] border border-[#b89b6f]/25 flex items-start space-x-3 text-xs sm:text-sm text-neutral-400">
                <AlertCircle className="w-5 h-5 text-[#b89b6f] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-neutral-200">Engineering Scope & Ethics: </span>
                  {finalYearProject.disclaimer}
                </div>
              </div>

              {/* Key Domains Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Data Analysis", "Machine Learning", "Prediction Modeling", "Explainable AI (XAI)", "Model Interpretability"].map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Architectural Breakdown */}
            <div className="lg:col-span-5 space-y-3">
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#b89b6f] mb-3">
                System Workflow & XAI Pipeline:
              </h4>

              {architectureSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#121216] border border-[#b89b6f]/20 hover:border-[#b89b6f]/40 transition-all flex items-start space-x-3"
                >
                  <div className="p-2 rounded-lg bg-[#060701] border border-[#b89b6f]/25 shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-neutral-200">
                      {step.title}
                    </h5>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
