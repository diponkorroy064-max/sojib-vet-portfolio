"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Building2,
  Layers,
  HeartPulse,
  Microscope,
  Stethoscope,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function About() {
  const { personalInfo, academicBackground } = portfolioData;

  const partnerPillars = [
    "Evidence-Based Precision & Surgical Traceability",
    "Rapid Field Triage & Emergency Response",
    "Sustainable Livestock Farming & GAHP Standards",
    "One Health Zoonoses Prevention Commitment",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background Floating Paw Prints */}
      <div className="absolute top-12 left-8 text-[#2A9D8F]/10 pointer-events-none -rotate-12">
        <FaPaw className="w-16 h-16" />
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
          <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
          <span>ABOUT SOJIB &bull; ASVM SCHOLAR</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
          Your Trusted Partner in Animal Healthcare
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          Grounding advanced veterinary medical theory into hands-on farm consulting, surgical apprenticeships, and empathetic animal treatment.
        </p>
      </div>

      {/* Anicare Style Wave Banner Box (Exact 3rd Block from Reference Image) */}
      <div className="relative w-full rounded-[36px] sm:rounded-[48px] bg-gradient-to-r from-[#0F4C42] via-[#145348] to-[#1C6659] text-white p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden mb-10">
        {/* Organic wavy shapes */}
        <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-white/5 blur-xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-[#2A9D8F]/20 blur-xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Text & Checkmarks */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-teal-200 text-xs font-bold uppercase tracking-wider">
              {academicBackground.degree}
            </span>

            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              {academicBackground.university}
            </h3>

            <p className="text-teal-100 text-xs sm:text-sm lg:text-base leading-relaxed font-normal">
              {personalInfo.shortBio}
            </p>

            {/* Checkmark List (from reference) */}
            <div className="space-y-2.5 pt-1">
              {partnerPillars.map((pillar, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-teal-100 font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#2A9D8F] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0F4C42] font-extrabold text-xs sm:text-sm shadow-md hover:bg-teal-50 transition-all"
              >
                <span>View Clinical Cases</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Visual Clinical Media Frame (from reference) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl bg-slate-900 group">
              <Image
                src="/images/sojib-veterinary.jpg"
                alt="Clinical veterinary care"
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-xs font-bold text-teal-200">
                  Teaching Hospital Rotations
                </p>
                <p className="text-sm font-extrabold text-white">
                  Compassionate Patient Care
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Academic Progress Timeline Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-[#0F4C42]/10 shadow-xs hover:border-[#2A9D8F] transition-all">
          <span className="text-[11px] font-extrabold text-[#0F4C42] bg-[#E3F4EB] px-3 py-1 rounded-full">
            2021 &ndash; 2022
          </span>
          <h4 className="font-heading font-extrabold text-lg text-[#14352F] mt-3">
            Pre-Clinical Sciences
          </h4>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Gross veterinary anatomy, animal physiology, biochemistry, and genetics foundation.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#0F4C42]/10 shadow-xs hover:border-[#2A9D8F] transition-all">
          <span className="text-[11px] font-extrabold text-[#0F4C42] bg-[#E3F4EB] px-3 py-1 rounded-full">
            2023 &ndash; 2024
          </span>
          <h4 className="font-heading font-extrabold text-lg text-[#14352F] mt-3">
            Para-Clinical &amp; Pathology
          </h4>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Microbiology, parasitology McMaster floatation, pharmacology, and flock necropsies.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#0F4C42]/10 shadow-xs hover:border-[#2A9D8F] transition-all">
          <span className="text-[11px] font-extrabold text-[#0F4C42] bg-[#E3F4EB] px-3 py-1 rounded-full">
            2024 &ndash; 2026
          </span>
          <h4 className="font-heading font-extrabold text-lg text-[#14352F] mt-3">
            Clinical Internship &amp; DVM
          </h4>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Hospital outpatient duty, emergency triage, soft tissue surgery, and graduation candidacy.
          </p>
        </div>
      </div>
    </section>
  );
}
