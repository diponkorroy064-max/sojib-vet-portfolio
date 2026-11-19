"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { FaLinkedin, FaWhatsapp, FaPaw } from "react-icons/fa6";

export default function Contact() {
  const { personalInfo } = portfolioData;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Clinical Inquiry / Consultation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoSubject = encodeURIComponent(
      `[Portfolio Contact - ${formData.subject}] from ${formData.name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}\n`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const contactCards = [
    {
      title: "Direct Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      bg: "bg-[#D8F3DC]",
      color: "text-[#0F4C42]",
      desc: "Clinical duty, research & case studies",
    },
    {
      title: "WhatsApp & Mobile",
      value: personalInfo.phone,
      href: `https://wa.me/8801700123456`,
      icon: FaWhatsapp,
      bg: "bg-[#FEF3C7]",
      color: "text-[#B45309]",
      desc: "Immediate messaging for farm consultation",
    },
    {
      title: "LinkedIn Profile",
      value: "linkedin.com/in/sojib-asvm",
      href: personalInfo.socialLinks.linkedin,
      icon: FaLinkedin,
      bg: "bg-[#E0F2FE]",
      color: "text-[#0369A1]",
      desc: "Academic networking & clinical connections",
    },
    {
      title: "Campus Location",
      value: personalInfo.location,
      href: "#",
      icon: MapPin,
      bg: "bg-[#FCE7F3]",
      color: "text-[#BE185D]",
      desc: "Faculty of ASVM, Central Teaching Hospital",
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Background Floating Paw Prints */}
      <div className="absolute top-12 left-10 text-[#2A9D8F]/10 pointer-events-none -rotate-12">
        <FaPaw className="w-16 h-16" />
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F4EB] border border-[#2A9D8F]/30 text-[#0F4C42] text-xs font-extrabold tracking-wide mb-3">
          <FaPaw className="w-3.5 h-3.5 text-[#2A9D8F]" />
          <span>CONTACT &bull; APPOINTMENTS</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14352F] tracking-tight">
          Connect with Sojib &bull; Book Consultation
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          Open to veterinary clinical apprenticeships, livestock herd consultations, and One Health collaborative research.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Cards */}
        <div className="lg:col-span-5 space-y-4">
          {/* Availability Card */}
          <div className="p-6 rounded-[32px] bg-gradient-to-br from-[#0F4C42] to-[#16584C] text-white shadow-xl shadow-[#0F4C42]/10 space-y-3 relative overflow-hidden">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-200">
                Available for Duty
              </span>
            </div>

            <h3 className="font-heading font-extrabold text-xl text-white">
              Clinical Internship &amp; Farm Advisory
            </h3>

            <p className="text-xs sm:text-sm text-teal-100 leading-relaxed font-normal">
              Accepting inquiries for veterinary clinical rotations, livestock biosecurity audits, and collaborative research papers.
            </p>

            <div className="flex items-center gap-2 text-xs text-teal-300 pt-1 font-medium">
              <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Response within 24 hours</span>
            </div>
          </div>

          {/* 4 Pastel Direct Contact Cards */}
          <div className="space-y-3">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <a
                  key={idx}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-4 rounded-3xl bg-white border border-[#0F4C42]/10 hover:border-[#2A9D8F] hover:shadow-md transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {card.title}
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold text-[#0F4C42]">
                        {card.value}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {card.desc}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F4C42] group-hover:translate-x-1 transition-all" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Column: Anicare Clean Form */}
        <div className="lg:col-span-7 bg-white rounded-[36px] p-6 sm:p-9 border border-[#0F4C42]/10 shadow-xl shadow-[#0F4C42]/5 relative">
          <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#14352F] mb-1">
            Send a Direct Message
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            Fill out this quick form to send a formatted message directly to Sojib&apos;s email.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F4C42] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Dr. / Farmer Name"
                  className="w-full px-4 py-3 rounded-2xl bg-[#EDF5F0]/60 border border-[#0F4C42]/15 text-sm text-[#14352F] focus:outline-none focus:ring-2 focus:ring-[#0F4C42] focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F4C42] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-[#EDF5F0]/60 border border-[#0F4C42]/15 text-sm text-[#14352F] focus:outline-none focus:ring-2 focus:ring-[#0F4C42] focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F4C42] mb-1.5">
                Inquiry Topic
              </label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#EDF5F0]/60 border border-[#0F4C42]/15 text-sm text-[#14352F] focus:outline-none focus:ring-2 focus:ring-[#0F4C42] focus:bg-white transition-all"
              >
                <option value="Clinical Inquiry / Consultation">Clinical Inquiry &bull; Animal Case</option>
                <option value="Dairy / Poultry Farm Biosecurity Advisory">Farm Advisory &bull; Biosecurity / TMR</option>
                <option value="Research & One Health Collaboration">Research Collaboration (AMR / Parasites)</option>
                <option value="Internship / Fellowship Opportunity">Internship or Residency Offer</option>
                <option value="General Message">General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F4C42] mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Type your message, clinical case description, or appointment query..."
                className="w-full px-4 py-3 rounded-2xl bg-[#EDF5F0]/60 border border-[#0F4C42]/15 text-sm text-[#14352F] focus:outline-none focus:ring-2 focus:ring-[#0F4C42] focus:bg-white transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0F4C42] hover:bg-[#0A3831] text-white font-extrabold text-sm sm:text-base shadow-md shadow-[#0F4C42]/20 hover:shadow-lg transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>

          {/* Feedback Toast */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 p-4 rounded-2xl bg-[#E2F5E9] border border-[#2A9D8F]/30 flex items-start gap-3 text-[#0F4C42]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#2A9D8F] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-semibold">
                  Launching your mail client with your pre-formatted inquiry.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
