import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import healthAppointmentImage from "../assets/healthappoint.png";
import healthAppointmentVideo from "../assets/healthappoint.mp4";
import { scrollTrigger } from "../lib/animations";

const DemoModal = ({ videoSrc, onClose }) => {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalStyle;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 w-screen h-screen bg-black/90 backdrop-blur-md z-[99999] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <video
          src={videoSrc}
          controls
          autoPlay
          className="w-full max-h-[85vh] object-contain rounded-2xl"
        />
      </motion.div>
    </motion.div>,
    document.body
  );
};

const TiltProjectCard = ({ project, idx, onWatchVideo }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [poking, setPoking] = useState(false);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 9, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const handlePoke = () => {
    setPoking(true);
    setTimeout(() => setPoking(false), 450);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3), ease: [0.22, 0.8, 0.24, 1] }}
      style={{ perspective: "1200px" }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="rounded-2xl overflow-hidden flex flex-col justify-between group border border-[#E5E5E5] hover:border-[#0A0A0A]/30 bg-white h-full"
        style={{
          transformStyle: "preserve-3d",
          transform: tilt.active
            ? `translateY(-6px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : "translateY(0) rotateX(0deg) rotateY(0deg)",
          boxShadow: tilt.active
            ? "0 24px 44px -18px rgba(0,0,0,0.18)"
            : "0 4px 20px -4px rgba(0,0,0,0.04)",
          transition: tilt.active
            ? "transform 0.14s ease-out, box-shadow 0.2s ease-out"
            : "transform 0.45s cubic-bezier(.22,.8,.24,1), box-shadow 0.45s ease",
        }}
      >
        <div>
          {/* Browser bar header */}
          <div className="bg-[#FAFAFA] px-3.5 py-2 border-b border-[#E5E5E5] flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
              <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
              <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
            </div>
            <span className="font-mono text-[10px] sm:text-[11px] text-[#737373] truncate max-w-[160px] sm:max-w-[190px]">
              {project.urlPath}
            </span>
          </div>

          {/* Screenshot image */}
          <div
            onClick={handlePoke}
            className={`relative h-44 sm:h-52 bg-[#0A0A0A] overflow-hidden cursor-pointer ${
              poking ? "stride-poke" : ""
            }`}
            style={{ transform: "translateZ(18px)" }}
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Card Content */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0A0A0A]">
                {project.title}
              </h3>
              <span className="font-mono text-[9px] sm:text-[10px] px-2 py-0.5 rounded bg-[#F5F5F5] text-[#0A0A0A] border border-[#E5E5E5] uppercase tracking-wider font-semibold whitespace-nowrap">
                {Array.isArray(project.type) ? project.type[0] : project.type}
              </span>
            </div>

            <p className="font-mono text-xs text-[#525252] mb-2 sm:mb-3">
              {project.subtitle}
            </p>

            <p className="font-sans text-xs text-[#525252] leading-relaxed line-clamp-3 mb-3 sm:mb-4">
              {project.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1">
              {project.tech.map((t, tIdx) => (
                <span
                  key={tIdx}
                  className="font-mono text-[9px] sm:text-[10px] px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#FAFAFA] text-[#171717] border border-[#E5E5E5] rounded-md"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card Footer Actions — Crisp Black & White Buttons */}
        <div
          className="p-3.5 sm:p-4 bg-[#FAFAFA] border-t border-[#E5E5E5] flex items-center justify-between gap-2"
          style={{ transform: "translateZ(24px)" }}
        >
          <div className="flex items-center gap-2 w-full">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-[#0A0A0A] hover:bg-[#262626] text-white font-mono text-[11px] uppercase tracking-wider font-medium rounded-lg shadow-sm whitespace-nowrap transition-colors duration-200 no-underline"
              >
                Live Demo ↗
              </a>
            )}
            {project.video && (
              <button
                onClick={() => onWatchVideo(project.video)}
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-white hover:bg-[#F5F5F5] text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] font-mono text-[11px] uppercase tracking-wider font-medium rounded-lg whitespace-nowrap transition-colors duration-200 cursor-pointer"
              >
                Watch Demo ↗
              </button>
            )}
            {project.github && !project.live && !project.video && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-white hover:bg-[#F5F5F5] text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] font-mono text-[11px] uppercase tracking-wider font-medium rounded-lg whitespace-nowrap transition-colors duration-200 no-underline"
              >
                GitHub Code ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [modalVideo, setModalVideo] = useState(null);

  const projects = [
    {
      title: "BranchOS",
      subtitle: "Multi-Location ERP & Inventory System",
      description:
        "Enterprise ERP platform with atomic transaction handling, RBAC, and multi-agent AI chatbots for inventory intelligence.",
      tech: ["CodeIgniter 4", "Vue.js 3", "MySQL", "LangChain"],
      type: ["FULL-STACK", "AI / AGENTS"],
      image: "/assets/BranchOS.png",
      github: "https://github.com/itz-hurairah18",
      live: null,
      video: "/assets/videos/BranchOS.mp4",
      urlPath: "projects/branchos-erp",
    },
    {
      title: "UniToolKit",
      subtitle: "Developer & Student Utility Suite",
      description:
        "All-in-one utility hub featuring Base64 helpers, formatters, image tools, PDF converters, and command palette.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      type: "FRONTEND",
      image: "/assets/HurairahTools.png",
      github: "https://github.com/itz-hurairah18",
      live: "https://hurairahtools.vercel.app/",
      video: "/assets/videos/HurairahTools.mp4",
      urlPath: "projects/unitoolkit-utility-suite",
    },
    {
      title: "SupportAI",
      subtitle: "Autonomous Telegram Customer Agent",
      description:
        "Multi-agent Telegram AI bot automating customer support routing, intelligent context resolution, and workflow actions.",
      tech: ["Node.js", "Telegram API", "OpenAI", "AI Agents"],
      type: ["AUTOMATION", "AI / AGENTS"],
      image: "/assets/supportai.png",
      github: "https://github.com/itz-hurairah18",
      live: "https://supportai-telegram-bot.vercel.app/",
      video: null,
      urlPath: "projects/supportai-bot",
    },
    {
      title: "FinScope",
      subtitle: "Real-Time Stock & Crypto Analytics",
      description:
        "Financial dashboard for real-time asset tracking, portfolio management, interactive charts, and branch analytics.",
      tech: ["Next.js", "TypeScript", "PostgreSQL"],
      type: "FULL-STACK",
      image: "/assets/finscope.png",
      github: "https://github.com/itz-hurairah18",
      live: "https://finscope-hub.vercel.app/",
      video: "/assets/videos/finscope.mp4",
      urlPath: "projects/finscope-dashboard",
    },
    {
      title: "DonorHub",
      subtitle: "Charity & Campaign Management Platform",
      description:
        "Donation management portal with campaign analytics, transparent goal tracking, and secure payment workflow.",
      tech: ["React", "Node.js", "MongoDB"],
      type: "FULL-STACK",
      image: "/assets/donorhub.png",
      github: "https://github.com/itz-hurairah18",
      live: "https://donor-hub-eta.vercel.app/",
      video: "/assets/videos/donorhub.mp4",
      urlPath: "projects/donorhub-platform",
    },
    {
      title: "HireLens AI",
      subtitle: "Intelligent Candidate Screening Engine",
      description:
        "AI resume parser using LangGraph & FastAPI to score, rank, and extract talent insights automatically.",
      tech: ["React", "FastAPI", "LangGraph"],
      type: "AI / AGENTS",
      image: "/assets/hirelens.png",
      github: "https://github.com/itz-hurairah18",
      live: "https://hire-lensz.vercel.app/",
      video: "/assets/videos/hirelens.mp4",
      urlPath: "projects/hirelens-ai",
    },
    {
      title: "Healthcare Intelligence",
      subtitle: "Clinical Operations Platform",
      description:
        "Secure healthcare platform for clinical appointments, doctor schedules, and audit-logged operations.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      type: "FULL-STACK",
      image: healthAppointmentImage,
      github: "https://github.com/itz-hurairah18",
      live: "https://healthcare-intelligence.vercel.app/",
      video: healthAppointmentVideo,
      urlPath: "projects/healthcare-appointment-intelligence",
    },
    {
      title: "NexTrack",
      subtitle: "Cross-Platform Desktop Inventory System",
      description:
        "Desktop barcode and stock tracking solution with real-time alerts, SQLite offline storage, and reports.",
      tech: ["Electron", "React", "Tailwind CSS"],
      type: "FULL-STACK",
      image: "/assets/nextrack.png",
      github: "https://github.com/itz-hurairah18",
      live: null,
      video: "/assets/videos/nextrack.mp4",
      urlPath: "projects/nextrack-desktop",
    },
    {
      title: "HealthWise AI",
      subtitle: "Symptom Assessment & Health Bot",
      description:
        "Medical AI assistant providing preliminary symptom analysis, health tips, and Gemini API integration.",
      tech: ["React", "Gemini API", "Tailwind"],
      type: "AI / AGENTS",
      image: "/assets/Health.png",
      github: "https://github.com/itz-hurairah18",
      live: "https://health-wise-ai-chatbot.vercel.app/",
      video: null,
      urlPath: "projects/healthwise-ai",
    },
  ];

  const filters = ["ALL", "FULL-STACK", "FRONTEND", "AI / AGENTS", "AUTOMATION"];

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter((p) => {
          if (Array.isArray(p.type)) {
            return p.type.includes(activeFilter);
          }
          return p.type === activeFilter;
        });

  const handleModalClose = useCallback(() => {
    setModalVideo(null);
  }, []);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#FAFAFA] border-t border-[#E5E5E5]">
      <div className="max-w-7xl wide:max-w-[1440px] xwide:max-w-[1840px] uwide:max-w-[2100px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Heading + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E5E5] rounded-full mb-3">
              <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
              <span className="font-mono text-[11px] sm:text-xs font-medium text-[#0A0A0A] uppercase tracking-wider">
                Selected Work
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0A0A0A] tracking-tight leading-[0.95]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 0.8, 0.24, 1] }}
                >
                  FEATURED PROJECTS
                </motion.span>
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="font-mono text-xs sm:text-sm text-[#525252] max-w-xs lg:text-right leading-relaxed"
            >
              Production builds engineered for speed, reliability, and clean architecture.
            </motion.p>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar max-w-full">
              {filters.map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-mono text-[11px] sm:text-xs px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full transition-all duration-200 uppercase tracking-wider font-medium cursor-pointer border whitespace-nowrap ${
                    activeFilter === filter
                      ? "bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm"
                      : "bg-white text-[#525252] border-[#E5E5E5] hover:border-[#0A0A0A]/40 hover:text-[#0A0A0A]"
                  }`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {filter}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* 3D Tilt Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <TiltProjectCard
                key={project.title}
                project={project}
                idx={idx}
                onWatchVideo={setModalVideo}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={scrollTrigger}
        >
          <motion.a
            href="https://github.com/itz-hurairah18?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0A0A0A] hover:bg-[#262626] text-white font-mono text-xs uppercase tracking-wider font-medium rounded-full shadow-md transition-colors no-underline"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            View All Repositories on GitHub ↗
          </motion.a>
        </motion.div>
      </div>

      <AnimatePresence>
        {modalVideo && <DemoModal videoSrc={modalVideo} onClose={handleModalClose} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
