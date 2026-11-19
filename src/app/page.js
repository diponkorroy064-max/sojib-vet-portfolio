import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Certifications from "@/components/Certifications";
import References from "@/components/References";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Gallery />
        <Skills />
        <Research />
        <Certifications />
        <References />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
