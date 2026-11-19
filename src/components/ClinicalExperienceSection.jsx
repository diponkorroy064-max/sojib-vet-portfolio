"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Stethoscope, Building2, MapPin, Calendar, CheckCircle2, ShieldCheck, HeartPulse } from "lucide-react";

export default function ClinicalExperienceSection() {
  const { clinicalExperience } = portfolioData;

  const iconMap = {
    "vth-intern": Stethoscope,
    "dairy-poultry-farms": Building2,
    "vaccination-campaigns": HeartPulse,
  };

  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] text-xs font-semibold mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Hands-on Practice</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Clinical &amp; Field Experience
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Direct patient care, emergency intervention, herd health monitoring, and rural vaccination campaigns.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {clinicalExperience.map((exp, idx) => {
            const Icon = iconMap[exp.id] || Stethoscope;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md shadow-slate-200/50 hover:border-teal-400/80 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
                  {/* Title & Metadata */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#059669] text-white flex items-center justify-center shrink-0 shadow-md shadow-teal-800/20">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488]">
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1E293B]">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#0D9488] mt-0.5">
                        {exp.role} &bull; <span className="text-slate-600 font-normal">{exp.organization}</span>
                      </p>
                    </div>
                  </div>

                  {/* Date & Location Badges */}
                  <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-medium text-slate-500">
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-200/60 rounded-full">
                      <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-200/60 rounded-full">
                      <MapPin className="w-3.5 h-3.5 text-[#059669]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="pt-6 space-y-4">
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Bullet Responsibilities */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Key Clinical Duties &amp; Field Responsibilities
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                      {exp.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skill Pills */}
                  <div className="pt-3 flex flex-wrap gap-2">
                    {exp.skillsApplied.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs font-medium px-3 py-1 rounded-lg bg-teal-50 text-[#0D9488] border border-teal-100"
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
    </section>
  );
}
