import { motion } from "framer-motion";
import {
  sectionVariants,
  staggerContainer,
  staggerContainerSlow,
  fadeInUp,
  fadeInLeft,
  badgePop,
  statPop,
  imageReveal,
  scrollTrigger,
  scrollTriggerEager,
} from "../lib/animations";

const Skills = () => {
  const stats = [
    { value: "15+", label: "Projects Completed" },
    { value: "2+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "50+", label: "Workflows Automated" },
  ];

  const skillBadges = [
    { name: "React", icon: "devicon-react-original" },
    { name: "Next.js", icon: "devicon-nextjs-plain" },
    { name: "TypeScript", icon: "devicon-typescript-plain" },
    { name: "JavaScript", icon: "devicon-javascript-plain" },
    { name: "Node.js", icon: "devicon-nodejs-plain" },
    { name: "Python", icon: "devicon-python-plain" },
    { name: "n8n Workflows", icon: "devicon-nodejs-plain" },
    { name: "Django", icon: "devicon-django-plain" },
    { name: "FastAPI", icon: "devicon-fastapi-plain" },
    { name: "MongoDB", icon: "devicon-mongodb-plain" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
    { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain" },
    { name: "Docker", icon: "devicon-docker-plain" },
    { name: "Git & GitHub", icon: "devicon-git-plain" },
    { name: "LangChain & LLMs", icon: "custom" },
    { name: "Electron.js", icon: "devicon-electron-original" },
  ];

  const categories = [
    {
      title: "Frontend Engineering",
      description:
        "Building fast, dynamic, user-friendly single-page and server-rendered web apps.",
      tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "HTML5 / CSS3"],
    },
    {
      title: "Backend & Systems Architecture",
      description:
        "Architecting high-performance APIs, database management, and authentication systems.",
      tools: ["Node.js", "Express", "Python", "Django REST", "FastAPI", "PostgreSQL", "MongoDB"],
    },
    {
      title: "AI & Workflow Automation",
      description:
        "Developing autonomous AI agents, n8n integration pipelines, and RAG architectures.",
      tools: ["n8n Workflows", "LangChain", "OpenAI / Gemini API", "LLM Agents", "REST & Webhooks"],
    },
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#FAFAFA] relative border-t border-[#E5E5E5]">
      <div className="max-w-7xl wide:max-w-[1440px] xwide:max-w-[1840px] uwide:max-w-[2100px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-start gap-2.5 mb-10 sm:mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E5E5] rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
            <span className="font-mono text-[11px] sm:text-xs font-medium text-[#0A0A0A] uppercase tracking-wider">
              About &amp; Core Technologies
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] tracking-tight">
            ENGINEERING WITH PRECISION
          </h2>
          <div className="w-20 h-1 bg-[#0A0A0A] rounded-full mt-1" />
        </motion.div>

        {/* Split Layout: Image (Left) + Content (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center mb-14 sm:mb-20">
          {/* Left Side: Developer Image */}
          <motion.div
            className="lg:col-span-5 relative"
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={scrollTrigger}
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none xwide:max-w-[540px]">
              <div className="absolute -inset-3 border border-[#D4D4D4] rounded-3xl transform rotate-2" />
              <div className="absolute -inset-3 border border-[#E5E5E5] rounded-3xl transform -rotate-2" />

              <motion.div
                className="relative rounded-2xl overflow-hidden bg-white shadow-lg border border-[#E5E5E5]"
                variants={imageReveal}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <img
                  src="/picture.png"
                  alt="Muhammad Abu Hurairah — Remote Full-Stack Developer & AI Automation Engineer"
                  className="w-full h-[320px] sm:h-[420px] xwide:h-[480px] object-cover object-[center_top] transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-0.5">
                  <p className="font-heading font-bold text-xl sm:text-2xl text-white">
                    Muhammad Abu Hurairah
                  </p>
                  <p className="font-mono text-[11px] sm:text-xs text-white/70 tracking-widest uppercase font-medium">
                    Full-Stack &amp; AI Systems Engineer
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side: Bio & Stats */}
          <motion.div
            className="lg:col-span-7 flex flex-col gap-4 sm:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollTrigger}
          >
            <motion.h3
              variants={fadeInUp}
              className="font-heading font-bold text-xl sm:text-3xl text-[#0A0A0A] leading-snug max-w-3xl"
            >
              Building high-impact web applications &amp; AI automation pipelines.
            </motion.h3>
            <motion.p
              variants={fadeInUp}
              className="font-sans text-xs sm:text-base text-[#525252] leading-relaxed max-w-3xl"
            >
              I am a <strong className="text-[#0A0A0A]">Remote Full-Stack Developer &amp; AI Automation Engineer</strong> partnering with startups and businesses across the <strong className="text-[#0A0A0A]">USA, Europe, UK, and Australia</strong>. My engineering work spans SaaS web applications, mobile platforms, desktop software, and custom <strong className="text-[#0A0A0A]">AI automation workflows</strong>.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="font-sans text-xs sm:text-base text-[#525252] leading-relaxed max-w-3xl"
            >
              From crafting seamless React / Next.js user experiences to building robust Python, Django, and Node.js APIs or orchestrating n8n AI agent workflows, I focus on performance, scalability, and clean architecture.
            </motion.p>

            {/* Stats Row */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-3 border-t border-[#E5E5E5]"
              variants={staggerContainer}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={statPop}
                  className="bg-white p-3 sm:p-4 rounded-xl text-center border border-[#E5E5E5] hover:border-[#0A0A0A]/30 transition-colors"
                  whileHover={{ scale: 1.04, y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16 }}
                >
                  <p className="font-heading font-extrabold text-xl sm:text-3xl text-[#0A0A0A]">
                    {stat.value}
                  </p>
                  <p className="font-mono text-[9px] sm:text-[10px] text-[#737373] uppercase tracking-wider font-medium mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Core Tech Stack Badges */}
        <motion.div
          className="space-y-6 sm:space-y-8"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTriggerEager}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E5E5E5] pb-3 gap-2">
            <div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0A0A0A]">
                Core Technical Skills &amp; Stack
              </h3>
              <p className="font-sans text-xs text-[#737373] mt-0.5">
                Technologies and frameworks used in production applications
              </p>
            </div>
            <span className="font-mono text-[11px] sm:text-xs text-[#0A0A0A] font-semibold uppercase tracking-wider bg-white px-3 py-1 rounded-lg border border-[#E5E5E5] self-start sm:self-auto">
              16+ Core Techs
            </span>
          </div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xwide:grid-cols-6 uwide:grid-cols-8 gap-2.5 sm:gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollTriggerEager}
          >
            {skillBadges.map((badge, idx) => (
              <motion.div
                key={idx}
                variants={badgePop}
                className="flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-3.5 rounded-xl bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] shadow-sm transition-colors duration-200 group cursor-default"
                whileHover={{ scale: 1.04, y: -2 }}
                transition={{ type: "spring", stiffness: 350, damping: 18 }}
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center shrink-0 text-base sm:text-lg text-[#0A0A0A]">
                  {badge.icon.startsWith("devicon-") ? (
                    <i className={`${badge.icon} text-[#0A0A0A]`} />
                  ) : (
                    <span className="font-mono text-xs text-[#0A0A0A] font-bold">✦</span>
                  )}
                </div>
                <span className="font-heading font-bold text-xs sm:text-sm text-[#0A0A0A] truncate">
                  {badge.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Category Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-4 sm:pt-6"
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={scrollTriggerEager}
          >
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-white p-5 sm:p-7 rounded-2xl flex flex-col justify-between border border-[#E5E5E5] hover:border-[#0A0A0A]/30 shadow-sm"
                whileHover={{ y: -4, boxShadow: "0 16px 36px -12px rgba(0,0,0,0.08)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
                    <h4 className="font-heading font-bold text-lg sm:text-xl text-[#0A0A0A]">
                      {cat.title}
                    </h4>
                  </div>
                  <p className="font-sans text-xs text-[#525252] leading-relaxed mb-4 sm:mb-6">
                    {cat.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E5E5E5]">
                  {cat.tools.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-mono text-[10px] sm:text-xs px-2.5 py-0.5 sm:py-1 bg-[#FAFAFA] text-[#0A0A0A] border border-[#E5E5E5] rounded-md font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
