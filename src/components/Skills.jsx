"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  Stethoscope,
  Microscope,
  Binary,
  Syringe,
  Activity,
  Scissors,
  Droplet,
  Baby,
  Thermometer,
  ShieldCheck,
  Dna,
  Pipette,
  TestTube,
  Layers,
  FileSpreadsheet,
  MapPin,
  FileText,
  MessageSquare,
  Users,
  LineChart,
  Database,
  ArrowRight,
  Heart,
} from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function Skills() {
  const { skills } = portfolioData;

  // Anicare Style 8 Core Service / Competency Cards with Vibrant Pastel Tints
  const serviceCards = [
    {
      title: "General Checkup & Triage",
      desc: "Comprehensive physical exams, vital signs, mucous membrane evaluation, and clinical triage.",
      icon: Stethoscope,
      bg: "bg-[#E2F5E9]", // Pastel Mint
      iconBg: "bg-[#B7E4C7]",
      accent: "text-[#0F4C42]",
      tag: "Outpatient",
    },
    {
      title: "Livestock & Pet Vaccinations",
      desc: "Cold-chain vaccine protocols for FMD, Anthrax, PPR, BQ, and canine rabies eradication.",
      icon: Syringe,
      bg: "bg-[#FEF9C3]", // Pastel Yellow
      iconBg: "bg-[#FDE047]",
      accent: "text-[#854D0E]",
      tag: "Prophylaxis",
    },
    {
      title: "Surgical Assisting & Debridement",
      desc: "Aseptic prep, soft tissue suture patterns, exploratory laparotomy, and post-op wound care.",
      icon: Scissors,
      bg: "bg-[#FFEDD5]", // Pastel Peach
      iconBg: "bg-[#FDBA74]",
      accent: "text-[#9A3412]",
      tag: "Surgery",
    },
    {
      title: "Ruminant Bloat & Trocarization",
      desc: "Emergency stomach tubing, rumenocentesis, and California Mastitis Test (CMT) screening.",
      icon: Activity,
      bg: "bg-[#FFE4E6]", // Pastel Rose
      iconBg: "bg-[#FDA4AF]",
      accent: "text-[#9F1239]",
      tag: "Emergency",
    },
    {
      title: "Diagnostic & Lab Pathology",
      desc: "Fecal flotation (McMaster), blood smear hemoparasite screening, and Gram staining.",
      icon: Microscope,
      bg: "bg-[#E0F2FE]", // Pastel Sky Blue
      iconBg: "bg-[#7DD3FC]",
      accent: "text-[#0369A1]",
      tag: "Laboratory",
    },
    {
      title: "Emergency Vet Life Support",
      desc: "Fluid therapy dose calculations, cephalic catheterization, and CPCR resuscitation triage.",
      icon: Thermometer,
      bg: "bg-[#F3E8FF]", // Pastel Lilac
      iconBg: "bg-[#D8B4FE]",
      accent: "text-[#6B21A8]",
      tag: "Critical Care",
    },
    {
      title: "Poultry Flock Biosecurity",
      desc: "Post-mortem flock necropsies for Gumboro, Newcastle Disease, and GAHP farm audits.",
      icon: Layers,
      bg: "bg-[#E2F5E9]", // Pastel Mint 2
      iconBg: "bg-[#86EFAC]",
      accent: "text-[#166534]",
      tag: "Avian Health",
    },
    {
      title: "Theriogenology & Obstetric Aid",
      desc: "Small ruminant dystocia resolution, estrus tracking, and reproductive ultrasonography.",
      icon: Baby,
      bg: "bg-[#FEE2E2]", // Pastel Soft Coral
      iconBg: "bg-[#FCA5A5]",
      accent: "text-[#991B1B]",
      tag: "Reproduction",
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background Floating Paw Prints */}
      <div className="absolute top-8 right-12 text-[#2A9D8F]/10 pointer-events-none -rotate-12">
        <FaPaw className="w-16 h-16" />
      </div>

      {/* Section Header: Anicare Style */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
          <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
          <span>OUR CLINICAL CAPABILITIES</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
          Modern Healthcare for Livestock &amp; Animals
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          From routine clinical triage to specialized diagnostic pathology, explore hands-on medical services and technical proficiencies.
        </p>
      </div>

      {/* Anicare Style 8 Pastel Service Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {serviceCards.map((service, idx) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`${service.bg} rounded-3xl p-6 border border-black/5 hover:shadow-xl hover:scale-[1.02] transition-all flex flex-col justify-between group relative overflow-hidden`}
            >
              {/* Top-Right Secondary Mini Watermark Icon */}
              <div className="absolute top-4 right-4 text-black/10 group-hover:text-black/15 transition-colors">
                <FaPaw className="w-5 h-5" />
              </div>

              <div>
                {/* Top-Left Circular Pastel Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl ${service.iconBg} ${service.accent} flex items-center justify-center mb-4 shadow-2xs group-hover:rotate-6 transition-transform`}
                >
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>

                {/* Service Tag */}
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0F4C42]/60">
                  {service.tag}
                </span>

                {/* Title */}
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#14352F] mt-1 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-700/80 mt-2 leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Bottom "Learn More →" Link with Arrow */}
              <div className="pt-5 mt-4 border-t border-black/5 flex items-center justify-between">
                <span className={`text-xs font-extrabold ${service.accent} flex items-center gap-1 group-hover:gap-2 transition-all`}>
                  <span>Explore Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[10px] font-bold text-slate-500 bg-white/70 px-2.5 py-0.5 rounded-full">
                  Verified Duty
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
