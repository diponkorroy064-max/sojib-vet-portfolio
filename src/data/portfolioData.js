/**
 * Portfolio Data Layer for Sojib
 * ASVM (Animal Science and Veterinary Medicine) Undergraduate
 */

export const portfolioData = {
  personalInfo: {
    name: "Sojib",
    fullName: "Md. Sojib Hossain",
    title: "ASVM Undergraduate | Aspiring Veterinarian & Animal Health Researcher",
    tagline: "Bridging Animal Health, Clinical Veterinary Precision, and the One Health Paradigm.",
    shortBio:
      "Final-year Animal Science and Veterinary Medicine (ASVM) undergraduate with hands-on clinical and field experience across ruminant herd health, poultry pathology, and companion animal emergency care. Dedicated to evidence-based veterinary therapeutics, zoonotic disease epidemiology, and sustainable livestock farming systems.",
    avatar: "/images/sojib-veterinary.jpg",
    location: "Bangladesh Agricultural University / PSTU ASVM Campus",
    email: "sojib.vetmed@example.com",
    phone: "+880 1700-123456",
    socialLinks: {
      linkedin: "https://linkedin.com/in/sojib-asvm",
      researchgate: "https://researchgate.net/profile/Sojib-Hossain",
      github: "https://github.com/sojib-vet",
      orcid: "https://orcid.org/0009-0001-2345-6789",
      email: "mailto:sojib.vetmed@example.com",
    },
    resumeUrl: "/assets/Sojib_ASVM_Resume.pdf",
    highlights: [
      { label: "Clinical & Field Hours", value: "650+" },
      { label: "Vaccinations Administered", value: "1,400+" },
      { label: "Research Case Studies", value: "4" },
      { label: "Farm Biosecurity Audits", value: "25+" },
    ],
  },

  academicBackground: {
    university: "Faculty of Animal Science and Veterinary Medicine (ASVM)",
    institutionName: "Patuakhali Science and Technology University",
    degree: "Doctor of Veterinary Medicine (DVM) & B.Sc. in Animal Science",
    currentStatus: "Final Year / 8th Semester (Internship Candidate)",
    expectedGraduation: "December 2026",
    cgpa: "3.88 / 4.00",
    ranking: "Top 5% of ASVM Cohort",
    keyCoursework: [
      {
        code: "VMS-401",
        title: "Large & Small Animal Surgery & Radiology",
        description: "Soft tissue surgery, aseptic techniques, orthopedic pinning, and radiographic interpretation.",
      },
      {
        code: "VMD-402",
        title: "Clinical Veterinary Medicine & Diagnostics",
        description: "Systemic diagnostics, metabolic disorders, fluid therapy, and infectious disease triage.",
      },
      {
        code: "VPT-302",
        title: "Veterinary Pharmacology & Toxicology",
        description: "Antimicrobial stewardship, pharmacokinetics, anthelmintic mechanisms, and toxic plant toxicoses.",
      },
      {
        code: "VPA-301",
        title: "Veterinary Parasitology & Helminthology",
        description: "Nematode morphology, fecal diagnostic protocols, vector ecology, and drug resistance patterns.",
      },
      {
        code: "VPP-303",
        title: "Veterinary Pathology & Necropsy",
        description: "Post-mortem necropsy protocols for poultry and ruminants, histopathology, and gross lesion indexing.",
      },
      {
        code: "ANS-305",
        title: "Ruminant Nutrition & Feed Formulation",
        description: "TMR formulation, forage preservation (silage/hay), ruminal fermentation kinetics, and metabolic profiling.",
      },
      {
        code: "VTH-404",
        title: "Theriogenology & Artificial Insemination",
        description: "Reproductive ultrasonography, estrus synchronization protocols, semen evaluation, and dystocia relief.",
      },
      {
        code: "VPH-406",
        title: "Zoonoses & Veterinary Public Health (One Health)",
        description: "Epidemiological surveillance, rabies containment, brucellosis screening, and slaughterhouse hygiene.",
      },
    ],
    achievements: [
      {
        title: "Dean's Academic Merit Scholarship",
        organization: "Faculty of Animal Science & Veterinary Medicine",
        year: "2023, 2024, 2025",
        description: "Awarded consecutively for exceptional academic ranking and clinical laboratory performance.",
      },
      {
        title: "1st Runner-Up — Clinical Diagnostic Case Challenge",
        organization: "National ASVM Students Clinical Convention",
        year: "2025",
        description: "Presented comprehensive diagnosis and surgical intervention strategy for bovine ruminal foreign body syndrome.",
      },
      {
        title: "Undergraduate Research Grant Awardee",
        organization: "Livestock & Animal Health Research Fund",
        year: "2024",
        description: "Secured competitive grant funding for study on anthelmintic resistance in peri-urban goat herds.",
      },
      {
        title: "Secretary of Animal Health & Welfare Society",
        organization: "University Veterinary Student Association",
        year: "2024 - 2025",
        description: "Organized 6 free rural pet and livestock vaccination drives treating over 1,500 animals.",
      },
    ],
  },

  clinicalExperience: [
    {
      id: "vth-intern",
      title: "Veterinary Teaching Hospital (VTH) Duty",
      role: "Clinical Duty Trainee / Student Clinician",
      organization: "Central Veterinary Teaching Hospital",
      location: "University Main Campus",
      period: "July 2024 - Present",
      type: "Clinical",
      description:
        "Active rotations across Outpatient Clinics, Surgical Suites, and Clinical Pathology Lab managing canine, feline, caprine, and bovine patient inflows.",
      responsibilities: [
        "Conducted thorough clinical examinations including temperature, pulse, respiration, auscultation, and mucous membrane evaluation.",
        "Assisted senior veterinary surgeons in exploratory laparotomy, rumenotomy, castrations, and dystocia alleviation.",
        "Calculated and administered intravenous fluid therapy (Lactated Ringer's, Normal Saline) and emergency pharmacotherapy.",
        "Performed aseptic surgical scrub preparation, sterile instrument handling, wound debridement, and multi-layer suturing.",
        "Conducted point-of-care diagnostics: California Mastitis Test (CMT), urine dipstick analysis, and cytological skin scrapings.",
      ],
      skillsApplied: ["Physical Examination", "Surgical Assisting", "Fluid Therapy", "Triage", "Anesthesia Monitoring"],
    },
    {
      id: "dairy-poultry-farms",
      title: "Commercial Dairy & Poultry Herd Health Visits",
      role: "Field Veterinary Trainee & Herd Health Monitor",
      organization: "Regional Dairy Cooperative & Integrated Commercial Broiler Operations",
      location: "Peri-urban Livestock Corridors",
      period: "January 2024 - June 2024",
      type: "Field & Herd Health",
      description:
        "On-farm monitoring of dairy cattle herds and multi-tier broiler complexes focusing on preventative medicine, nutritional optimization, and biosecurity auditing.",
      responsibilities: [
        "Assessed Body Condition Scoring (BCS) and locomotion scoring in Holstein-Friesian crossbred milking herds.",
        "Carried out systematic poultry post-mortem necropsies diagnosing Infectious Bursal Disease (Gumboro), Newcastle Disease, and Coccidiosis.",
        "Audited dairy milking hygiene protocols to reduce subclinical somatic cell counts (SCC) by 18%.",
        "Evaluated poultry shed ventilation, litter moisture, drinking line water acidification, and all-in/all-out biosecurity protocols.",
        "Collaborated with farm managers on ration balancing using locally available agricultural by-products.",
      ],
      skillsApplied: ["Herd Health", "Poultry Necropsy", "Biosecurity Audits", "Ration Balancing", "Locomotion Scoring"],
    },
    {
      id: "vaccination-campaigns",
      title: "Community Animal Vaccination & De-worming Outreach",
      role: "Field Lead Vaccinator & Community Educator",
      organization: "Upazila Livestock Services & Veterinary Student Outreach",
      location: "Rural Upazila Extension Outposts",
      period: "March 2023 - Present (Periodic)",
      type: "Outreach & Public Health",
      description:
        "Led mobile veterinary health camps providing free immunizations, prophylactic anthelmintics, and farmer education to rural livestock smallholders.",
      responsibilities: [
        "Directly administered cold-chain preserved vaccines against Anthrax, Foot-and-Mouth Disease (FMD), Black Quarter (BQ), and PPR in small ruminants.",
        "Administered Rabies Post-Exposure & Pre-Exposure Prophylaxis vaccines to community canines under One Health rabies eradication initiatives.",
        "Delivered interactive community workshops in local dialects on the risks of indiscriminate antibiotic usage and colostrum feeding in newborn calves.",
        "Executed mass fecal sample collection for regional parasite surveillance mapping.",
      ],
      skillsApplied: ["Cold Chain Maintenance", "Subcutaneous/IM Injections", "One Health Advocacy", "Public Health Education"],
    },
  ],

  skills: {
    clinical: [
      { name: "Physical Examination & Triage", level: 95, context: "Bovine, Caprine, Canine, Feline" },
      { name: "Injections & Venipuncture (IV, IM, SC)", level: 90, context: "Jugular, cephalic, and recurrent tarsal veins" },
      { name: "Surgical Assisting & Wound Debridement", level: 85, context: "Aseptic prep, soft tissue suture patterns" },
      { name: "Fluid Therapy & Dose Calculations", level: 90, context: "Dehydration assessment & infusion rate calculation" },
      { name: "Dystocia Management & Obstetric Aid", level: 80, context: "Calving & kidding malposture correction" },
      { name: "Rumenocentesis & Stomach Tubing", level: 85, context: "Ruminal bloat relief and diagnostic fluid aspiration" },
      { name: "California Mastitis Test (CMT)", level: 95, context: "Subclinical mastitis detection & paddle scoring" },
      { name: "Anesthesia Monitoring", level: 80, context: "Reflex checks, oxygenation, and vitals tracking" },
    ],
    laboratory: [
      { name: "Hematology (CBC, PCV, Blood Smears)", level: 90, context: "Leishman & Giemsa staining for hemoparasites" },
      { name: "Parasitology (Floatation & McMaster)", level: 95, context: "Fecal egg counts (EPG) & helminth egg identification" },
      { name: "Bacterial Isolation & Gram Staining", level: 85, context: "Pure culture streaking, colony morphology examination" },
      { name: "Antibiotic Sensitivity Testing (AST)", level: 88, context: "Kirby-Bauer disc diffusion method & zone measurement" },
      { name: "Necropsy & Tissue Sampling", level: 92, context: "Systematic avian & mammalian post-mortem dissection" },
      { name: "Rapid Serological Testing", level: 90, context: "Rose Bengal plate test (Brucellosis), CPV/FPV antigen kits" },
      { name: "Urinalysis & Microscopic Sedimentation", level: 82, context: "Casts, crystals, proteinuria, and specific gravity" },
    ],
    dataSoftware: [
      { name: "Biostatistics in R & SPSS", level: 82, context: "ANOVA, chi-square, survival analysis, and epidemiological rates" },
      { name: "Livestock & Herd Data Systems", level: 85, context: "DairyComp 305 principles, lactation curve modeling" },
      { name: "Epidemiological GIS Mapping (QGIS)", level: 75, context: "Disease cluster mapping & outbreak buffer zoning" },
      { name: "Python for Scientific Analysis", level: 78, context: "Pandas, NumPy, and matplotlib for biological datasets" },
      { name: "Scientific Writing & Reference Management", level: 92, context: "Zotero, Mendeley, IMRAD manuscript preparation" },
      { name: "Tele-veterinary & EMR Systems", level: 80, context: "Digital clinical recordkeeping & case documentation" },
    ],
  },

  researchAndCaseStudies: [
    {
      id: "anthelmintic-resistance-study",
      title: "Prevalence and Anthelmintic Resistance Profiling of Gastrointestinal Nematodes in Smallholder Dairy Cattle",
      category: "Veterinary Parasitology & Pharmacology",
      status: "Manuscript Under Peer Review",
      date: "2024 - 2025",
      summary:
        "A cross-sectional investigation evaluating gastrointestinal nematode burdens in 160 peri-urban dairy cattle and measuring in vivo drug efficacy of benzimidazoles versus macrocyclic lactones.",
      problem:
        "Indiscriminate, under-dosed anthelmintic usage by smallholder farmers has led to suspected treatment failures and production loss in crossbred dairy cattle.",
      methodology:
        "Conducted quantitative fecal examination via modified McMaster technique. Administered Faecal Egg Count Reduction Tests (FECRT) using Albendazole (10 mg/kg) and Ivermectin (0.2 mg/kg). Speciation via coproculture larval identification.",
      keyFindings: [
        "Overall GI nematode prevalence stood at 64.3%, dominated by Haemonchus contortus and Trichostrongylus colubriformis.",
        "Demonstrated clear phenotypic resistance to Albendazole with an average FECR of only 76.2% (95% CI: 71-82%), well below the 95% efficacy threshold.",
        "Ivermectin retained high clinical efficacy (FECR 98.4%), proving effective for strategic targeted selective treatments.",
        "Formulated farm-level FAMACHA-adapted deworming guidelines distributed to 85 participating dairy farmers.",
      ],
      tags: ["Haemonchus", "FECRT", "Albendazole Resistance", "Dairy Health", "Parasitology"],
    },
    {
      id: "poultry-biosecurity-amr",
      title: "Biosecurity Compliance Indices and Antimicrobial Usage Patterns in Intensive Broiler Husbandry",
      category: "Poultry Medicine & One Health",
      status: "Completed University Research Project",
      date: "2024",
      summary:
        "Comprehensive epidemiological audit across 22 commercial broiler farms quantifying the relationship between strict biosecurity practices and reliance on prophylactic antimicrobials.",
      problem:
        "Over-reliance on critically important antimicrobials in food-producing animals contributes directly to the emergence of resistant zoonotic pathogens threatening global human health.",
      methodology:
        "Standardized on-farm biosecurity scoring across 5 key pillars: external isolation, visitor control, downtime disinfection, water sanitation, and dead bird disposal. Collected medicine usage logs across 3 consecutive broiler cycles.",
      keyFindings: [
        "Farms scoring in the upper biosecurity tier (>80% index) consumed 43% less total antimicrobial volume per bird.",
        "High prevalence of prophylactic fluoroquinolone and colistin usage in lower-scoring farms during first 10 days of brooding.",
        "Identified poor water sanitation (OR = 3.4) as the single highest risk factor triggering enteric antibiotic treatments.",
        "Authored an actionable Biosecurity Checklist adopted by the local commercial poultry cooperative.",
      ],
      tags: ["One Health", "AMR", "Broiler Production", "Biosecurity Index", "Poultry Pathology"],
    },
    {
      id: "canine-tvt-chemotherapy",
      title: "Clinical Management and Cytological Monitoring of Canine Transmissible Venereal Tumor (TVT)",
      category: "Small Animal Clinical Oncology",
      status: "Documented Clinical Case Series",
      date: "2024",
      summary:
        "Longitudinal case report documenting the diagnostic confirmation, protocol execution, and hemotoxic monitoring of a severe genital TVT in a rescued canine patient.",
      problem:
        "Intact community dogs in tropical urban settings face high endemic TVT rates, frequently presented at advanced hemorrhagic stages requiring structured chemotherapeutic recovery.",
      methodology:
        "Fine Needle Aspiration (FNA) cytology stained with Leishman stain for definitive identification of vacuolated round cells with mitotic figures. Protocol: Weekly IV Vincristine Sulfate (0.025 mg/kg) via secured cephalic catheter with weekly CBC monitoring.",
      keyFindings: [
        "Cytological smears demonstrated hallmark lipid-vacuolated neoplastic round cells, confirming classic genital TVT.",
        "Tumor mass exhibited 70% shrinkage by week 2 and complete macro-regression following the 4th chemotherapeutic infusion.",
        "Transient mild leukopenia resolved uneventfully without requiring therapy discontinuation or secondary sepsis.",
        "Patient remained tumor-free at 6-month clinical follow-up after elective surgical gonadectomy.",
      ],
      tags: ["Oncology", "Vincristine", "Canine Medicine", "Cytology", "Case Study"],
    },
    {
      id: "fmd-field-surveillance",
      title: "Outbreak Investigation and Supportive Triage of Foot-and-Mouth Disease (FMD) in Semi-Intensive Cattle Herds",
      category: "Infectious Disease Epidemiology",
      status: "Field Investigation Report",
      date: "2023 - 2024",
      summary:
        "Epidemiological outbreak response in a rural dairy pocket during seasonal monsoon transition, focusing on rapid clinical containment and prevention of secondary bacterial myiasis.",
      problem:
        "Sudden onset high morbidity with acute drooling, oral vesicular eruptions, and severe interdigital lesions causing massive production collapse across multiple adjacent dairy units.",
      methodology:
        "Clinical staging of oral and pedal vesicles; collection of vesicular epithelium in phosphate buffer saline; implementation of potassium permanganate antiseptic foot and mouth washes; supportive anti-inflammatory and systemic antimicrobial therapy against secondary invaders.",
      keyFindings: [
        "Identified morbidity rate of 88% among unvaccinated crossbred heifers, compared to <12% in routinely vaccinated adult cows.",
        "Prompt isolation and ring-disinfection halted transmission to adjacent smallholder farms within a 1.5 km buffer zone.",
        "Intensive topical honey and zinc oxide barrier application on hoof lesions prevented fly strike (myiasis) in 100% of treated animals.",
        "Constructed outbreak timeline and presented findings to Upazila livestock quarantine officers.",
      ],
      tags: ["FMD", "Viral Epizootiology", "Outbreak Response", "Cattle Herd Health", "Quarantine"],
    },
  ],

  certificationsAndWorkshops: [
    {
      title: "Veterinary Diagnostic Ultrasonography & Reproductive Scanning",
      issuer: "Bangladesh Veterinary Association (BVA) & ASVM Alumni Council",
      year: "2025",
      type: "Professional Certification",
      credentialId: "BVA-USG-2025-084",
      skills: ["Abdominal Ultrasound", "Pregnancy Diagnosis", "Ovarian Dynamics"],
    },
    {
      title: "One Health Fellow & Zoonoses Surveillance Certificate",
      issuer: "Food and Agriculture Organization (FAO) & One Health Bangladesh",
      year: "2024",
      type: "International Fellowship",
      credentialId: "OHB-FAO-2024-119",
      skills: ["Zoonoses Surveillance", "Interdisciplinary Response", "Rabies Elimination"],
    },
    {
      title: "Field Clinical Epidemiology & Disease Triage Training",
      issuer: "Department of Livestock Services (DLS), Ministry of Fisheries & Livestock",
      year: "2024",
      type: "Government Training Program",
      credentialId: "DLS-EPI-2024-342",
      skills: ["Outbreak Notification", "Ring Vaccination", "FMD Surveillance"],
    },
    {
      title: "Small Animal Basic Life Support (CPCR) & Emergency Triage",
      issuer: "University Veterinary Clinical Club & Society for Small Animal Practitioners",
      year: "2024",
      type: "Hands-on Masterclass",
      credentialId: "SSAP-BLS-2024-42",
      skills: ["Cardiac Compression", "Airway Management", "Triage Protocols"],
    },
    {
      title: "Antimicrobial Stewardship in Food-Producing Animals",
      issuer: "International Livestock Research Institute (ILRI) e-Academy",
      year: "2024",
      type: "International E-Credential",
      credentialId: "ILRI-AMR-88210",
      skills: ["Antimicrobial Guidelines", "AMR Surveillance", "Biosecurity"],
    },
    {
      title: "Good Animal Husbandry Practices (GAHP) & Poultry Health",
      issuer: "World's Poultry Science Association (WPSA)",
      year: "2023",
      type: "Industry Accreditation",
      credentialId: "WPSA-BD-2023-311",
      skills: ["Flock Bio-Safety", "Vaccine Administration", "Hatchery Sanitation"],
    },
  ],

  gallery: [
    {
      id: "lab-parasitology",
      title: "Parasitology Fecal Egg Count & Microscopy",
      category: "Lab Work",
      date: "October 2024",
      location: "Central Parasitology Diagnostic Lab",
      caption: "Executing modified McMaster quantitative floatation to quantify Haemonchus contortus and Trichostrongylus EPG in dairy cattle.",
      tags: ["Microscopy", "McMaster Method", "Helminthology"],
      accentColor: "from-teal-600 to-teal-800",
      iconType: "microscope",
    },
    {
      id: "farm-dairy-bcs",
      title: "Commercial Dairy Herd Body Condition & TMR Audit",
      category: "Farm Visits",
      date: "May 2024",
      location: "Regional Dairy Cooperative Farm",
      caption: "Assessing locomotion scoring, dry-matter intake, and subclinical mastitis prevention using California Mastitis Test (CMT) in milking herds.",
      tags: ["Dairy Cattle", "BCS Scoring", "TMR Feed"],
      accentColor: "from-emerald-600 to-emerald-800",
      iconType: "farm",
    },
    {
      id: "camp-vaccination-fmd",
      title: "Mass Livestock Foot-and-Mouth (FMD) Vaccination Drive",
      category: "Treatment Camps",
      date: "November 2024",
      location: "Upazila Livestock Extension Outpost",
      caption: "Administering cold-chain verified polyvalent FMD vaccines and educating rural smallholders on strategic quarantine measures.",
      tags: ["FMD", "Cold Chain", "Rural Extension"],
      accentColor: "from-teal-700 to-emerald-700",
      iconType: "vaccine",
    },
    {
      id: "lab-hematology-smear",
      title: "Leishman-Stained Blood Smear & Hemoparasite Screening",
      category: "Lab Work",
      date: "August 2024",
      location: "Clinical Pathology Suite",
      caption: "Screening peripheral canine and bovine blood smears under 1000x oil immersion for intra-erythrocytic Babesia and Anaplasma organisms.",
      tags: ["Hematology", "Blood Smear", "Babesiosis"],
      accentColor: "from-teal-600 to-cyan-800",
      iconType: "microscope",
    },
    {
      id: "farm-poultry-necropsy",
      title: "Broiler Flock Post-Mortem Necropsy & Biosecurity Audit",
      category: "Farm Visits",
      date: "March 2024",
      location: "Integrated Commercial Broiler Farm",
      caption: "Gross pathological evaluation of bursa of Fabricius, proventriculus, and cecal tonsils for Gumboro (IBD) and Coccidiosis lesion indexing.",
      tags: ["Poultry Health", "Necropsy", "Biosecurity"],
      accentColor: "from-emerald-700 to-teal-800",
      iconType: "farm",
    },
    {
      id: "camp-rabies-outreach",
      title: "Community Anti-Rabies Vaccination (ARV) Camp",
      category: "Treatment Camps",
      date: "September 2024",
      location: "Municipal Community Veterinary Outpost",
      caption: "One Health outreach providing rabies post-exposure prophylaxis and pre-exposure immunization to over 150 community canines.",
      tags: ["One Health", "Rabies Prophylaxis", "Canine Health"],
      accentColor: "from-teal-800 to-slate-900",
      iconType: "vaccine",
    },
  ],

  references: [
    {
      id: "ref-1",
      name: "Dr. Mohammad Rafiqul Islam, DVM, PhD",
      designation: "Professor & Head, Department of Medicine and Surgery",
      department: "Department of Medicine and Surgery",
      institution: "Faculty of Animal Science and Veterinary Medicine, Patuakhali Science and Technology University",
      email: "rafiqul.surgery@asvm-univ.edu",
      phone: "+880 1711-234567",
      relation: "Academic Supervisor & Chief Clinical Mentor",
      recommendationSummary:
        "Sojib demonstrates clinical acumen, surgical precision, and a genuine passion for animal welfare far beyond typical undergraduate expectations. His disciplined work ethic in our Teaching Hospital makes him a prime candidate for advanced veterinary clinical and research positions.",
    },
    {
      id: "ref-2",
      name: "Dr. Nasrin Sultana, DVM, MSc, PhD",
      designation: "Associate Professor, Department of Microbiology and Public Health",
      department: "Department of Microbiology and Public Health",
      institution: "Faculty of Animal Science and Veterinary Medicine, Patuakhali Science and Technology University",
      email: "nasrin.microbiology@asvm-univ.edu",
      phone: "+880 1712-345678",
      relation: "Research Advisor (Livestock Parasitology & AMR Projects)",
      recommendationSummary:
        "In our research investigations into anthelmintic resistance and herd biosecurity, Sojib exhibited exemplary methodological rigor, meticulous laboratory data recording, and statistical maturity. He possesses remarkable research drive.",
    },
  ],
};

