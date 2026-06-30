import { useRef } from "react";
import HeroCanvas from "./HeroCanvas";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";
import { motion, useMotionValue, useSpring } from "framer-motion";

// ── Magnetic Button ───────────────────────────────────────────────────────────
const MagneticButton = ({ children, className, onClick }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 150, damping: 15, mass: 0.2 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

// ── Split Text ────────────────────────────────────────────────────────────────
const letterContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.2 } },
};

const letter = {
  hidden: { y: "110%", rotate: 6 },
  visible: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const SplitText = ({ text, className }) => (
  <motion.span
    aria-label={text}
    variants={letterContainer}
    initial="hidden"
    animate="visible"
    className={`inline-flex overflow-hidden ${className || ""}`}
  >
    {text.split("").map((char, i) => (
      <span key={i} className="overflow-hidden inline-block">
        <motion.span variants={letter} className="inline-block">
          {char === " " ? "\u00A0" : char}
        </motion.span>
      </span>
    ))}
  </motion.span>
);

// ── Hero ──────────────────────────────────────────────────────────────────────
const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* ambient blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

      {/* grain texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
      />

      {/* editorial side label */}
      <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
        <span className="w-px h-16 bg-gradient-to-b from-transparent to-cyan-500/60" />
        <span className="[writing-mode:vertical-rl] text-xs tracking-[0.3em] text-slate-500 uppercase">
          Available for work
        </span>
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-2 text-cyan-400 text-lg mb-3 font-medium"
            >
              <span className="inline-block animate-[wave_1.8s_ease-in-out_infinite]">👋</span>
              Hello, I'm
            </motion.p>

            <h1 className="text-5xl md:text-7xl xl:text-8xl font-extrabold leading-[1.05] tracking-tight">
              <SplitText text="Hafiz" className="text-white" />
              <br />
              <SplitText
                text="Usama"
                className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
              />
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-5 h-16"
            >
              <TypeAnimation
                sequence={[
                  "Frontend Developer", 3000,
                  "React.js Developer", 3000,
                  "Redux Toolkit Developer", 3000,
                  "UI/UX Focused Developer", 3000,
                ]}
                speed={120}
                deletionSpeed={150}
                repeat={Infinity}
                className="text-cyan-400 text-2xl md:text-4xl font-bold"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
              className="text-slate-400 text-lg leading-relaxed max-w-xl mt-6"
            >
              Frontend Developer with 1+ years of experience building responsive,
              scalable and modern web applications using React.js, Redux Toolkit,
              Tailwind CSS and modern JavaScript.
            </motion.p>

       

          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 80, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center"
          >
            <div className="relative overflow-hidden md:overflow-visible">
              <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full" />
              <div className="absolute inset-[-30px] rounded-full border border-dashed border-cyan-500/20 animate-[spin_24s_linear_infinite]" />

              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full border border-cyan-500/30 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center"
              >
                <div className="w-[350px] h-[350px] md:w-[500px] md:h-[500px]">
                  <HeroCanvas />
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] tracking-[0.3em] text-slate-500 uppercase">Scroll</span>
        <span className="w-px h-10 bg-gradient-to-b from-cyan-400 to-transparent relative overflow-hidden">
          <motion.span
            className="absolute top-0 left-0 w-full h-3 bg-cyan-400"
            animate={{ y: [0, 28, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>

      <style>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          20%  { transform: rotate(14deg);  }
          40%  { transform: rotate(-8deg);  }
          60%  { transform: rotate(14deg);  }
          80%  { transform: rotate(0deg);   }
        }
      `}</style>
    </section>
  );
};

export default Hero;