import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  sectionVariants,
  staggerContainer,
  fadeInLeft,
  fadeInRight,
  scrollTrigger,
} from "../lib/animations";

const Contact = ({ prefilledScope }) => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    whatsapp: "",
    subject: "",
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const formLoadedAt = useRef(Date.now());

  useEffect(() => {
    if (prefilledScope) {
      setFormState((prev) => ({
        ...prev,
        subject: `Project Build: ${prefilledScope}`,
        message:
          prev.message ||
          `Hi Abu Hurairah, I'd like to build a project combining: ${prefilledScope}.`,
      }));
    }
  }, [prefilledScope]);

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage("");

    try {
      const payload = {
        ...formState,
        website: "",
        timestamp: formLoadedAt.current,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      setSubmitStatus("success");
      setStatusMessage(
        data.message ||
          "Message sent successfully! Thank you for reaching out. I'll get back to you soon."
      );
      setFormState({ name: "", email: "", whatsapp: "", subject: "", message: "", website: "" });
      formLoadedAt.current = Date.now();
    } catch (error) {
      console.error("Contact Form Error:", error);
      setSubmitStatus("error");
      setStatusMessage(
        error.message || "Something went wrong while sending your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white border-t border-[#E5E5E5]">
      <div className="max-w-7xl wide:max-w-[1440px] xwide:max-w-[1840px] uwide:max-w-[2100px] mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-start gap-3 mb-14"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollTrigger}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
            <span className="font-mono text-xs font-medium text-[#0A0A0A] uppercase tracking-wider">
              Get In Touch
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] tracking-tight">
            LET&apos;S BUILD SOMETHING EXTRAORDINARY
          </h2>
          <div className="w-20 h-1 bg-[#0A0A0A] rounded-full mt-1" />
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={scrollTrigger}
          >
            <motion.div variants={fadeInLeft} className="space-y-4">
              <h3 className="font-heading font-bold text-2xl text-[#0A0A0A]">
                Have a vision or project in mind?
              </h3>
              <p className="font-sans text-base text-[#525252] leading-relaxed">
                Whether you need a full-stack web application, mobile software, or intelligent AI automation pipelines — I am ready to collaborate.
              </p>
            </motion.div>

            {/* Direct Contact Details */}
            <motion.div variants={fadeInLeft} className="space-y-4 pt-4 border-t border-[#E5E5E5]">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#0A0A0A] text-white flex items-center justify-center font-mono text-xs font-bold">
                  @
                </span>
                <div>
                  <p className="font-mono text-[10px] text-[#737373] uppercase tracking-wider">
                    Direct Email
                  </p>
                  <a
                    href="mailto:abuhurx@gmail.com"
                    className="font-sans font-semibold text-base text-[#0A0A0A] hover:underline"
                  >
                    abuhurx@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] text-[#0A0A0A] flex items-center justify-center font-mono text-xs font-bold">
                  ✦
                </span>
                <div>
                  <p className="font-mono text-[10px] text-[#737373] uppercase tracking-wider">
                    Remote Availability
                  </p>
                  <p className="font-sans font-semibold text-base text-[#0A0A0A]">
                    USA · Europe · UK · Australia (UTC+5 · Flexible Overlap)
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Social Link Buttons */}
            <motion.div variants={fadeInLeft} className="pt-4 border-t border-[#E5E5E5] space-y-3">
              <p className="font-mono text-xs text-[#737373] uppercase tracking-wider font-medium">
                Social Networks
              </p>
              <div className="flex flex-wrap gap-3">
                <motion.a
                  href="https://github.com/itz-hurairah18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#0A0A0A] text-[#0A0A0A] font-mono text-xs uppercase tracking-wider font-medium no-underline transition-colors"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  GitHub ↗
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/muhammad-abu-hurairah-988ba1303/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#0A0A0A] text-[#0A0A0A] font-mono text-xs uppercase tracking-wider font-medium no-underline transition-colors"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  LinkedIn ↗
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            className="lg:col-span-7 xwide:max-w-[860px] xwide:ml-auto"
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={scrollTrigger}
          >
            <div className="bg-[#FAFAFA] p-6 sm:p-10 rounded-2xl border border-[#E5E5E5] shadow-sm">
              <h3 className="font-heading font-bold text-2xl text-[#0A0A0A] mb-2">
                Send a Message
              </h3>
              <p className="font-sans text-xs text-[#737373] mb-8">
                Fill out the form below and I will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-5000px",
                    top: "-5000px",
                    width: 1,
                    height: 1,
                    overflow: "hidden",
                    opacity: 0,
                    pointerEvents: "none",
                  }}
                >
                  <label htmlFor="website">Leave this empty</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    autoComplete="off"
                    tabIndex={-1}
                    value={formState.website}
                    onChange={handleChange}
                  />
                </div>
                <input type="hidden" name="timestamp" value={formLoadedAt.current} />

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#0A0A0A] font-medium mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-3.5 bg-white border border-[#E5E5E5] rounded-xl font-sans text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all placeholder-[#A3A3A3]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#0A0A0A] font-medium mb-2">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    required
                    className="w-full px-4 py-3.5 bg-white border border-[#E5E5E5] rounded-xl font-sans text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all placeholder-[#A3A3A3]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#0A0A0A] font-medium mb-2">
                    WhatsApp Number <span className="text-[#737373] normal-case">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formState.whatsapp}
                    onChange={handleChange}
                    placeholder="+92 300 0000000"
                    className="w-full px-4 py-3.5 bg-white border border-[#E5E5E5] rounded-xl font-sans text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all placeholder-[#A3A3A3]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#0A0A0A] font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry, Collaboration, etc."
                    required
                    className="w-full px-4 py-3.5 bg-white border border-[#E5E5E5] rounded-xl font-sans text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all placeholder-[#A3A3A3]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#0A0A0A] font-medium mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project details, timeline, or scope..."
                    required
                    className="w-full px-4 py-3.5 bg-white border border-[#E5E5E5] rounded-xl font-sans text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all placeholder-[#A3A3A3] resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#0A0A0A] hover:bg-[#262626] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-xl shadow-md transition-colors disabled:opacity-50 cursor-pointer border-0"
                  whileHover={{ scale: 1.01, y: -1 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Message...
                    </span>
                  ) : (
                    "Send Message ↗"
                  )}
                </motion.button>

                <AnimatePresence mode="wait">
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-[#F5F5F5] border border-[#0A0A0A] rounded-xl text-[#0A0A0A] font-mono text-xs font-semibold text-center"
                    >
                      {statusMessage}
                    </motion.div>
                  )}
                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 font-mono text-xs font-semibold text-center"
                    >
                      {statusMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
