"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { FileText, ArrowUpRight, CheckCircle2, FlaskConical, AlertCircle } from "lucide-react";

export default function ResearchSection() {
  const { researchAndCaseStudies } = portfolioData;

  return (
    <section id="research" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0D9488] text-xs font-semibold mb-3">
            <FlaskConical className="w-4 h-4" />
            <span>Scientific Inquiry</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Research &amp; Case Studies
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Investigating anthelmintic resistance, livestock biosecurity compliance, oncology chemotherapy, and outbreak containment.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {researchAndCaseStudies.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md shadow-slate-200/40 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Meta Top: Category & Status */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-teal-50 text-[#0D9488] border border-teal-100">
                    {study.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/70">
                    {study.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1E293B] leading-snug">
                  {study.title}
                </h3>

                {/* Summary */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {study.summary}
                </p>

                {/* Clinical / Research Protocol Box */}
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/70 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <FlaskConical className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>Investigation Protocol</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {study.methodology}
                  </p>
                </div>

                {/* Key Findings List */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Findings &amp; Outcomes
                  </h4>
                  <ul className="space-y-1.5">
                    {study.keyFindings.map((finding, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tags at bottom */}
              <div className="pt-6 border-t border-slate-100 mt-6 flex flex-wrap gap-1.5">
                {study.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

