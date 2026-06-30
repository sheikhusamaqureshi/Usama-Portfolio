import { projects } from "./projectsData";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section className="py-20 relative ">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-widest text-5xl font-bold  uppercase">
            Projects
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">

          {projects.map((project, index) => (
            <motion.div
              key={project.id}

              // entry animation
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}

              // 🔥 3D hover effect
              whileHover={{
                rotateX: 8,
                rotateY: -8,
                scale: 1.05,
              }}

              className="
                group relative rounded-3xl overflow-hidden
                bg-white/5 backdrop-blur-xl
                border border-white/10
                shadow-2xl
                perspective
              "
              style={{
                transformStyle: "preserve-3d",
              }}
            >

              {/* Glow layer */}
              <div className="
                absolute inset-0 opacity-0 group-hover:opacity-100
                bg-gradient-to-r from-cyan-500/20 to-purple-500/20
                blur-2xl transition duration-500
              " />

              {/* IMAGE */}
              <div className="overflow-hidden">
                <motion.img
                  src={project.image}
                  className="w-full h-52 object-cover"
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.6 }}
                />
              </div>

              {/* CONTENT */}
              <div className="p-6 relative z-10">

                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-300 transition">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* tech */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;