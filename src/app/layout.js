import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Sojib | ASVM Undergraduate | Aspiring Veterinarian & Animal Health Researcher",
  description:
    "Official portfolio of Md. Sojib Hossain, an Animal Science and Veterinary Medicine (ASVM) undergraduate. Showcasing clinical rotations at the Teaching Hospital, commercial dairy & poultry herd health, veterinary diagnostics, and epidemiological research.",
  keywords: [
    "Sojib",
    "ASVM",
    "Animal Science and Veterinary Medicine",
    "Veterinary Medicine Portfolio",
    "DVM Candidate",
    "Veterinary Teaching Hospital",
    "Dairy Herd Health",
    "Poultry Pathology",
    "One Health",
    "Anthelmintic Resistance",
    "Veterinary Surgery",
  ],
  authors: [{ name: "Md. Sojib Hossain", url: "https://linkedin.com/in/sojib-asvm" }],
  creator: "Md. Sojib Hossain",
  metadataBase: new URL("https://sojib-asvm.example.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sojib-asvm.example.com",
    title: "Sojib | ASVM Undergraduate & Aspiring Veterinarian",
    description:
      "Explore clinical cases, herd health audits, parasitology diagnostics, and research case studies by Sojib, an ASVM undergraduate.",
    siteName: "Sojib ASVM Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sojib | ASVM Undergraduate & Aspiring Veterinarian",
    description:
      "Explore clinical cases, herd health audits, parasitology diagnostics, and research case studies by Sojib, an ASVM undergraduate.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0D9488",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-body antialiased selection:bg-teal-100 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
