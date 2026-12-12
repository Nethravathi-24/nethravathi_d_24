import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle, ExternalLink, Linkedin, Images, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Achievements = () => {
  const { achievements } = portfolioData;
  const [galleryState, setGalleryState] = useState(null); // { item, index }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!galleryState) return;
      if (e.key === 'Escape') {
        setGalleryState(null);
      } else if (e.key === 'ArrowRight') {
        setGalleryState((prev) => ({
          ...prev,
          index: (prev.index + 1) % prev.item.photos.length
        }));
      } else if (e.key === 'ArrowLeft') {
        setGalleryState((prev) => ({
          ...prev,
          index: (prev.index - 1 + prev.item.photos.length) % prev.item.photos.length
        }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryState]);

  const openGallery = (item, index = 0) => {
    setGalleryState({ item, index });
  };

  return (
    <section id="achievements" className="py-24 relative bg-[#0B0D06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-[#b89b6f]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#b89b6f] uppercase">
              HONORS & COMPETITIONS
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-serif-display font-normal text-white leading-tight">
            Achievements & <span className="italic text-[#b89b6f] font-normal">awards</span>.
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl">
            Conference best-paper honors, hackathon victories, technical competitions, and residential technology bootcamps.
          </p>
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-8 border border-[#b89b6f]/20 bg-[#060701] hover:border-[#b89b6f]/40 transition-all flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-3 rounded-xl bg-[#060701] border border-[#b89b6f]/30 text-[#b89b6f]">
                    <Award className="w-6 h-6 text-[#b89b6f]" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-serif-display font-normal text-white group-hover:text-[#e2d2b8] transition-colors pt-1">
                  {item.title}
                </h3>

                <div className="inline-block text-xs font-mono font-semibold text-[#b89b6f] bg-[#060701] px-3 py-1 rounded-full border border-[#b89b6f]/25">
                  {item.domain}
                </div>

                <p className="text-neutral-300 text-sm leading-relaxed pt-1">
                  {item.description}
                </p>

                {/* Photo Thumbnail Strip if photos exist */}
                {item.photos && item.photos.length > 0 && (
                  <div className={`grid gap-2.5 pt-2 ${item.photos.length === 1 ? 'grid-cols-1' : 'grid-cols-3'}`}>
                    {item.photos.map((photo, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => openGallery(item, pIdx)}
                        className={`relative rounded-xl overflow-hidden border border-[#b89b6f]/25 hover:border-[#b89b6f] transition-all bg-[#0B0D06] group/thumb focus:outline-none focus:ring-1 focus:ring-[#b89b6f] ${
                          item.photos.length === 1 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                        title={photo.caption}
                      >
                        <img
                          src={photo.src}
                          alt={photo.label}
                          className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2.5 py-1.5 text-left">
                          <span className="text-[10px] font-mono text-[#e2d2b8] block truncate">
                            {photo.label}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#b89b6f]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span className="flex items-center space-x-1.5 text-emerald-400 font-mono">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Achievement</span>
                </span>

                <div className="flex items-center gap-2">
                  {item.photos && item.photos.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openGallery(item, 0)}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/40 hover:bg-[#b89b6f] hover:text-[#060701] transition-all"
                    >
                      <Images className="w-3.5 h-3.5" />
                      <span>{item.photos.length === 1 ? 'View Certificate' : 'View Photos & Certificate'}</span>
                    </button>
                  )}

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
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Photo & Certificate Gallery Lightbox Modal */}
      <AnimatePresence>
        {galleryState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setGalleryState(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-[#b89b6f]/40 bg-[#0d0d12] shadow-2xl relative space-y-5 my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setGalleryState(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#060701] text-neutral-400 hover:text-white border border-[#b89b6f]/25 transition-colors z-10"
                aria-label="Close gallery"
              >
                <X className="w-5 h-5 text-[#b89b6f]" />
              </button>

              {/* Modal Header */}
              <div className="pr-10 space-y-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#060701] text-[#e2d2b8] border border-[#b89b6f]/30">
                  {galleryState.item.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif-display font-normal text-white">
                  {galleryState.item.title}
                </h3>
                <p className="text-xs font-mono text-[#b89b6f]">
                  {galleryState.item.domain}
                </p>
              </div>

              {/* Active Photo Display */}
              <div className="relative rounded-2xl overflow-hidden border border-[#b89b6f]/30 bg-[#060701] flex items-center justify-center">
                <img
                  src={galleryState.item.photos[galleryState.index].src}
                  alt={galleryState.item.photos[galleryState.index].caption}
                  className="max-h-[60vh] w-full object-contain"
                />

                {galleryState.item.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryState((prev) => ({
                          ...prev,
                          index: (prev.index - 1 + prev.item.photos.length) % prev.item.photos.length
                        }))
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 text-[#e2d2b8] border border-[#b89b6f]/40 hover:bg-[#b89b6f] hover:text-[#060701] transition-colors"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryState((prev) => ({
                          ...prev,
                          index: (prev.index + 1) % prev.item.photos.length
                        }))
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 text-[#e2d2b8] border border-[#b89b6f]/40 hover:bg-[#b89b6f] hover:text-[#060701] transition-colors"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-300">
                <span>{galleryState.item.photos[galleryState.index].caption}</span>
                <span className="font-mono text-[#b89b6f] shrink-0">
                  {galleryState.index + 1} / {galleryState.item.photos.length}
                </span>
              </div>

              {/* Thumbnail Selector */}
              {galleryState.item.photos.length > 1 && (
                <div className="grid grid-cols-3 gap-3 pt-1">
                  {galleryState.item.photos.map((photo, pIdx) => {
                    const isActive = pIdx === galleryState.index;
                    return (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => setGalleryState((prev) => ({ ...prev, index: pIdx }))}
                        className={`rounded-xl overflow-hidden border transition-all text-left bg-[#060701] ${
                          isActive
                            ? 'border-[#b89b6f] ring-1 ring-[#b89b6f]'
                            : 'border-[#b89b6f]/20 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.label}
                          className="w-full h-16 sm:h-20 object-cover"
                        />
                        <div className="px-2 py-1 text-[10px] font-mono text-[#e2d2b8] truncate">
                          {photo.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
