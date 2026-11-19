"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  Award,
  ShieldCheck,
  Calendar,
  Building,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  FileCheck,
} from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function Certifications() {
  const { certificationsAndWorkshops } = portfolioData;

  return (
    <section id="certifications" className="min-h-screen flex items-center justify-center py-12 md:py-16 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
            <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
            <span>PROFESSIONAL ACCREDITATIONS &bull; WORKSHOPS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
            Certifications &amp; Workshops
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Professional accreditations and practical masterclasses from the Department of Livestock Services (DLS), FAO, BVA, ILRI, and University Clinical Wings.
          </p>
        </div>

        {/* Sleek Grid of Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {certificationsAndWorkshops.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-[32px] sm:rounded-[36px] p-6 sm:p-7 border border-[#0F4C42]/10 shadow-lg shadow-[#0F4C42]/5 hover:border-[#2A9D8F] hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header Icon & Year Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F4C42] text-white flex items-center justify-center shadow-md shadow-[#0F4C42]/20 group-hover:scale-105 transition-transform">
                    <ShieldCheck className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#E3F4EB] text-[#0F4C42] border border-[#2A9D8F]/30">
                      {cert.year}
                    </span>
                    <span className="text-[10px] font-bold text-[#2A9D8F] mt-1 uppercase tracking-wider">
                      {cert.type || "Accreditation"}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#14352F] leading-snug group-hover:text-[#0F4C42] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#0F4C42] mt-1.5 flex items-start gap-1.5">
                    <Building className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#2A9D8F]" />
                    <span>{cert.issuer}</span>
                  </p>
                </div>

                {/* Credential ID */}
                <div className="p-2.5 rounded-2xl bg-[#EDF5F0]/80 border border-[#0F4C42]/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="text-slate-400">ID:</span>
                  <span className="font-bold text-[#0F4C42]">{cert.credentialId}</span>
                </div>
              </div>

              {/* Acquired Skills Pills */}
              <div className="pt-5 mt-5 border-t border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Competencies:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E3F4EB] text-[#0F4C42] border border-[#2A9D8F]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

