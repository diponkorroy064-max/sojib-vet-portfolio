"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Award, CheckCircle2, ShieldCheck } from "lucide-react";

export default function CertificationsSection() {
  const { certificationsAndWorkshops } = portfolioData;

  return (
    <section id="certifications" className="py-16 md:py-24 bg-white/70 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] text-xs font-semibold mb-3">
            <Award className="w-4 h-4" />
            <span>Continuous Professional Development</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Certifications &amp; Specialized Workshops
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Accreditations in clinical ultrasonography, One Health leadership, and emergency life support.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsAndWorkshops.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:border-emerald-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                    {cert.year}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base sm:text-lg text-slate-800 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs font-semibold text-[#059669] mt-1">
                  {cert.issuer}
                </p>

                <p className="text-[11px] font-mono text-slate-400 mt-2">
                  Credential ID: {cert.credentialId}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-teal-50 text-[#0D9488]"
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

