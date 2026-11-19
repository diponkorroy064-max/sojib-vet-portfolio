"use client";

import { portfolioData } from "@/data/portfolioData";
import { Stethoscope, Heart, Mail, Phone, MapPin } from "lucide-react";
import {
  FaLinkedin,
  FaGithub,
  FaResearchgate,
  FaOrcid,
  FaPaw,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";

export default function Footer() {
  const { personalInfo } = portfolioData;

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Research", href: "#research" },
    { name: "Gallery", href: "#gallery" },
    { name: "Certifications", href: "#certifications" },
    { name: "References", href: "#references" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#0A2E28] text-teal-100 pt-14 pb-10 border-t border-[#0F4C42]/50 relative overflow-hidden">
      {/* Background Watermark Paw */}
      <div className="absolute -bottom-8 -right-8 text-white/5 pointer-events-none">
        <FaPaw className="w-48 h-48" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand & Bio */}
          <div className="md:col-span-6 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D8EFE4] text-[#0F4C42] flex items-center justify-center font-bold shadow-md">
                <FaPaw className="w-5 h-5 text-[#0F4C42]" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl text-white tracking-tight block leading-none">
                  {personalInfo.name}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#52B788]">
                  Animal Science &bull; Veterinary Medicine
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-teal-100/75 max-w-md leading-relaxed">
              Providing trusted, evidence-based veterinary medical precision, herd health management, and dedicated One Health animal welfare.
            </p>

            <div className="flex items-center gap-2 text-xs text-teal-200">
              <MapPin className="w-4 h-4 text-[#52B788] shrink-0" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading font-extrabold text-white text-xs tracking-widest uppercase">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-teal-200/80 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Profiles */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-heading font-extrabold text-white text-xs tracking-widest uppercase">
              Connect With Sojib
            </h4>
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#2A9D8F] text-white flex items-center justify-center transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socialLinks.researchgate}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#2A9D8F] text-white flex items-center justify-center transition-all"
                aria-label="ResearchGate"
              >
                <FaResearchgate className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-slate-700 text-white flex items-center justify-center transition-all"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socialLinks.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-lime-600 text-white flex items-center justify-center transition-all"
                aria-label="ORCID"
              >
                <FaOrcid className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#2A9D8F] text-white flex items-center justify-center transition-all"
                aria-label="Email"
              >
                <FaEnvelope className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-1 text-xs">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-teal-200 hover:text-white transition-colors"
              >
                <FaEnvelope className="w-3 h-3 text-[#52B788]" />
                <span className="truncate">{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2 text-teal-200 hover:text-white transition-colors"
              >
                <FaPhone className="w-3 h-3 text-[#52B788]" />
                <span>{personalInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-teal-200/60">
          <p>&copy; 2026 {personalInfo.fullName}. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-teal-200/80">
            <FaPaw className="w-3.5 h-3.5 text-[#52B788]" />
            <span>Animal Science &amp; Veterinary Medicine &bull; One Health Mission</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
