import { useEffect, useState } from "react";

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 400);
          }, 150);
          return 100;
        }
        return prev + 6;
      });
    }, 24);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-[#0A0A0A] flex flex-col items-center justify-between p-8 sm:p-12 transition-opacity duration-300 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Header Label */}
      <div className="w-full flex items-center justify-between text-white/50 font-mono text-xs uppercase tracking-widest pt-2">
        <span>ABU HURAIRAH</span>
        <span>PORTFOLIO</span>
      </div>

      {/* Center Branding & Progress */}
      <div className="flex flex-col items-center justify-center text-center space-y-6 my-auto">
        <div className="space-y-2">
          <p className="font-mono text-xs text-white/50 uppercase tracking-widest">
            Software &amp; AI Systems Engineer
          </p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
            ABU HURAIRAH
          </h1>
        </div>

        {/* Progress Bar & Percentage Counter */}
        <div className="w-64 sm:w-80 space-y-3 pt-4">
          <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden relative">
            <div
              className="h-full bg-white transition-all duration-75 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-white/60">
            <span>LOADING</span>
            <span className="font-bold text-white">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="w-full text-center font-mono text-[10px] text-white/35 uppercase tracking-widest pb-2">
        FULL-STACK · AI AGENTS · AUTOMATION
      </div>
    </div>
  );
};

export default Preloader;
