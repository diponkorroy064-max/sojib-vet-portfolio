"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  Stethoscope,
  Building2,
  HeartPulse,
  Calendar,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Syringe,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function Experience() {
  const { clinicalExperience } = portfolioData;

  const experienceIcons = {
    "vth-intern": Stethoscope,
    "dairy-poultry-farms": Building2,
    "vaccination-campaigns": Syringe,
  };

  const experienceBadges = {
    "vth-intern": "Clinical Rotations",
    "dairy-poultry-farms": "Dairy & Poultry Farm Visits",
    "vaccination-campaigns": "Community Vaccination Outreach",
  };

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center py-12 md:py-16 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
            <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
            <span>FIELDWORK &bull; HOSPITAL ROTATIONS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
            Clinical &amp; Field Experience
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Hands-on veterinary practice spanning teaching hospital emergency duty, commercial dairy &amp; poultry farm consultations, and rural mass immunization campaigns.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Vertical Connecting Line (desktop) */}
          <div className="hidden lg:block absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#0F4C42] via-[#2A9D8F] to-[#B7E4C7] opacity-40" />

          <div className="space-y-10">
            {clinicalExperience.map((exp, idx) => {
              const Icon = experienceIcons[exp.id] || Stethoscope;
              const badgeLabel = experienceBadges[exp.id] || exp.type;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative lg:pl-20"
                >
                  {/* Timeline Node Icon (desktop) */}
                  <div className="hidden lg:flex absolute left-3 top-6 -translate-x-1/2 w-12 h-12 rounded-2xl bg-[#0F4C42] text-white items-center justify-center shadow-md shadow-[#0F4C42]/20 z-10 border-4 border-[#EDF5F0]">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Main Structured Experience Card */}
                  <div className="bg-white rounded-[32px] sm:rounded-[36px] p-6 sm:p-8 border border-[#0F4C42]/10 shadow-lg shadow-[#0F4C42]/5 hover:border-[#2A9D8F] hover:shadow-xl transition-all">
                    {/* Top Row: Meta Badges, Role, Organization, Location */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#E3F4EB] text-[#0F4C42] border border-[#2A9D8F]/30">
                            <Icon className="w-3.5 h-3.5 lg:hidden" />
                            {badgeLabel}
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                            {exp.type}
                          </span>
                        </div>

                        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#14352F]">
                          {exp.title}
                        </h3>

                        <p className="text-sm sm:text-base font-semibold text-[#0F4C42] mt-1">
                          {exp.role}{" "}
                          <span className="text-slate-400 font-normal">|</span>{" "}
                          <span className="text-slate-700 font-medium">{exp.organization}</span>
                        </p>
                      </div>

                      {/* Period & Location Pills */}
                      <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-semibold text-slate-500">
                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EDF5F0] border border-[#0F4C42]/10 rounded-full text-[#0F4C42]">
                          <Calendar className="w-3.5 h-3.5 text-[#2A9D8F]" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EDF5F0] border border-[#0F4C42]/10 rounded-full text-[#0F4C42]">
                          <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Description Paragraph */}
                    <p className="pt-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Hands-On Procedures Performed */}
                    <div className="pt-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[#0F4C42]" />
                        <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14352F]">
                          Hands-on Clinical Procedures Performed
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {exp.responsibilities.map((proc, pIdx) => (
                          <div
                            key={pIdx}
                            className="flex items-start gap-3 p-3 rounded-2xl bg-[#EDF5F0]/60 border border-[#0F4C42]/10 hover:bg-[#E3F4EB] transition-all text-xs text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                            <span className="leading-snug font-medium">{proc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Applied Clinical & Field Skills */}
                    <div className="pt-5 mt-5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-2">
                        Competencies:
                      </span>
                      {exp.skillsApplied.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#E3F4EB] text-[#0F4C42] border border-[#2A9D8F]/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

