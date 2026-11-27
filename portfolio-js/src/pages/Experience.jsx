import { motion } from "framer-motion";
import {
  sectionVariants,
  staggerContainerSlow,
  fadeInLeft,
  fadeInRight,
  scrollTrigger,
} from "../lib/animations";

const Experience = () => {
  const experiences = [
    {
      period: "2023 – Present",
      title: "Full Stack & AI Automation Engineer",
      company: "Independent Projects & Client Solutions",
      location: "Global / Remote",
      description:
        "Architected applications across Web, Desktop (Electron), and Mobile (React Native). Designed n8n AI agent automation pipelines.",
      bullets: [
        "Built AI agent workflows & n8n automations saving clients 100+ hours monthly.",
        "Developed multi-branch ERP platforms, desktop inventory management tools, and analytics dashboards.",
        "Delivered end-to-end software solutions for international clients.",
      ],
      tags: ["n8n Workflows", "LangChain / LLMs", "Python", "FastAPI", "React Native", "Electron.js"],
    },
    {
      period: "Aug 2025 – Oct 2025",
      title: "Full Stack Developer",
      company: "NexAgen Solutions",
      location: "Onsite",
      description:
        "Engineered scalable MERN stack web applications, developing REST APIs and optimizing database queries for multi-tenant systems.",
      bullets: [
        "Architected RESTful endpoints handling high query loads seamlessly.",
        "Reduced client-side initial load times by 40% via code splitting and asset optimization.",
        "Led frontend codebase migration from JavaScript to TypeScript for type safety.",
      ],
      tags: ["React", "Node.js", "TypeScript", "REST APIs", "PostgreSQL"],
    },
    {
      period: "Aug 2024 – Jan 2025",
      title: "Django & Full-Stack Developer",
      company: "Technsol",
      location: "Hybrid",
      description:
        "Built web applications with Django REST Framework, React, and Next.js, focusing on clean architecture and API performance.",
      bullets: [
        "Developed scalable API endpoints using Django REST Framework.",
        "Crafted responsive dashboard interfaces with React, Next.js, and Tailwind CSS.",
        "Implemented secure JWT authentication and role-based access control.",
      ],
      tags: ["Django", "Django REST", "React", "Next.js", "Tailwind CSS"],
    },
  ];

  return (
    <section id="experience" className="py-20 sm:py-24 bg-[#FAFAFA] border-t border-[#E5E5E5]">
      <div className="max-w-5xl wide:max-w-6xl xwide:max-w-7xl uwide:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-start gap-2.5 mb-8 sm:mb-12"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E5E5] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
            <span className="font-mono text-[11px] sm:text-xs font-medium text-[#0A0A0A] uppercase tracking-wider">
              Career Journey
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] tracking-tight">
            WORK EXPERIENCE
          </h2>
          <div className="w-20 h-1 bg-[#0A0A0A] rounded-full mt-1" />
        </motion.div>

        {/* Timeline List */}
        <motion.div
          className="space-y-4 sm:space-y-6"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={idx % 2 === 0 ? fadeInLeft : fadeInRight}
              className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E5E5E5] hover:border-[#0A0A0A]/40 shadow-sm transition-colors duration-200"
              whileHover={{
                y: -3,
                boxShadow: "0 16px 36px -12px rgba(0, 0, 0, 0.08)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E5E5E5]">
                <div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0A0A0A]">
                    {exp.title}
                  </h3>
                  <p className="font-mono text-xs font-medium text-[#525252] uppercase tracking-wider mt-0.5">
                    @ {exp.company}
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="font-mono text-[11px] sm:text-xs font-semibold text-white bg-[#0A0A0A] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md">
                    {exp.period}
                  </span>
                  <span className="font-mono text-[11px] sm:text-xs text-[#737373]">
                    ({exp.location})
                  </span>
                </div>
              </div>

              <div className="pt-3 sm:pt-4 space-y-2.5 sm:space-y-3">
                <p className="font-sans text-xs sm:text-sm text-[#525252] leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-1 font-sans text-xs text-[#525252] leading-relaxed pl-4 list-disc">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="pt-2 sm:pt-3 flex flex-wrap gap-1.5 border-t border-[#E5E5E5]">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-mono text-[10px] sm:text-[11px] px-2.5 py-0.5 bg-[#FAFAFA] text-[#171717] border border-[#E5E5E5] rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
