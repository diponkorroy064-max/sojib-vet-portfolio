"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  FlaskConical,
  BookOpen,
  X,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Tag,
  Stethoscope,
  Microscope,
  FileText,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function Research() {
  const { researchAndCaseStudies } = portfolioData;
  const [selectedCase, setSelectedCase] = useState(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCase(null);
      }
    };
    if (selectedCase) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCase]);

  // Distinct category badge labels
  const categoryTypeMap = {
    "anthelmintic-resistance-study": "Undergraduate Research",
    "poultry-biosecurity-amr": "One Health Epidemiological Study",
    "canine-tvt-chemotherapy": "Clinical Oncology Case Study",
    "fmd-field-surveillance": "Outbreak Field Investigation",
  };

  return (
    <section id="research" className="min-h-screen flex items-center justify-center py-12 md:py-16 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
            <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
            <span>SCIENTIFIC RESEARCH &bull; CLINICAL CASE STUDIES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
            Research &amp; Case Studies
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Investigating anthelmintic resistance in dairy herds, poultry antimicrobial stewardship, canine oncology, and livestock epizootiology.
          </p>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {researchAndCaseStudies.map((item, idx) => {
            const badgeType = categoryTypeMap[item.id] || "Case Study";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-[32px] sm:rounded-[36px] p-6 sm:p-8 border border-[#0F4C42]/10 shadow-lg shadow-[#0F4C42]/5 hover:border-[#2A9D8F] hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Category Badge & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#E3F4EB] text-[#0F4C42] border border-[#2A9D8F]/30">
                      <FlaskConical className="w-3.5 h-3.5 text-[#2A9D8F]" />
                      {badgeType}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {item.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#14352F] leading-snug group-hover:text-[#0F4C42] transition-colors">
                    {item.title}
                  </h3>

                  {/* Discipline & Date */}
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                    <span className="font-bold text-[#0F4C42]">{item.category}</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {item.date}
                    </span>
                  </div>

                  {/* Short Abstract / Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>

                  {/* Highlight Pill from Findings */}
                  <div className="p-3.5 rounded-2xl bg-[#EDF5F0]/80 border border-[#0F4C42]/10 flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                    <span className="leading-relaxed line-clamp-2">
                      <strong className="text-[#0F4C42] font-bold">Key Finding:</strong>{" "}
                      {item.keyFindings[0]}
                    </span>
                  </div>
                </div>

                {/* Bottom Row: Tags and "Read Details" Trigger Button */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EDF5F0] text-[#0F4C42]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Read Details Button (Anicare rounded-full style) */}
                  <button
                    onClick={() => setSelectedCase(item)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0F4C42] hover:bg-[#0A3831] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                  >
                    <span>Read Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* Interactive Modal Popup for Full Diagnosis / Protocol */}
      {/* ============================================================ */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Modal Top Bar */}
              <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-800 to-[#115E59] text-white flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-200 border border-teal-300/30">
                      {categoryTypeMap[selectedCase.id] || "Case Study"}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-300">
                      {selectedCase.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-white leading-snug">
                    {selectedCase.title}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedCase(null)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors shrink-0"
                  aria-label="Close details modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                {/* Abstract / Summary */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Abstract &amp; Objective
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {selectedCase.summary}
                  </p>
                </div>

                {/* Problem Statement */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span>Clinical Background / Challenge</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                    {selectedCase.problem}
                  </p>
                </div>

                {/* Clinical Diagnosis / Investigation Protocol */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <Stethoscope className="w-4 h-4 text-[#0D9488]" />
                    <span>Clinical Diagnosis &amp; Treatment Protocol / Methodology</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {selectedCase.methodology}
                  </p>
                </div>

                {/* Key Findings Bullet Points */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>Key Findings &amp; Clinical Outcomes</span>
                  </h4>

                  <ul className="space-y-2.5">
                    {selectedCase.keyFindings.map((finding, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-xl bg-teal-50/50 border border-teal-100 text-xs sm:text-sm text-slate-800"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#059669] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {selectedCase.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Documented under ASVM Research &amp; Clinical Records
                </span>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

