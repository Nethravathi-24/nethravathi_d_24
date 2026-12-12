import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, Send, CheckCircle2, MapPin, Copy, Check, AlertCircle, ExternalLink, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Contact = () => {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personal.socialLinks.emailRaw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDirectEmailDraft = () => {
    const subject = encodeURIComponent(
      formData.name ? `Portfolio Inquiry from ${formData.name}` : 'Portfolio Collaboration / Inquiry'
    );
    const body = encodeURIComponent(
      formData.message
        ? `${formData.message}\n\n---\nSender: ${formData.name || 'Visitor'}\nEmail: ${formData.email || ''}`
        : `Hi Nethravathi,\n\nI reviewed your portfolio and would like to connect with you regarding opportunities/collaborations.\n\nBest regards,\n${formData.name || 'Visitor'}`
    );
    window.open(`mailto:${personal.socialLinks.emailRaw}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personal.socialLinks.emailRaw}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name}`,
          _replyto: formData.email,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setSubmitStatus('success');
        setStatusMessage(
          `Thank you, ${formData.name}! Your message has been sent directly to ${personal.socialLinks.emailRaw}. I'll get back to you shortly.`
        );
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
        setStatusMessage(
          data.message || 'Submission could not be completed automatically. Please use the direct email link below.'
        );
      }
    } catch (err) {
      setSubmitStatus('error');
      setStatusMessage('Network connection issue. You can send your message directly via email below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Let's <span className="italic text-[#b89b6f] font-normal">Connect</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Open to entry-level software engineering roles, AI/backend development, full-stack opportunities, and tech collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#b89b6f]/20 bg-[#060701] space-y-6">
              <h3 className="text-2xl font-serif-display font-normal text-white mb-2">
                Contact Information
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Feel free to reach out via email or connect with me on LinkedIn and GitHub.
              </p>

              <div className="space-y-4 pt-2">
                {/* Email Card with Copy Helper */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#060701] border border-[#b89b6f]/25 hover:border-[#b89b6f]/40 transition-all group">
                  <a
                    href={personal.socialLinks.email}
                    className="flex items-center space-x-4 flex-1 min-w-0"
                    title="Click to compose email"
                  >
                    <div className="p-3 rounded-lg bg-[#060701] text-[#b89b6f] border border-[#b89b6f]/25 group-hover:scale-105 transition-transform shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-[11px] font-mono text-neutral-500 uppercase">Email</div>
                      <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e2d2b8] transition-colors truncate">
                        {personal.socialLinks.emailRaw}
                      </div>
                    </div>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    className="ml-3 p-2 rounded-lg bg-[#1a1a24] hover:bg-[#252533] text-neutral-400 hover:text-white border border-[#2a2a38] transition-all flex items-center space-x-1.5 shrink-0 text-xs"
                    title="Copy email to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn Card */}
                <a
                  href={personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#060701] border border-[#b89b6f]/25 hover:border-[#b89b6f]/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#060701] text-[#b89b6f] border border-[#b89b6f]/25 group-hover:scale-105 transition-transform shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">LinkedIn</div>
                    <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e2d2b8] transition-colors truncate">
                      Nethravathi D (LinkedIn Profile)
                    </div>
                  </div>
                </a>

                {/* GitHub Card */}
                <a
                  href={personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#060701] border border-[#b89b6f]/25 hover:border-[#b89b6f]/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#060701] text-[#b89b6f] border border-[#b89b6f]/25 group-hover:scale-105 transition-transform shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">GitHub</div>
                    <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e2d2b8] transition-colors truncate">
                      Nethravathi D (GitHub Repositories)
                    </div>
                  </div>
                </a>

                {/* Phone Card */}
                {personal.socialLinks.phone && (
                  <a
                    href={`tel:${personal.socialLinks.phone.replace(/\s+/g, '')}`}
                    className="flex items-center space-x-4 p-4 rounded-xl bg-[#060701] border border-[#b89b6f]/25 hover:border-[#b89b6f]/40 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-[#060701] text-[#b89b6f] border border-[#b89b6f]/25 group-hover:scale-105 transition-transform shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-neutral-500 uppercase">Phone</div>
                      <div className="text-sm font-semibold text-neutral-200 group-hover:text-[#e2d2b8] transition-colors truncate">
                        {personal.socialLinks.phone}
                      </div>
                    </div>
                  </a>
                )}

                {/* Location Card */}
                <div className="flex items-center space-x-4 p-4 rounded-xl bg-[#060701] border border-[#b89b6f]/25">
                  <div className="p-3 rounded-lg bg-[#060701] text-[#b89b6f] border border-[#b89b6f]/25 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-neutral-500 uppercase">Location</div>
                    <div className="text-sm font-semibold text-neutral-200 truncate">
                      T John Institute of Technology, Bengaluru
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#b89b6f]/20 bg-[#060701]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-serif-display font-normal text-white">
                  Send a Message
                </h3>
                <span className="text-xs font-mono text-neutral-500 hidden sm:inline">
                  Direct Inbox Delivery
                </span>
              </div>

              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 flex items-start space-x-3 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold text-emerald-200">Message Delivered!</p>
                      <p className="text-xs text-emerald-300/90 leading-relaxed">{statusMessage}</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 flex items-start space-x-3 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-2 flex-1">
                      <p className="font-semibold text-amber-200">Notice</p>
                      <p className="text-xs text-amber-300/90 leading-relaxed">{statusMessage}</p>
                      <button
                        type="button"
                        onClick={handleDirectEmailDraft}
                        className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#e2d2b8] hover:underline"
                      >
                        <span>Open pre-filled draft in your Email app</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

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
                    className="w-full px-4 py-3.5 rounded-xl bg-[#060701] border border-[#b89b6f]/25 text-white placeholder-neutral-600 focus:outline-none focus:border-[#b89b6f] focus:ring-1 focus:ring-[#b89b6f] transition-all text-sm"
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
                    className="w-full px-4 py-3.5 rounded-xl bg-[#060701] border border-[#b89b6f]/25 text-white placeholder-neutral-600 focus:outline-none focus:border-[#b89b6f] focus:ring-1 focus:ring-[#b89b6f] transition-all text-sm"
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
                    className="w-full px-4 py-3.5 rounded-xl bg-[#060701] border border-[#b89b6f]/25 text-white placeholder-neutral-600 focus:outline-none focus:border-[#b89b6f] focus:ring-1 focus:ring-[#b89b6f] transition-all text-sm resize-none"
                  ></textarea>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl font-semibold text-xs tracking-wider uppercase bg-[#b89b6f] hover:bg-[#e2d2b8] text-[#060701] shadow-lg shadow-[#b89b6f]/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                        <span>Sending Directly to Inbox...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center">
                    <button
                      type="button"
                      onClick={handleDirectEmailDraft}
                      className="text-xs text-neutral-400 hover:text-[#e2d2b8] transition-colors flex items-center space-x-1.5 py-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Or click to open draft directly in your Email app</span>
                    </button>
                  </div>
                </div>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

