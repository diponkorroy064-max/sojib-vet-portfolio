"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  UserCheck,
  Mail,
  Phone,
  Building2,
  Quote,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { FaPaw, FaStar } from "react-icons/fa6";

export default function References() {
  const { references } = portfolioData;

  return (
    <section
      id="references"
      className="min-h-screen flex flex-col justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background Floating Paw Prints */}
      <div className="absolute top-10 right-10 text-[#2A9D8F]/10 pointer-events-none -rotate-12">
        <FaPaw className="w-16 h-16" />
      </div>

      {/* Header (Anicare "Meet Our Expert Doctors" Style) */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
          <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
          <span>FACULTY ADVISORS &bull; MENTORS</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
          Meet Our Expert Mentors &amp; Referees
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          Distinguished professors and veterinary scientists supervising my clinical rotations, surgical apprenticeships, and epidemiological research.
        </p>
      </div>

      {/* 2-Column Anicare Style Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {references.map((ref, idx) => (
          <motion.div
            key={ref.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-[32px] sm:rounded-[36px] p-6 sm:p-8 border border-[#0F4C42]/10 shadow-lg shadow-[#0F4C42]/5 hover:border-[#2A9D8F] hover:shadow-xl transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Doctor Avatar / Monogram Header with Anicare Star Ratings */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#2A9D8F] to-[#D8F3DC] p-1 shadow-md">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-heading font-black text-xl text-[#0F4C42]">
                      {ref.name.includes("Rafiqul") ? "RI" : "NS"}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#0F4C42] text-white flex items-center justify-center text-[10px]">
                    <FaPaw className="w-3 h-3" />
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#0F4C42] leading-tight">
                    {ref.name}
                  </h3>
                  <p className="text-xs font-bold text-[#2A9D8F] mt-0.5">
                    {ref.designation}
                  </p>
                  {/* Star Rating Badge */}
                  <div className="flex items-center gap-1 text-amber-400 text-xs mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                    <span className="text-[11px] font-bold text-slate-500 ml-1">
                      (Chief Mentor)
                    </span>
                  </div>
                </div>
              </div>

              {/* Institution */}
              <p className="text-xs text-slate-500 font-medium">
                {ref.institution}
              </p>

              {/* Quote Block */}
              <div className="p-4 rounded-2xl bg-[#E3F4EB]/70 border border-[#2A9D8F]/20 text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                &ldquo;{ref.recommendationSummary}&rdquo;
              </div>
            </div>

            {/* Direct Contact Pill Buttons */}
            <div className="pt-6 mt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
              <a
                href={`mailto:${ref.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF7F1] hover:bg-[#D8EFE4] text-[#0F4C42] font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#2A9D8F]" />
                <span>{ref.email}</span>
              </a>

              <a
                href={`tel:${ref.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF7F1] hover:bg-[#D8EFE4] text-[#0F4C42] font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#2A9D8F]" />
                <span>{ref.phone}</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
