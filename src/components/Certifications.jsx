import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, FileCheck, CheckCircle2, ShieldCheck, X, Calendar, Building2, Eye, Download } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const isImageFile = (filePath) => /\.(jpe?g|png|webp|gif)$/i.test(filePath || '');

  return (
    <section id="certifications" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching Editorial Theme */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              CERTIFICATIONS & ACCREDITATIONS
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Verified <span className="italic text-[#b89b6f] font-normal">certifications</span> & credentials.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Official certifications, specialized Cloud & AI coursework, and technical training credentials with verified PDF documents.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-7 border border-[#b89b6f]/20 bg-[#060701] hover:border-[#b89b6f]/40 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Header Badge & Year */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                    {cert.category}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-neutral-400 bg-[#060701] px-2.5 py-1 rounded-full border border-[#b89b6f]/25">
                    <Calendar className="w-3.5 h-3.5 text-[#b89b6f]" />
                    <span>{cert.date || cert.year}</span>
                  </div>
                </div>

                {/* Organization Icon & Name */}
                <div className="flex items-start space-x-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-[#060701] border border-[#b89b6f]/30 text-[#b89b6f] shrink-0 group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif-display font-normal text-white group-hover:text-[#e2d2b8] transition-colors leading-snug">
                      {cert.name}
                    </h3>
                    <div className="flex items-center space-x-1.5 text-xs text-[#b89b6f] font-semibold mt-1 uppercase tracking-wider">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{cert.issuer}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-[#b89b6f]/20 flex items-center justify-between gap-2">
                <span className="flex items-center space-x-1.5 text-xs font-mono text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {!cert.certificateFile
                      ? 'Verified Credential'
                      : isImageFile(cert.certificateFile)
                      ? 'Verified Certificate'
                      : 'Verified PDF'}
                  </span>
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/40 hover:bg-[#b89b6f] hover:text-[#060701] transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{cert.certificateFile ? 'Preview' : 'Details'}</span>
                  </button>

                  {cert.certificateFile && (
                    <a
                      href={cert.certificateFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#060701] text-neutral-300 border border-[#b89b6f]/25 hover:border-[#b89b6f]/60 hover:text-white transition-all"
                      title="Open Official PDF Certificate"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#b89b6f]" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox / Modal for Certificate Preview & Verification */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#b89b6f]/40 bg-[#0d0d12] shadow-2xl relative space-y-6 my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#060701] text-neutral-400 hover:text-white border border-[#b89b6f]/25 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-[#b89b6f]" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center space-x-3 pr-8">
                <div className="p-3 rounded-2xl bg-[#060701] border border-[#b89b6f]/30 text-[#b89b6f]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                    {selectedCert.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif-display font-normal text-white mt-1">
                    {selectedCert.name}
                  </h3>
                </div>
              </div>

              {/* Modal Details Grid */}
              <div className="space-y-3 text-sm text-neutral-300 border-t border-b border-[#b89b6f]/20 py-5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-500 uppercase">Issuing Body:</span>
                  <span className="text-[#e2d2b8] font-semibold">{selectedCert.issuer}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-500 uppercase">Date of Issue:</span>
                  <span className="text-neutral-200">{selectedCert.date || selectedCert.year}</span>
                </div>
                {selectedCert.credentialId && (
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-neutral-500 uppercase">Credential ID:</span>
                    <span className="text-[#e2d2b8] font-mono">{selectedCert.credentialId}</span>
                  </div>
                )}
                <div>
                  <div className="text-xs font-mono text-neutral-500 uppercase mb-1">Description:</div>
                  <p className="leading-relaxed text-neutral-300">
                    {selectedCert.description}
                  </p>
                </div>
              </div>

              {/* Embedded Certificate Preview (Image or PDF) */}
              {selectedCert.certificateFile && (
                <div className="rounded-2xl overflow-hidden border border-[#b89b6f]/25 bg-[#070709] h-64 sm:h-80 relative flex items-center justify-center">
                  {isImageFile(selectedCert.certificateFile) ? (
                    <img
                      src={selectedCert.certificateFile}
                      alt={`Certificate Preview - ${selectedCert.name}`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <iframe
                      src={`${selectedCert.certificateFile}#toolbar=0`}
                      className="w-full h-full border-0"
                      title={`Certificate Preview - ${selectedCert.name}`}
                    />
                  )}
                </div>
              )}

              {/* Modal Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {!selectedCert.certificateFile
                      ? 'Verified Credential on Resume'
                      : isImageFile(selectedCert.certificateFile)
                      ? 'Verified Official Certificate'
                      : 'Verified Official PDF Document'}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  {selectedCert.certificateFile && (
                    <a
                      href={selectedCert.certificateFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#b89b6f] text-[#060701] hover:bg-[#e2d2b8] transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>{isImageFile(selectedCert.certificateFile) ? 'Open Certificate' : 'Open Full PDF'}</span>
                    </a>
                  )}

                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30 hover:bg-[#b89b6f] hover:text-[#060701] transition-colors"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
