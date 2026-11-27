import { motion } from "framer-motion";
import {
  sectionVariants,
  staggerContainer,
  fadeInUp,
  scrollTrigger,
  scrollTriggerEager,
} from "../lib/animations";

const Features = () => {
  const features = [
    {
      code: "01",
      title: "Full-Stack Web Architecture",
      subtitle: "Scalable Frontends & Microservices",
      description:
        "Building modern, responsive web applications using React, Next.js, and TypeScript, backed by robust Node.js, Django, and FastAPI microservices.",
      tags: ["React", "Next.js", "TypeScript", "Node.js", "Django", "FastAPI"],
    },
    {
      code: "02",
      title: "AI & Workflow Automation",
      subtitle: "Autonomous Agents & n8n Pipelines",
      description:
        "Architecting autonomous AI agents, LLM integrations (LangChain, Gemini, OpenAI), RAG systems, and custom n8n workflow automation pipelines.",
      tags: ["n8n", "LangChain", "OpenAI / Gemini", "AI Agents", "Webhooks"],
    },
    {
      code: "03",
      title: "High-Performance APIs & Databases",
      subtitle: "Atomic Transactions & Data Integrity",
      description:
        "Designing high-throughput RESTful endpoints, optimized database schemas (PostgreSQL, MongoDB), caching layers, and transaction integrity.",
      tags: ["PostgreSQL", "MongoDB", "REST APIs", "Redis", "SQL"],
    },
    {
      code: "04",
      title: "Cross-Platform Ecosystems",
      subtitle: "Desktop & Mobile Applications",
      description:
        "Developing cross-platform desktop software using Electron.js and native mobile apps using React Native for unified digital ecosystems.",
      tags: ["Electron.js", "React Native", "Desktop Apps", "Mobile"],
    },
    {
      code: "05",
      title: "Performance & Optimization",
      subtitle: "Sub-Second Latency & Code Splitting",
      description:
        "Maximizing application performance via code splitting, asset minification, lazy loading, and sub-100ms API response targets.",
      tags: ["Vite", "Performance", "Clean Architecture", "CI/CD"],
    },
    {
      code: "06",
      title: "Security & Role-Based Access",
      subtitle: "Enterprise RBAC & Audit Trails",
      description:
        "Implementing secure JWT authentication, OAuth2 integration, role-based permissions (RBAC), and immutable audit logs for compliance.",
      tags: ["JWT Auth", "RBAC", "Security", "Data Privacy"],
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-24 bg-white border-t border-[#E5E5E5] relative">
      <div className="max-w-7xl wide:max-w-[1440px] xwide:max-w-[1840px] uwide:max-w-[2100px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-start gap-2.5 mb-10 sm:mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
            <span className="font-mono text-[11px] sm:text-xs font-medium text-[#0A0A0A] uppercase tracking-wider">
              Core Competencies
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] tracking-tight">
            CAPABILITIES &amp; FEATURES
          </h2>
          <div className="w-20 h-1 bg-[#0A0A0A] rounded-full mt-1" />
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTriggerEager}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E5E5] hover:border-[#0A0A0A]/40 shadow-sm flex flex-col justify-between group"
              whileHover={{
                y: -5,
                boxShadow: "0 18px 40px -12px rgba(0, 0, 0, 0.1)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5]">
                  <span className="font-mono text-[11px] font-semibold text-[#0A0A0A] bg-[#F5F5F5] px-2.5 py-0.5 rounded-md border border-[#E5E5E5]">
                    {feature.code}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#0A0A0A]/30 group-hover:bg-[#0A0A0A] transition-colors" />
                </div>

                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0A0A0A] mb-1">
                  {feature.title}
                </h3>
                <p className="font-mono text-[11px] font-medium text-[#737373] uppercase tracking-wider mb-3">
                  {feature.subtitle}
                </p>

                <p className="font-sans text-xs sm:text-sm text-[#525252] leading-relaxed mb-5">
                  {feature.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E5E5E5]">
                {feature.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-mono text-[10px] px-2 py-0.5 bg-[#FAFAFA] text-[#171717] border border-[#E5E5E5] rounded-md font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
