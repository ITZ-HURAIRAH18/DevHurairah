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

  // Active section tracking for navbar.
  // NOTE: a threshold-based IntersectionObserver silently skips any section taller
  // than the observer's root band (Projects, Skills, Experience) — such a section
  // can never reach the intersection ratio, so it never becomes active. Tracking
  // scroll position instead picks the last section whose top has passed the
  // navbar line, which is reliable no matter how tall a section is.
  useEffect(() => {
    // Every section id, in document order.
    const SECTION_IDS = [
      "home",
      "projects",
      "freelance",
      "skills",
      "features",
      "experience",
      "range",
      "contact",
    ];
    const NAVBAR_LINE = 88; // px from the top — just below the fixed navbar

    const updateActive = () => {
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= NAVBAR_LINE) {
          current = id;
        }
      }

      // Always land on the last section once the page is scrolled to the bottom
      // (guard on scrollY so a non-scrollable page still reports "home")
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
      if (atBottom) current = SECTION_IDS[SECTION_IDS.length - 1];

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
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
