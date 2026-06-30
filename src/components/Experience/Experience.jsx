import { useState, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { FaReact, FaCode, FaLaptopCode, FaBriefcase } from "react-icons/fa";

/* ── Animated Counter ─────────────────────────────────────────────────────── */
const Counter = ({ to, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 });
  const [display, setDisplay] = useState("0");

  useEffect(() => { if (inView) motionValue.set(to); }, [inView, motionValue, to]);
  useEffect(() => spring.on("change", (v) => setDisplay(v.toFixed(decimals))), [spring, decimals]);

  return <span ref={ref}>{display}{suffix}</span>;
};

/* ── Data ─────────────────────────────────────────────────────────────────── */
const milestones = [
  {
    year: "Jul 2024",
    role: "Frontend Intern",
    org: "NxGen Tech — Jhang",
    detail: "Started professional journey as a Frontend Intern, working with React.js and modern frontend development practices.",
    tech: ["React.js", "JavaScript", "Bootstrap"],
  },
  {
    year: "Jan 2025",
    role: "Frontend Developer",
    org: "NxGen Tech — Jhang",
    detail: "Built responsive interfaces, integrated REST APIs and contributed to multiple production-level projects.",
    tech: ["React.js", "REST APIs", "Tailwind CSS"],
  },
  {
    year: "Dec 2025",
    role: "Associate Frontend Developer",
    org: "NxGen Tech — Jhang",
    detail: "Promoted after consistently delivering modern UI solutions, frontend optimisations and scalable architecture.",
    tech: ["React.js", "Tailwind CSS", "Frontend Architecture"],
  },
];

const strengths = [
  { icon: FaReact,     title: "React.js",       desc: "Component-based UI & Hooks" },
  { icon: FaCode,      title: "API Integration", desc: "REST APIs & async patterns"  },
  { icon: FaLaptopCode,title: "Responsive UI",   desc: "Mobile-first, pixel-perfect" },
];

/* ── Component ────────────────────────────────────────────────────────────── */
const Experience = () => {
  const headRef  = useRef(null);
  const statsRef = useRef(null);
  const headIn   = useInView(headRef,  { once: true, margin: "-60px" });
  const statsIn  = useInView(statsRef, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="relative py-32  overflow-hidden">

      {/* ambient glows */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Heading ── */}
        <div ref={headRef} className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.4em] uppercase text-cyan-400 mb-4"
          >
            Professional Experience
          </motion.p>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={headIn ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl font-extrabold"
            >
              Growth{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Journey
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={headIn ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mt-6 mb-6 rounded-full origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-slate-400 max-w-xl mx-auto leading-relaxed"
          >
            From Frontend Intern to Associate Frontend Developer — building modern
            web applications and solving real-world problems at NxGen Tech.
          </motion.p>
        </div>

        {/* ── Timeline ── */}
        <div className="relative max-w-5xl mx-auto">

          {/* center line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 -translate-x-1/2" />

          {milestones.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex items-center mb-16 ${isLeft ? "md:justify-start" : "md:justify-end"}`}
              >
                {/* glow dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                    className="w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] ring-4 ring-cyan-400/20"
                  />
                </div>

                {/* year label on opposite side */}
                <div className={`hidden md:flex absolute left-1/2 ${isLeft ? "translate-x-8" : "-translate-x-32"} top-1/2 -translate-y-1/2`}>
                  <span className="text-xs tracking-[0.25em] text-slate-500 uppercase whitespace-nowrap">
                    {item.year}
                  </span>
                </div>

                {/* card */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group w-full md:w-[44%] rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-7 hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(34,211,238,0.08)] transition-colors duration-500 overflow-hidden relative"
                >
                  {/* inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex items-start gap-4 mb-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 group-hover:border-cyan-400/40 transition-colors duration-300">
                      <FaBriefcase className="text-cyan-400 text-lg" />
                    </div>
                    <div>
                      <p className="text-cyan-400 text-xs tracking-widest uppercase mb-0.5">{item.year}</p>
                      <h3 className="text-xl font-bold leading-tight group-hover:text-cyan-300 transition-colors duration-300">{item.role}</h3>
                      <p className="text-slate-500 text-sm">{item.org}</p>
                    </div>
                  </div>

                  <p className="text-slate-400 leading-relaxed text-sm mb-5 relative z-10">
                    {item.detail}
                  </p>

                  <div className="flex flex-wrap gap-2 relative z-10">
                    {item.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-xs hover:border-cyan-500/50 transition-colors duration-200">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* bottom shine */}
                  {/* <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" /> */}
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Stats + Strengths ── */}
        <div ref={statsRef} className="grid md:grid-cols-2 gap-8 mt-24">

          {/* counters */}
          <div className="grid grid-cols-2 gap-5">
            {[
              { to: 1.5, decimals: 1, suffix: "+", label: "Years Experience" },
              { to: 5,  decimals: 0, suffix: "+", label: "Projects Completed" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={statsIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-5xl font-extrabold text-cyan-400 relative z-10">
                  <Counter to={s.to} decimals={s.decimals} suffix={s.suffix} />
                </h3>
                <p className="mt-3 text-slate-500 text-sm uppercase tracking-wider relative z-10">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* strengths */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={statsIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-8"
          >
            <p className="text-xs tracking-[0.35em] uppercase text-cyan-400 mb-6">Core Strengths</p>

            <div className="space-y-3">
              {strengths.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={statsIn ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex items-center gap-4 bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 hover:border-cyan-500/30 hover:bg-slate-800 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 group-hover:border-cyan-400/40 transition-colors duration-300">
                      <Icon className="text-cyan-400 text-lg" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <p className="text-slate-500 text-xs">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Experience;