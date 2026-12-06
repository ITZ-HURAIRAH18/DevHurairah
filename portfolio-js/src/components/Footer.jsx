import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="bg-[#0A0A0A] text-white pt-10 pb-16 sm:py-10 border-t border-white/10 relative z-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-7xl wide:max-w-[1440px] xwide:max-w-[1840px] uwide:max-w-[2100px] mx-auto px-6 lg:px-12 flex flex-col gap-6">
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <motion.img
              src="/picture.png"
              alt="Muhammad Abu Hurairah — Remote Full-Stack Developer & AI Automation Engineer"
              className="w-11 h-11 rounded-full object-cover border border-white/30 shadow-md shrink-0"
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            />
            <div className="flex flex-col items-start text-left">
              <a
                href="#home"
                className="font-heading font-extrabold text-xl tracking-tight text-white no-underline"
              >
                ABU HURAIRAH
              </a>
              <p className="font-mono text-xs text-white/50 tracking-wider">
                abuhurairah.engineer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {[
              { label: "GitHub", href: "https://github.com/itz-hurairah18" },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/muhammad-abu-hurairah-988ba1303/",
              },
              { label: "WhatsApp", href: "https://wa.me/923116085400" },
              { label: "Email", href: "mailto:abuhurx@gmail.com" },
            ].map((link, i) => (
              <span key={link.label} className="inline-flex items-center gap-3 sm:gap-5">
                <motion.a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-white/75 hover:text-white transition-colors uppercase tracking-wider no-underline"
                  whileHover={{ y: -2 }}
                >
                  {link.label} ↗
                </motion.a>
                {i < 3 && <span className="text-white/25 text-xs">•</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-mono text-[11px] text-white/45">
          <p>© {currentYear} Abu Hurairah. All rights reserved.</p>
          <p>Designed &amp; Built with precision</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
