import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Contact = () => {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#08080a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Photo 2 */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#c59b27]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#c59b27] uppercase">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Let's <span className="italic text-[#c59b27] font-normal">Connect</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Open to software development, AI/ML, full-stack internships, campus placement opportunities, and tech collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#1f1f26] bg-[#0c0c0f] space-y-6">
              <h3 className="text-2xl font-serif-display font-normal text-white mb-2">
                Contact Information
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Feel free to reach out via email or connect with me on LinkedIn and GitHub.
              </p>

              <div className="space-y-4 pt-2">
                {/* Email Card */}
                <a
                  href={personal.socialLinks.email}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#141419] border border-[#22222a] hover:border-[#c59b27]/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#181820] text-[#c59b27] border border-[#25252e] group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Email</div>
                    <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e5b842] transition-colors">
                      {personal.socialLinks.emailRaw}
                    </div>
                  </div>
                </a>

                {/* LinkedIn Card */}
                <a
                  href={personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#141419] border border-[#22222a] hover:border-[#c59b27]/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#181820] text-[#c59b27] border border-[#25252e] group-hover:scale-105 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">LinkedIn</div>
                    <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e5b842] transition-colors">
                      Nethravathi D (LinkedIn Profile)
                    </div>
                  </div>
                </a>

                {/* GitHub Card */}
                <a
                  href={personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#141419] border border-[#22222a] hover:border-[#c59b27]/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#181820] text-[#c59b27] border border-[#25252e] group-hover:scale-105 transition-transform">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">GitHub</div>
                    <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e5b842] transition-colors">
                      Nethravathi D (GitHub Repositories)
                    </div>
                  </div>
                </a>

                {/* Location Card */}
                <div className="flex items-center space-x-4 p-4 rounded-xl bg-[#141419] border border-[#22222a]">
                  <div className="p-3 rounded-lg bg-[#181820] text-[#c59b27] border border-[#25252e]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Location</div>
                    <div className="text-sm font-semibold text-neutral-200">
                      T. John Institute of Technology, Bengaluru
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#1f1f26] bg-[#0c0c0f]">
              <h3 className="text-2xl font-serif-display font-normal text-white mb-6">
                Send a Message
              </h3>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-[#16161c] border border-emerald-500/40 text-emerald-300 flex items-center space-x-3 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Thank you for reaching out! Your message has been prepared for transmission.</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-neutral-400 mb-2 uppercase font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Smith"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#141419] border border-[#22222a] text-white placeholder-neutral-600 focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-neutral-400 mb-2 uppercase font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alex@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#141419] border border-[#22222a] text-white placeholder-neutral-600 focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-neutral-400 mb-2 uppercase font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share internship details, placement inquiries, or project collaboration messages..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#141419] border border-[#22222a] text-white placeholder-neutral-600 focus:outline-none focus:border-[#c59b27] focus:ring-1 focus:ring-[#c59b27] transition-all text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-lg font-semibold text-xs tracking-wider uppercase bg-[#c59b27] hover:bg-[#e5b842] text-black shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                      <span>Sending Message...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
