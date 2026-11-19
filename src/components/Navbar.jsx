"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolioData";
import { Menu, X, Download, Stethoscope, Search } from "lucide-react";
import { FaPaw } from "react-icons/fa6";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { personalInfo } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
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
    <header className="sticky top-3 z-50 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-300">
      <div
        className={`w-full rounded-full transition-all duration-300 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-[#0F4C42]/10 border border-[#0F4C42]/10"
            : "bg-white/80 backdrop-blur-md shadow-xs border border-[#0F4C42]/10"
        }`}
      >
        {/* Brand / Logo (Anicare Style with Paw) */}
        <Link href="#about" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-[#D8EFE4] text-[#0F4C42] flex items-center justify-center group-hover:scale-105 transition-transform">
            <FaPaw className="w-5 h-5 text-[#0F4C42]" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-xl tracking-tight text-[#0F4C42] block leading-none">
              {personalInfo.name}
            </span>
            <span className="text-[10px] font-bold tracking-wider text-[#2A9D8F] uppercase">
              ASVM &bull; Veterinary
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-1.5 text-xs xl:text-sm font-semibold text-[#14352F]/80 hover:text-[#0F4C42] hover:bg-[#D8EFE4]/60 rounded-full transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button: Pill Deep Forest Teal (Book Appointment / Download CV Style) */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F4C42] hover:bg-[#093830] text-white text-xs sm:text-sm font-bold shadow-sm shadow-[#0F4C42]/20 hover:shadow-md transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-[#0F4C42] bg-[#D8EFE4]/80 hover:bg-[#D8EFE4] transition-all"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 rounded-3xl border border-[#0F4C42]/10 bg-white/95 backdrop-blur-xl p-4 shadow-xl space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 text-sm font-semibold text-[#14352F] hover:text-[#0F4C42] hover:bg-[#D8EFE4] rounded-2xl transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0F4C42] text-white text-sm font-bold shadow-md"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
