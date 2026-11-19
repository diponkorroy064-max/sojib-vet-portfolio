"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  Stethoscope,
  HeartPulse,
  Mail,
  ArrowRight,
  MapPin,
  Activity,
  Award,
  Sparkles,
  Building2,
  Syringe,
  GraduationCap,
} from "lucide-react";
import { FaPaw, FaStar } from "react-icons/fa6";

export default function Hero() {
  const { personalInfo } = portfolioData;

  const statPills = [
    {
      value: "650+",
      label: "Clinical Rotations",
      icon: Stethoscope,
      bg: "bg-[#D8F3DC]",
      color: "text-[#0F4C42]",
      badge: "VTH Duty",
    },
    {
      value: "25+",
      label: "Farm Biosecurity",
      icon: Building2,
      bg: "bg-[#FEF3C7]",
      color: "text-[#B45309]",
      badge: "Dairy & Poultry",
    },
    {
      value: "1,400+",
      label: "Vaccines Given",
      icon: Syringe,
      bg: "bg-[#E0F2FE]",
      color: "text-[#0369A1]",
      badge: "Outreach Camps",
    },
    {
      value: "3.88",
      label: "Academic CGPA",
      icon: GraduationCap,
      bg: "bg-[#FCE7F3]",
      color: "text-[#BE185D]",
      badge: "Top 5% Cohort",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center py-6 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background Subtle Floating Paw Prints */}
      <div className="absolute top-12 left-10 text-[#2A9D8F]/10 pointer-events-none -rotate-12">
        <FaPaw className="w-16 h-16" />
      </div>
      <div className="absolute bottom-16 right-8 text-[#2A9D8F]/10 pointer-events-none rotate-45">
        <FaPaw className="w-20 h-20" />
      </div>
      <div className="absolute top-1/2 right-1/4 text-[#2A9D8F]/8 pointer-events-none rotate-12">
        <FaPaw className="w-12 h-12" />
      </div>

      {/* Main Hero Curved Canvas (Anicare Style with Mint Blob Top Curve) */}
      <div className="relative w-full bg-white rounded-[36px] sm:rounded-[48px] border border-[#0F4C42]/10 p-6 sm:p-10 lg:p-12 shadow-xl shadow-[#0F4C42]/5 overflow-hidden">
        {/* Soft Organic Mint Wave in Top-Left / Center (Anicare shape) */}
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#E3F4EB]/70 blur-2xl pointer-events-none -z-10" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full bg-[#EBF7F1]/80 blur-2xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ============================================================ */}
          {/* Left Column: Heading, Priority Badge, Bio & Pill Buttons */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Anicare Style Pill: "Your Vet, Our Priority" */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide shadow-2xs">
              <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
              <span>Animal Health &bull; Our Priority</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#14352F] tracking-tight leading-[1.12]">
              Compassionate Care for{" "}
              <span className="relative inline-block text-[#0F4C42]">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#0F4C42] via-[#2A9D8F] to-[#0F4C42]">
                  Beloved Animals
                </span>
                {/* Hand-drawn style soft underline swoop */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#2A9D8F]/50 -z-0"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C50 3 150 3 197 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg font-bold text-[#1F4E46] leading-snug">
              {personalInfo.title}
            </p>

            {/* Short Bio */}
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed max-w-xl">
              We provide trusted, evidence-based veterinary care for livestock herds and companion animals with clinical precision, pathological diagnostics, and dedicated One Health commitment.
            </p>

            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5 text-[#0F4C42]">
                <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                {personalInfo.location}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1 text-[#0F4C42]">
                <HeartPulse className="w-3.5 h-3.5 text-[#2A9D8F]" />
                One Health Advocate
              </span>
            </div>

            {/* CTA Buttons in Pill Shapes (Book Appointment / Explore Services Style) */}
            <div className="pt-2 flex flex-wrap gap-3.5 items-center">
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0F4C42] hover:bg-[#0A3831] text-white font-extrabold text-sm shadow-md shadow-[#0F4C42]/25 hover:shadow-lg transition-all active:scale-95"
              >
                <span>Explore Clinical Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#EBF7F1] hover:bg-[#D8EFE4] border border-[#0F4C42]/20 text-[#0F4C42] font-extrabold text-sm transition-all active:scale-95"
              >
                <Mail className="w-4 h-4 text-[#2A9D8F]" />
                <span>Contact Sojib</span>
              </a>
            </div>
          </div>

          {/* ============================================================ */}
          {/* Right Column: Circular Anicare Avatar with Puppy & Badge */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Circular Halo Ring (Mint/Sage from reference) */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px] rounded-full p-2.5 sm:p-3 bg-gradient-to-tr from-[#2A9D8F] via-[#52B788] to-[#D8F3DC] shadow-xl shadow-[#0F4C42]/10">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-white border-4 border-white shadow-inner">
                {/* Doctor with Puppy Image */}
                <Image
                  src={personalInfo.avatar || "/images/sojib-veterinary.jpg"}
                  alt={`${personalInfo.fullName} - Veterinarian with golden retriever puppy`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Doctor Profile Pill (Anicare Dr. Emily Carter Style) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-2 sm:px-5 sm:py-2.5 shadow-xl shadow-slate-900/10 border border-[#0F4C42]/15 flex items-center gap-3 whitespace-nowrap z-20"
              >
                <div className="w-8 h-8 rounded-full bg-[#D8EFE4] text-[#0F4C42] flex items-center justify-center font-bold text-xs shrink-0">
                  <FaPaw className="w-4 h-4 text-[#0F4C42]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-heading font-extrabold text-xs sm:text-sm text-[#0F4C42]">
                      {personalInfo.fullName}
                    </span>
                    <div className="flex text-amber-400 text-[10px]">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-[#2A9D8F]">
                    DVM Candidate &bull; Animal Surgeon Trainee
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Bottom Metrics Pill Strip (Exact 4 Cards from Anicare UI) */}
        {/* ============================================================ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-10 sm:pt-12 mt-6 border-t border-[#0F4C42]/10">
          {statPills.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 border border-[#0F4C42]/10 hover:border-[#2A9D8F] hover:shadow-md transition-all flex items-center gap-3 group"
              >
                <div
                  className={`w-11 h-11 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black font-heading text-[#0F4C42] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-700 mt-0.5 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-[10px] font-semibold text-[#2A9D8F]">
                    {stat.badge}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
