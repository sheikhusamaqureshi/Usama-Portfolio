import { useState, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import {
  FaEnvelope, FaPhone, FaLinkedin,
  FaGithub, FaDownload, FaPaperPlane,
} from "react-icons/fa";

// ── Magnetic Button (same as Hero) ───────────────────────────────────────────
const MagneticButton = ({ children, className, href, download, target, rel }) => {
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
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.a>
  );
};

const contactCards = [
  {
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=hafizusama.nxgentech@gmail.com",
    icon: FaEnvelope,
    label: "Gmail",
    value: "hafizusama.nxgentech@gmail.com",
    color: "cyan",
  },
  {
    href: "https://wa.me/923011744389",
    icon: FaPhone,
    label: "WhatsApp",
    value: "+92 301 1744389",
    color: "green",
  },
  {
    href: "https://www.linkedin.com/in/hafiz-usama-391658318",
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Connect with me",
    color: "blue",
  },
];

const colorMap = {
  cyan:  { border: "hover:border-cyan-500/40",  icon: "text-cyan-400",  glow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"  },
  green: { border: "hover:border-green-500/40", icon: "text-green-400", glow: "group-hover:shadow-[0_0_30px_rgba(74,222,128,0.1)]"  },
  blue:  { border: "hover:border-blue-500/40",  icon: "text-blue-400",  glow: "group-hover:shadow-[0_0_30px_rgba(96,165,250,0.1)]"  },
};

const Contact = () => {
  const headRef = useRef(null);
  const formRef = useRef(null);
  const headIn  = useInView(headRef, { once: true, margin: "-60px" });
  const formIn  = useInView(formRef, { once: true, margin: "-60px" });

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=hafizusama.nxgentech@gmail.com&su=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(`${formData.message}\n\nFrom: ${formData.email}`)}`;
    window.open(mailtoLink, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative w-full  text-white px-6 py-32 overflow-hidden">

      {/* ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">

        {/* ── Heading ── */}
        <div ref={headRef} className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.4em] uppercase text-cyan-400 mb-4"
          >
            Let's work together
          </motion.p>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={headIn ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl font-extrabold"
            >
              Get In{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Touch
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
            Feel free to contact me for freelance, projects or collaboration 🚀
          </motion.p>
        </div>

        {/* ── Contact Cards ── */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            const c = colorMap[card.color];
            return (
              <motion.a
                key={i}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={headIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-7 text-center overflow-hidden transition-all duration-300 ${c.border} ${c.glow}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-4 group-hover:border-opacity-60 transition-colors duration-300`}>
                  <Icon className={`text-2xl ${c.icon}`} />
                </div>
                <h3 className="font-bold text-white mb-1">{card.label}</h3>
                <p className="text-slate-400 text-sm break-all">{card.value}</p>
                <div className="absolute bottom-0 left-0 right-0  from-transparent via-current to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              </motion.a>
            );
          })}
        </div>

        {/* ── GitHub + Resume ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
        <MagneticButton
          href="/resume.pdf"
          download="Hafiz_Usama_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="relative flex items-center gap-2 px-7 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 transition-colors duration-300 shadow-lg shadow-cyan-500/30 font-medium text-black"
        >
          <FaDownload />
          Download Resume
        </MagneticButton>

          {/* border slide-fill — same as Hero View Projects */}
          <MagneticButton
            href="https://github.com/sheikhusamaqureshi"
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center gap-2 px-7 py-3 rounded-full border border-cyan-500/60 hover:border-cyan-400 overflow-hidden font-medium text-white"
          >
            <span className="absolute inset-0 bg-cyan-500/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            <FaGithub className="relative text-lg" />
            <span className="relative">GitHub</span>
          </MagneticButton>
        </motion.div>

        {/* ── Form ── */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={formIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-8 md:p-10 overflow-hidden"
        >
          {/* form inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-4 mb-4 relative z-10">
            {["name", "email"].map((field) => (
              <div key={field} className="relative">
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  placeholder={field === "name" ? "Your Name" : "Your Email"}
                  onChange={handleChange}
                  onFocus={() => setFocused(field)}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 outline-none transition-all duration-300 focus:border-cyan-500/60 focus:bg-slate-800"
                />
                <motion.div
                  // className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
                  animate={{ opacity: focused === field ? 1 : 0, scaleX: focused === field ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            ))}
          </div>

          <div className="relative z-10">
            <textarea
              name="message"
              placeholder="Your Message..."
              rows="5"
              onChange={handleChange}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 outline-none transition-all duration-300 focus:border-cyan-500/60 focus:bg-slate-800 resize-none"
            />
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
              animate={{ opacity: focused === "message" ? 1 : 0, scaleX: focused === "message" ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3.5 rounded-xl transition-colors duration-300 shadow-lg shadow-cyan-500/20 relative z-10"
          >
            <FaPaperPlane /> Send Message
          </motion.button>
        </motion.form>


      </div>
    </section>
  );
};

export default Contact;