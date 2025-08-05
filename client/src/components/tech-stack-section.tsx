import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SiReact, SiJavascript, SiPython, SiNodedotjs, SiDjango, SiPostgresql, SiGit, SiDocker } from "react-icons/si";

const technologies = [
  {
    name: "React",
    description: "Frontend Framework",
    icon: SiReact,
    color: "text-cyan-500",
  },
  {
    name: "JavaScript",
    description: "Programming Language",
    icon: SiJavascript,
    color: "text-yellow-500",
  },
  {
    name: "Python",
    description: "Backend Language",
    icon: SiPython,
    color: "text-blue-500",
  },
  {
    name: "Node.js",
    description: "Runtime Environment",
    icon: SiNodedotjs,
    color: "text-green-500",
  },
  {
    name: "Django",
    description: "Python Framework",
    icon: SiDjango,
    color: "text-green-600",
  },
  {
    name: "PostgreSQL",
    description: "Database",
    icon: SiPostgresql,
    color: "text-blue-600",
  },
  {
    name: "Git",
    description: "Version Control",
    icon: SiGit,
    color: "text-orange-500",
  },
  {
    name: "Docker",
    description: "Containerization",
    icon: SiDocker,
    color: "text-blue-400",
  },
];

export function TechStackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech-stack" className="py-20 bg-black-olive">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-robin-egg-blue mb-6">Tech Stack</h2>
          <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-lg text-robin-egg-blue max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group bg-robin-egg-blue p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="mb-4"
                >
                  <tech.icon className={`text-4xl mx-auto ${tech.color}`} />
                </motion.div>
                <h3 className="text-lg font-semibold text-black-olive mb-2">{tech.name}</h3>
                <p className="text-sm text-black-olive">{tech.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
