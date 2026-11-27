import {
  Store,
  ShieldCheck,
  ShoppingCart,
  LayoutDashboard,
  BadgeCheck,
  Phone,
  Globe,
  Calendar,
  MapPin,
  User,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { sectionVariants, fadeInUp, scrollTrigger } from "../lib/animations";

const Freelance = () => {
  const projects = [
    {
      title: "SA Traders",
      subtitle: "Fully Customized E-Commerce Store + Admin Panel",
      badge: "Delivered",
      clientBadge: "Freelance Client",
      description:
        "End-to-end e-commerce platform with a custom admin panel — product management, order verification, checkout, and a branded responsive storefront.",
      image: "/assets/satraders.png",
      liveUrl: "https://www.sa-traders.com/",
      features: [
        { icon: LayoutDashboard, label: "Admin Panel" },
        { icon: ShoppingCart, label: "Custom Checkout" },
        { icon: ShieldCheck, label: "Order Verification" },
        { icon: Store, label: "Custom Storefront" },
      ],
      tags: [
        "React",
        "Node.js",
        "MongoDB",
        "Admin Dashboard",
        "Responsive Design",
      ],
      verification: {
        owner: "Shahid Mehmood",
        year: "Aug 2026 – Present",
        phone: "+92 301 8654311",
        location: "Pakistan",
      },
    },
  ];

  return (
    <section
      id="freelance"
      className="py-16 sm:py-24 bg-white border-t border-[#E5E5E5]"
    >
      <div className="max-w-5xl wide:max-w-6xl xwide:max-w-7xl uwide:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-start gap-2.5 mb-8 sm:mb-12"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
            <span className="font-mono text-[11px] sm:text-xs font-medium text-[#0A0A0A] uppercase tracking-wider">
              Freelance · Since 2023
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] tracking-tight">
            FREELANCE PROJECTS
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#525252] max-w-lg leading-relaxed">
            Real products, delivered for real clients — here is a featured
            client build.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-5">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="rounded-2xl border border-[#E5E5E5] hover:border-[#0A0A0A]/30 bg-white overflow-hidden shadow-sm transition-all duration-200"
              initial="hidden"
              whileInView="visible"
              viewport={scrollTrigger}
              variants={fadeInUp}
              whileHover={{ y: -4, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            >
              {/* Browser bar */}
              <div className="bg-[#FAFAFA] px-4 py-2.5 border-b border-[#E5E5E5] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
                    <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
                    <span className="w-2 h-2 rounded-full bg-[#D4D4D4]" />
                  </div>
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#737373]">
                    freelance/{project.title.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0A0A0A] text-white uppercase tracking-wider">
                  <BadgeCheck size={11} /> {project.badge}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col md:flex-row">
                {/* Screenshot */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative md:w-[380px] lg:w-[440px] shrink-0 bg-[#0A0A0A] overflow-hidden group flex items-center justify-center"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — live store screenshot`}
                    loading="lazy"
                    className="w-full h-auto md:h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute bottom-3 right-3 bg-white text-[#0A0A0A] text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 shadow">
                    <ExternalLink size={10} /> View Live
                  </span>
                </a>

                {/* Details */}
                <div className="flex-1 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0A0A0A]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[9px] px-2.5 py-0.5 rounded bg-[#F5F5F5] text-[#0A0A0A] border border-[#E5E5E5] uppercase tracking-wider font-semibold whitespace-nowrap mt-0.5">
                      {project.clientBadge}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#525252] mb-3">
                    {project.subtitle}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-[#525252] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Feature chips */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.map((f, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#0A0A0A] bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-1"
                      >
                        <f.icon size={12} className="text-[#0A0A0A] shrink-0" />
                        {f.label}
                      </span>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4 pb-4 border-b border-[#E5E5E5]">
                    {project.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[10px] px-2.5 py-0.5 bg-[#F5F5F5] text-[#171717] border border-[#E5E5E5] rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0A0A0A] hover:bg-[#262626] text-white font-mono text-[11px] uppercase tracking-wider font-medium rounded-lg shadow-sm transition-colors no-underline"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Globe size={12} /> Visit Live Store ↗
                    </motion.a>
                    <motion.a
                      href={`tel:${project.verification.phone.replace(/\s/g, "")}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#F5F5F5] text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] font-mono text-[11px] uppercase tracking-wider font-medium rounded-lg transition-colors no-underline"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Phone size={12} /> Contact Owner
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Verification footer */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 bg-[#FAFAFA] border-t border-[#E5E5E5] px-4 py-2.5 text-[10px] sm:text-[11px]">
                <span className="inline-flex items-center gap-1 font-mono font-bold text-[#0A0A0A] uppercase tracking-wider">
                  <BadgeCheck size={11} /> Verified Client
                </span>
                <span className="inline-flex items-center gap-1 text-[#737373]">
                  <User size={11} />
                  <span className="font-sans font-semibold text-[#0A0A0A]">
                    {project.verification.owner}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-[#737373]">
                  <Calendar size={11} />
                  <span className="font-sans font-semibold text-[#0A0A0A]">
                    {project.verification.year}
                  </span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[#737373]">
                  <MapPin size={11} />
                  <span className="font-sans font-semibold text-[#0A0A0A]">
                    {project.verification.location}
                  </span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-10 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0A0A0A] hover:bg-[#262626] text-white font-mono text-xs uppercase tracking-wider font-medium rounded-full shadow-md transition-colors no-underline"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Start a Freelance Project <ArrowRight size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Freelance;
