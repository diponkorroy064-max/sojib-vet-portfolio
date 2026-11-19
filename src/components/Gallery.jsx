"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  Camera,
  Maximize2,
  X,
  MapPin,
  Calendar,
  Microscope,
  Building2,
  Syringe,
  Layers,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function Gallery() {
  const { gallery } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveLightboxItem(null);
      }
    };
    if (activeLightboxItem) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeLightboxItem]);

  const categories = ["All", "Lab Work", "Farm Visits", "Treatment Camps"];

  const filteredItems =
    activeCategory === "All"
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  const iconForCategory = (cat) => {
    switch (cat) {
      case "Lab Work":
        return Microscope;
      case "Farm Visits":
        return Building2;
      case "Treatment Camps":
        return Syringe;
      default:
        return Camera;
    }
  };

  return (
    <section id="gallery" className="min-h-screen flex items-center justify-center py-12 md:py-16 bg-white/70 border-t border-slate-200/60 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
            <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
            <span>FIELD OBSERVATIONS &bull; CLINICAL GALLERY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
            Field Work &amp; Clinical Gallery
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Photographic and procedural records from parasitology diagnostic suites, commercial livestock units, and rural outreach camps.
          </p>

          {/* Filter Pills (Anicare rounded-full style) */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => {
              const Icon = iconForCategory(cat);
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? "bg-[#0F4C42] text-white shadow-md shadow-[#0F4C42]/20 scale-105"
                      : "bg-white border border-[#0F4C42]/15 text-[#14352F] hover:text-[#0F4C42] hover:bg-[#E3F4EB]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 3-Column Image Grid with Hover Zoom Effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => {
            const CatIcon = iconForCategory(item.category);

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md shadow-slate-200/40 hover:border-teal-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                onClick={() => setActiveLightboxItem(item)}
              >
                {/* Visual Image / Graphical Representation Container */}
                <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-900">
                  {/* Decorative Gradient Background Graphic */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.accentColor} opacity-90 group-hover:scale-105 transition-transform duration-500 flex flex-col justify-between p-6 text-white`}
                  >
                    {/* Top Watermark & Badge */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white border border-white/20">
                        <CatIcon className="w-3.5 h-3.5" />
                        {item.category}
                      </span>
                      <FaPaw className="w-6 h-6 text-white/30" />
                    </div>

                    {/* Center Icon Graphic with Zoom Hint */}
                    <div className="my-auto text-center transform group-hover:scale-110 transition-transform duration-300">
                      <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center mx-auto shadow-lg text-white">
                        <CatIcon className="w-8 h-8 stroke-[1.75]" />
                      </div>
                      <div className="mt-3 text-xs uppercase tracking-widest font-black text-teal-100">
                        {item.title}
                      </div>
                    </div>

                    {/* Bottom Metadata inside preview */}
                    <div className="flex items-center justify-between text-[11px] text-teal-100/90 font-medium pt-2 border-t border-white/10">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-teal-200" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-teal-200" />
                        {item.date}
                      </span>
                    </div>
                  </div>

                  {/* Hover Overlay with Lightbox Prompt */}
                  <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 text-slate-900 text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Maximize2 className="w-4 h-4 text-[#0D9488]" />
                      <span>View Full Lightbox</span>
                    </span>
                  </div>
                </div>

                {/* Clean Caption & Tags Section */}
                <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-slate-800 leading-snug group-hover:text-[#0D9488] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-teal-50 text-[#0D9488]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* Lightbox Modal Popup for Full-Size Details */}
      {/* ============================================================ */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightboxItem(null)}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Full Visual Header Banner */}
              <div
                className={`p-8 bg-gradient-to-br ${activeLightboxItem.accentColor} text-white relative overflow-hidden flex flex-col justify-between min-h-[220px]`}
              >
                <div className="absolute top-0 right-0 p-8 text-white/10 pointer-events-none">
                  <FaPaw className="w-36 h-36" />
                </div>

                <div className="flex items-center justify-between relative z-10">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white border border-white/25">
                    {activeLightboxItem.category}
                  </span>
                  <button
                    onClick={() => setActiveLightboxItem(null)}
                    className="p-2 rounded-xl bg-black/20 hover:bg-black/40 text-white transition-colors"
                    aria-label="Close Lightbox"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative z-10 pt-4">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                    {activeLightboxItem.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-teal-100 mt-2">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-teal-300" />
                      {activeLightboxItem.location}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-teal-300" />
                      {activeLightboxItem.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Lightbox Details Body */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Clinical / Field Procedural Observation
                  </h4>
                  <p className="text-base text-slate-700 leading-relaxed font-medium">
                    {activeLightboxItem.caption}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                    Competencies &amp; Technical Equipment
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Documented as part of Sojib&apos;s undergraduate field diary in Animal Science &amp; Veterinary Medicine. Utilizes standardized clinical veterinary record-keeping and sterile sampling protocols.
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Case &amp; Subject Index Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeLightboxItem.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-semibold px-3 py-1 rounded-lg bg-slate-100 text-slate-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lightbox Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  ASVM Photographic Diagnostic Archive
                </span>
                <button
                  onClick={() => setActiveLightboxItem(null)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Close Lightbox
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

