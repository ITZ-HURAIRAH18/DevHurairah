import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import StrideShowcase from "./components/StrideShowcase";
import Projects from "./pages/Projects";
import Freelance from "./pages/Freelance";
import Skills from "./pages/Skills";
import Features from "./pages/Features";
import Experience from "./pages/Experience";
import ScopeBuilder from "./components/ScopeBuilder";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

import { Analytics } from "@vercel/analytics/react";

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [prefilledScope, setPrefilledScope] = useState("");
  const mainRef = useRef(null);

  // Smooth scroll progress bar at top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Active section tracking for navbar
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-80px 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-[#0A0A0A] font-sans antialiased overflow-x-hidden">
      {/* Preloader overlay */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Minimal Black Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#0A0A0A] z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Adaptive Frosted Pill Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content — 100% Native Smooth Scrolling */}
      <main className="flex-1" ref={mainRef}>
        {/* Hero 3D Showcase */}
        <StrideShowcase
          activePillarIndex={activePillarIndex}
          onPillarChange={setActivePillarIndex}
        />

        {/* Featured Projects with 3D Tilt Cards */}
        <Projects />

        {/* Freelance Client Build */}
        <Freelance />

        {/* Skills & Capabilities */}
        <Skills />
        <Features />

        {/* Career Experience */}
        <Experience />

        {/* Interactive 3-Module Scope Builder */}
        <ScopeBuilder
          activePillarIndex={activePillarIndex}
          onStartProject={(scope) => setPrefilledScope(scope)}
        />

        {/* Contact Form */}
        <Contact prefilledScope={prefilledScope} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
