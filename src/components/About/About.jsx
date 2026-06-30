import { useRef } from "react";
import aboutImg from "../../assets/images/about-portfolio.png";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaCode, FaLaptopCode, FaReact, FaProjectDiagram } from "react-icons/fa";



const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ── Data ──────────────────────────────────────────────────────────────────────
const stats = [
  { icon: <FaLaptopCode />,    value: "1+",    label: "Years Experience"   },
  { icon: <FaProjectDiagram />,value: "5+",   label: "Projects Completed" },
  { icon: <FaReact />,         value: "React", label: "Specialist"         },
  { icon: <FaCode />,          value: "100%",  label: "Passion for Code"   },
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "Tailwind CSS",
  "React.js", "Bootstrap", "Redux Toolkit", "GSAP",
];
const About = () => {
  const headRef  = useRef(null);
  const leftRef  = useRef(null);
  const rightRef = useRef(null);
  const headIn  = useInView(headRef,  { once: true, margin: "-80px" });
  const leftIn  = useInView(leftRef,  { once: true, margin: "-80px" });
  const rightIn = useInView(rightRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden">

      {/* ambient glows */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div ref={headRef} className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.4em] uppercase text-cyan-400 mb-4"
          >
            Get to know me
          </motion.p>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={headIn ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl font-extrabold"
            >
              Turning Ideas Into
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                {" "}Digital Reality
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={headIn ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mt-6 rounded-full origin-left"
          />
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT — image */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -60 }}
            animate={leftIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/10 blur-3xl rounded-3xl scale-95" />
              <div className="absolute inset-[-20px] rounded-3xl border border-dashed border-cyan-500/15 animate-[spin_30s_linear_infinite]" />

              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
                <img
                  src={aboutImg}
                  alt="Hafiz Usama"
                  className="w-full transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-5 right-5 bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-2xl px-6 py-4 shadow-xl"
                style={{ transform: "translateZ(30px)" }}
              >
                <h4 className="text-3xl font-extrabold text-cyan-400">1+</h4>
                <p className="text-slate-400 text-sm mt-0.5">Years Experience</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-5 left-5 bg-slate-900/90 backdrop-blur-md border border-purple-500/30 rounded-xl px-4 py-2 shadow-xl"
                style={{ transform: "translateZ(30px)" }}
              >
                <p className="text-[11px] text-slate-400 uppercase tracking-widest">Currently at</p>
                <p className="text-purple-400 font-bold text-sm">NxGen Tech</p>
              </motion.div>
            </TiltCard>
          </motion.div>

          {/* RIGHT — content */}
          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 60 }}
            animate={rightIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
              Frontend Developer passionate about{" "}
              <span className="text-cyan-400">building modern web experiences.</span>
            </h3>

            <div className="space-y-4 text-slate-400 leading-relaxed mb-6">
              <p>
                I'm <span className="text-white font-semibold">Hafiz Usama</span>, a Frontend
                Developer with 1+ year of experience at{" "}
                <span className="text-cyan-400 font-medium">NxGen Tech, Jhang</span> — creating
                responsive, scalable, and user-focused web applications.
              </p>
              <p>
                My expertise spans React.js, Redux Toolkit, Tailwind CSS, JavaScript, Bootstrap,
                GSAP animations, and Git-based version control workflows.
              </p>
              <p>
                I transform complex ideas into clean, efficient, and visually appealing digital
                products — always performance-first, always pixel-perfect.
              </p>
            </div>

            {/* skill pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {skills.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={rightIn ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="relative px-4 py-2 rounded-full text-sm text-cyan-400 border border-cyan-500/20 bg-slate-900 overflow-hidden group cursor-default hover:border-cyan-400/50 transition-colors duration-300"
                >
                  <span className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative">{s}</span>
                </motion.span>
              ))}
            </div>

            {/* stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={rightIn ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative rounded-2xl border border-slate-800 bg-slate-900/70 p-5 overflow-hidden group cursor-default transition-colors duration-300 hover:border-cyan-500/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="text-cyan-400 text-2xl mb-3">{item.icon}</div>
                  <h4 className="text-2xl font-extrabold text-white">{item.value}</h4>
                  <p className="text-slate-500 text-sm mt-1 uppercase tracking-wider">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;