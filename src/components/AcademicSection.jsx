"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { GraduationCap, Award, BookOpen, Calendar, CheckCircle2 } from "lucide-react";

export default function AcademicSection() {
  const { academicBackground } = portfolioData;

  return (
    <section id="academics" className="py-16 md:py-24 bg-white/70 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0D9488] text-xs font-semibold mb-3">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Rigor</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Academic Background &amp; Honors
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Grounded in comprehensive veterinary medical sciences, animal nutrition, pathology, and surgery.
          </p>
        </div>

        {/* Institution & Overview Banner */}
        <div className="bg-gradient-to-br from-slate-900 to-[#115E59] text-white rounded-3xl p-6 sm:p-10 shadow-lg shadow-teal-950/10 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="inline-block px-3 py-1 rounded-md bg-teal-500/20 text-teal-200 text-xs font-semibold uppercase tracking-wider">
                {academicBackground.degree}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                {academicBackground.university}
              </h3>
              <p className="text-teal-100 text-sm sm:text-base">
                {academicBackground.institutionName}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-teal-200 font-medium">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-teal-400" />
                  {academicBackground.currentStatus}
                </span>
                <span>•</span>
                <span>Expected: {academicBackground.expectedGraduation}</span>
              </div>
            </div>

            {/* GPA / Rank Stat Box */}
            <div className="md:col-span-4 flex md:justify-end">
              <div className="w-full md:w-auto bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center md:text-left">
                <div className="text-xs uppercase tracking-wider text-teal-200 font-semibold">
                  Cumulative GPA
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-heading text-white mt-1">
                  {academicBackground.cgpa}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-medium mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{academicBackground.ranking}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Coursework Grid */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-xl font-bold text-[#1E293B] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#0D9488]" />
              <span>Core Veterinary &amp; Animal Science Coursework</span>
            </h3>
            <span className="text-xs font-medium text-slate-500 hidden sm:inline">
              Selected Disciplines
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {academicBackground.keyCoursework.map((course, idx) => (
              <motion.div
                key={course.code}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-[#0D9488] bg-teal-50 px-2 py-0.5 rounded">
                    {course.code}
                  </span>
                  <h4 className="font-heading font-semibold text-sm sm:text-base text-slate-800 mt-2 mb-1.5">
                    {course.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Honors & Achievements */}
        <div>
          <h3 className="font-heading text-xl font-bold text-[#1E293B] flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-[#059669]" />
            <span>Academic Honors &amp; Leadership Achievements</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {academicBackground.achievements.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200/70 hover:border-emerald-300 flex items-start gap-4 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h4 className="font-heading font-bold text-slate-800 text-sm sm:text-base">
                      {item.title}
                    </h4>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#059669] mt-0.5">
                    {item.organization}
                  </p>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

