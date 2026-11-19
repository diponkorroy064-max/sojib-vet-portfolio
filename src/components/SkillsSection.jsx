"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Stethoscope, Microscope, Binary, CheckCircle } from "lucide-react";

export default function SkillsSection() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState("all");

  const categories = [
    { id: "all", label: "All Proficiencies" },
    { id: "clinical", label: "Clinical Skills", icon: Stethoscope },
    { id: "laboratory", label: "Laboratory Skills", icon: Microscope },
    { id: "dataSoftware", label: "Data & Software Skills", icon: Binary },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 bg-white/60 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0D9488] text-xs font-semibold mb-3">
            <Microscope className="w-4 h-4" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Categorized Core Competencies
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Structured into patient clinical care, bench laboratory diagnostics, and quantitative veterinary research tools.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === cat.id
                    ? "bg-[#0D9488] text-white shadow-md shadow-teal-900/15"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-teal-300 hover:text-[#0D9488]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Clinical Skills Column */}
          {(activeTab === "all" || activeTab === "clinical") && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between ${
                activeTab === "clinical" ? "md:col-span-3" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-800">
                      Clinical Skills
                    </h3>
                    <p className="text-xs text-slate-500">Patient Examination &amp; Surgery</p>
                  </div>
                </div>

                <div className={`pt-5 space-y-4 ${activeTab === "clinical" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 space-y-0" : ""}`}>
                  {skills.clinical.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50/70 border border-slate-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs sm:text-sm font-semibold text-slate-800">
                          {item.name}
                        </span>
                        <span className="text-xs font-bold text-[#0D9488]">{item.level}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#0D9488] to-[#059669] h-full rounded-full transition-all duration-500"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1.5">{item.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Laboratory Skills Column */}
          {(activeTab === "all" || activeTab === "laboratory") && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className={`bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between ${
                activeTab === "laboratory" ? "md:col-span-3" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                    <Microscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-800">
                      Laboratory Skills
                    </h3>
                    <p className="text-xs text-slate-500">Hematology, Micro &amp; Parasitology</p>
                  </div>
                </div>

                <div className={`pt-5 space-y-4 ${activeTab === "laboratory" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 space-y-0" : ""}`}>
                  {skills.laboratory.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50/70 border border-slate-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs sm:text-sm font-semibold text-slate-800">
                          {item.name}
                        </span>
                        <span className="text-xs font-bold text-[#059669]">{item.level}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#059669] to-teal-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1.5">{item.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Data & Software Skills Column */}
          {(activeTab === "all" || activeTab === "dataSoftware") && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className={`bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between ${
                activeTab === "dataSoftware" ? "md:col-span-3" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <Binary className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-800">
                      Data &amp; Software
                    </h3>
                    <p className="text-xs text-slate-500">Biostats, QGIS &amp; Analysis</p>
                  </div>
                </div>

                <div className={`pt-5 space-y-4 ${activeTab === "dataSoftware" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 space-y-0" : ""}`}>
                  {skills.dataSoftware.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50/70 border border-slate-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs sm:text-sm font-semibold text-slate-800">
                          {item.name}
                        </span>
                        <span className="text-xs font-bold text-slate-700">{item.level}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-slate-700 to-teal-700 h-full rounded-full transition-all duration-500"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1.5">{item.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

