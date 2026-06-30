import { motion } from "framer-motion";
import { skills } from "./skillsData";

const Skills = () => {

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">My Skills</p>
          <h2 className="text-4xl md:text-6xl font-bold mt-3">Technologies I Work With</h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full" />
          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Modern frontend technologies used to build responsive, scalable and user-friendly web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-900/50 backdrop-blur-lg border border-slate-800 rounded-3xl p-8 flex flex-col items-center gap-4 hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all duration-300"
              >
                <motion.div
                  whileHover={{ y: -15, scale: 1.05, rotateX: 10, rotateY: 10 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group relative bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 flex flex-col items-center gap-4 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-300"
                >
                  {/* inner glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

                  {/* floating icon */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transform: "translateZ(40px)" }}
                  >
                    <Icon className="text-5xl text-cyan-400" />
                  </motion.div>
                </motion.div>

                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;