import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";

const CAPABILITIES = [
  {
    id: "fullstack",
    name: "Full-Stack Web",
    short: "Web App",
    tag: "React · Next.js · Node",
  },
  {
    id: "ai",
    name: "AI & n8n Agents",
    short: "AI Agent",
    tag: "n8n · LangGraph · RAG",
  },
  {
    id: "ecommerce",
    name: "Custom Store",
    short: "E-Commerce",
    tag: "Admin · Checkout · Auth",
  },
  {
    id: "api",
    name: "API & Data",
    short: "Backend",
    tag: "FastAPI · Django · SQL",
  },
  {
    id: "desktop",
    name: "Desktop / Mobile",
    short: "Cross-Plat",
    tag: "Electron · React Native",
  },
];

const ScopeBuilder = ({ activePillarIndex, onStartProject }) => {
  const [slots, setSlots] = useState([null, null, null]);
  const [glowPulse, setGlowPulse] = useState(false);
  const [userTouched, setUserTouched] = useState(false);
  const [submittedFlash, setSubmittedFlash] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userTouched) {
            const c0 = CAPABILITIES[activePillarIndex % CAPABILITIES.length];
            const c1 = CAPABILITIES[(activePillarIndex + 1) % CAPABILITIES.length];
            const c2 = CAPABILITIES[(activePillarIndex + 2) % CAPABILITIES.length];
            setTimeout(() => !userTouched && setSlots((s) => (s[0] ? s : [c0, s[1], s[2]])), 180);
            setTimeout(() => !userTouched && setSlots((s) => (s[1] ? s : [s[0], c1, s[2]])), 320);
            setTimeout(() => !userTouched && setSlots((s) => (s[2] ? s : [s[0], s[1], c2])), 460);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [activePillarIndex, userTouched]);

  const pulseGlow = () => {
    setGlowPulse(true);
    setTimeout(() => setGlowPulse(false), 500);
  };

  const addCapability = (cap) => {
    setUserTouched(true);
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    const next = [...slots];
    next[emptyIdx] = cap;
    setSlots(next);
    pulseGlow();
  };

  const removeSlot = (idx) => {
    setUserTouched(true);
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
  };

  const filledCount = slots.filter(Boolean).length;
  const remaining = 3 - filledCount;

  const handleLaunch = () => {
    if (remaining > 0) return;
    const pickedNames = slots.map((s) => s.name).join(" + ");
    setSubmittedFlash(true);
    onStartProject?.(pickedNames);
    setTimeout(() => {
      setSubmittedFlash(false);
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  };

  return (
    <section
      id="range"
      ref={sectionRef}
      className="relative bg-[#0A0A0A] text-white overflow-hidden py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-t border-white/10"
    >
      <div className="max-w-7xl wide:max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left: Headline + Thumbnails + Launch CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/15 rounded-full">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/80">
              Interactive Scope Builder
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white leading-[0.95] tracking-tight">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 0.8, 0.24, 1] }}
              >
                BUILD YOUR
              </motion.span>
            </span>
            <span className="block overflow-hidden mt-1.5">
              <motion.span
                className="flex items-center gap-3 flex-wrap"
                initial={{ y: "105%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 0.8, 0.24, 1] }}
              >
                <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white text-[#0A0A0A] text-3xl sm:text-4xl font-extrabold">
                  3
                </span>
                <span>STACK &amp; SHIP FAST</span>
              </motion.span>
            </span>
          </h2>

          <p className="font-mono text-xs sm:text-sm text-white/65 max-w-md leading-relaxed">
            Pick any 3 engineering modules below to configure your custom build — then jump straight to the brief.
          </p>

          {/* 5 Capability Thumbnails */}
          <div className="grid grid-cols-5 gap-2 sm:gap-3.5 pt-2">
            {CAPABILITIES.map((cap) => {
              const count = slots.filter((s) => s?.id === cap.id).length;
              return (
                <button
                  key={cap.id}
                  onClick={() => addCapability(cap)}
                  className="group flex flex-col items-center gap-2 text-center cursor-pointer bg-transparent border-0 p-0"
                >
                  <div className="w-full aspect-square rounded-2xl bg-white hover:bg-[#F5F5F5] flex flex-col items-center justify-center p-2 transition-transform duration-200 group-hover:-translate-y-1 shadow-md">
                    <span className="font-heading font-extrabold text-[10px] sm:text-xs text-[#0A0A0A] leading-tight">
                      {cap.short}
                    </span>
                    <span className="font-mono text-[8px] sm:text-[9px] text-[#737373] mt-1 hidden sm:block">
                      + ADD
                    </span>
                  </div>
                  <span className="font-sans font-bold text-[9px] sm:text-[11px] uppercase tracking-wide text-white/85">
                    {cap.name}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full border flex items-center justify-center font-mono text-[10px] transition-colors ${
                      count > 0
                        ? "bg-white text-[#0A0A0A] border-white font-bold"
                        : "border-white/25 text-white/40"
                    }`}
                  >
                    {count === 0 ? "" : count === 1 ? <Check size={12} /> : count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Launch CTA Pill */}
          <div className="pt-2">
            <button
              onClick={handleLaunch}
              disabled={remaining > 0}
              className={`w-full sm:w-auto min-w-[270px] h-[50px] px-7 rounded-full font-mono text-xs uppercase tracking-wider font-semibold inline-flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer border-0 ${
                submittedFlash
                  ? "bg-white text-[#0A0A0A]"
                  : remaining > 0
                  ? "bg-white text-[#0A0A0A] opacity-35 cursor-not-allowed"
                  : "bg-white text-[#0A0A0A] hover:scale-[1.03] shadow-xl"
              }`}
            >
              {submittedFlash ? (
                <span>Scope Loaded into Brief ✓</span>
              ) : remaining > 0 ? (
                <span>Pick {remaining} more</span>
              ) : (
                <>
                  <span>Start This Build</span>
                  <span className="opacity-60">3 / 3</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Radial Glow + 3 Interactive Slots */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[420px]">
          <div
            className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full pointer-events-none transition-all duration-500"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 36%, transparent 70%)",
              opacity: glowPulse ? 0.55 : 1,
              transform: glowPulse ? "scale(0.96)" : "scale(1)",
            }}
          />

          <div className="relative w-full max-w-[440px] h-[340px] sm:h-[400px]">
            {[
              { left: "50%", top: "24%" },
              { left: "26%", top: "68%" },
              { left: "74%", top: "68%" },
            ].map((pos, idx) => {
              const item = slots[idx];
              return (
                <div
                  key={idx}
                  style={{ left: pos.left, top: pos.top }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-[125px] h-[160px] sm:w-[155px] sm:h-[195px] flex items-center justify-center"
                >
                  {item ? (
                    <motion.div
                      initial={{ y: -24, scale: 0.85, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, ease: [0.22, 0.8, 0.24, 1] }}
                      className="relative w-full h-full rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-2xl bg-white text-[#0A0A0A] border border-white/40"
                    >
                      <button
                        onClick={() => removeSlot(idx)}
                        aria-label={`Remove ${item.name}`}
                        className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#0A0A0A] text-white border-2 border-white flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                      >
                        <X size={13} />
                      </button>

                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#737373]">
                        MODULE 0{idx + 1}
                      </span>
                      <div>
                        <p className="font-heading font-extrabold text-sm sm:text-base text-[#0A0A0A] leading-tight">
                          {item.name}
                        </p>
                        <p className="font-mono text-[9px] sm:text-[10px] text-[#525252] mt-1">
                          {item.tag}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#171717] border border-white/30 flex items-center justify-center text-white/50 font-mono text-sm">
                      +
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScopeBuilder;
