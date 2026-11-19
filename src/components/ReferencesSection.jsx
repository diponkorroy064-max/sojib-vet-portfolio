"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { UserCheck, Mail, Phone, Building2, Quote } from "lucide-react";

export default function ReferencesSection() {
  const { references } = portfolioData;

  return (
    <section id="references" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0D9488] text-xs font-semibold mb-3">
            <UserCheck className="w-4 h-4" />
            <span>Academic Endorsements</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Faculty Mentors &amp; References
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Professors and research mentors who supervise my clinical rotations, surgical apprenticeships, and epidemiological investigations.
          </p>
        </div>

        {/* References Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {references.map((ref, idx) => (
            <motion.div
              key={ref.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md shadow-slate-200/50 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0D9488] to-[#059669] text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-md shadow-teal-900/15">
                    {ref.name.charAt(4) || "Dr"}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1E293B]">
                      {ref.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#0D9488]">
                      {ref.designation}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {ref.institution}
                    </p>
                  </div>
                </div>

                {/* Relationship Tag */}
                <div className="inline-block px-3 py-1 rounded-md bg-teal-50 border border-teal-100 text-[#0D9488] text-xs font-semibold">
                  Role: {ref.relation}
                </div>

                {/* Recommendation Quote */}
                <div className="relative rounded-2xl bg-slate-50 p-4 border border-slate-100">
                  <Quote className="w-5 h-5 text-teal-300 absolute top-3 right-3 opacity-60" />
                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed pr-4">
                    &ldquo;{ref.recommendationSummary}&rdquo;
                  </p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-6 border-t border-slate-100 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <a
                  href={`mailto:${ref.email}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-[#0D9488] transition-colors p-2 rounded-lg bg-slate-50 hover:bg-teal-50"
                >
                  <Mail className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span className="truncate">{ref.email}</span>
                </a>
                <a
                  href={`tel:${ref.phone}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-[#059669] transition-colors p-2 rounded-lg bg-slate-50 hover:bg-emerald-50"
                >
                  <Phone className="w-4 h-4 text-[#059669] shrink-0" />
                  <span>{ref.phone}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

