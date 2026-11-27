import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Solid frosted background as soon as the page starts scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Showcase", href: "#home", id: "home" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Freelance", href: "#freelance", id: "freelance" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const isDark = activeSection === "range";

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 0.9, 0.24, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isDark ? "text-white" : "text-[#0A0A0A]"
      } ${
        scrolled
          ? isDark
            ? "bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10"
            : "bg-white/85 backdrop-blur-xl border-b border-[#E5E5E5] shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl wide:max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Left: Brand Mark + Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="no-underline flex items-center gap-2.5 group"
          >
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center font-heading font-extrabold text-xs transition-colors ${
                isDark ? "bg-white text-[#0A0A0A]" : "bg-[#0A0A0A] text-white"
              }`}
            >
              AH
            </span>
            <span
              className={`font-heading font-extrabold text-sm tracking-[0.06em] uppercase hidden xs:inline transition-colors ${
                isDark ? "text-white" : "text-[#0A0A0A]"
              }`}
            >
              ABU HURAIRAH
            </span>
          </a>

          {/* Centre: Frosted Monochrome Pill */}
          <div
            className={`hidden md:flex items-center gap-0.5 p-1 rounded-full backdrop-blur-md transition-colors duration-300 border ${
              isDark
                ? "bg-white/10 border-white/20"
                : "bg-white/85 border-[#E5E5E5] shadow-sm"
            }`}
          >
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === "skills" && activeSection === "features") ||
                (link.id === "contact" && activeSection === "range");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 rounded-full font-sans text-xs tracking-wide no-underline transition-colors duration-200 ${
                    isActive
                      ? isDark
                        ? "text-[#0A0A0A] font-semibold"
                        : "text-white font-semibold"
                      : isDark
                      ? "text-white/75 hover:text-white font-medium"
                      : "text-[#525252] hover:text-[#0A0A0A] font-medium"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="monoNavPill"
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isDark ? "bg-white" : "bg-[#0A0A0A]"
                      }`}
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right: Resume Pill */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="/CV.pdf"
              download="Muhammad-Abu-Hurairah-CV"
              className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider font-medium no-underline transition-all hover:scale-105 ${
                isDark ? "bg-white text-[#0A0A0A]" : "bg-[#0A0A0A] text-white"
              }`}
            >
              Resume ↗
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden flex flex-col gap-1.5 p-2.5 rounded-full backdrop-blur-md border cursor-pointer ${
              isDark ? "bg-white/10 border-white/20" : "bg-white/85 border-[#E5E5E5]"
            }`}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                isDark ? "bg-white" : "bg-[#0A0A0A]"
              } ${mobileMenuOpen ? "rotate-45 translate-y-[4px]" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                isDark ? "bg-white" : "bg-[#0A0A0A]"
              } ${mobileMenuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                isDark ? "bg-white" : "bg-[#0A0A0A]"
              } ${mobileMenuOpen ? "-rotate-45 -translate-y-[4px]" : ""}`}
            />
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl text-[#0A0A0A] rounded-2xl border border-[#E5E5E5] px-4 shadow-xl mb-2"
            >
              <div className="flex flex-col gap-1 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-mono text-xs uppercase tracking-widest no-underline py-2.5 border-b border-[#E5E5E5] ${
                      activeSection === link.id ? "text-[#0A0A0A] font-bold" : "text-[#525252]"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/CV.pdf"
                  download="Muhammad-Abu-Hurairah-CV"
                  className="mt-3 py-3 rounded-full bg-[#0A0A0A] text-white text-center font-mono text-xs uppercase tracking-wider font-semibold no-underline"
                >
                  Download Resume ↗
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
