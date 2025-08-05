import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code } from "lucide-react";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-black-olive-light">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-robin-egg-blue mb-6">About Me</h2>
          <div className="w-20 h-1 bg-white mx-auto"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-2 md:order-1"
          >
            <h3 className="text-2xl font-semibold text-robin-egg-blue mb-6">
              Building Digital Solutions That Matter
            </h3>
            <div className="space-y-4 text-white">
              <p>
                With over 5 years of experience in full-stack development, I specialize in creating robust, scalable web applications that solve real-world problems. My journey began with a Computer Science degree and evolved through hands-on experience with cutting-edge technologies.
              </p>
              <p>
                I'm passionate about clean code, user experience, and staying current with industry best practices. Whether it's architecting a complex backend system or crafting an intuitive frontend interface, I approach every project with attention to detail and a commitment to excellence.
              </p>
              <p>
                When I'm not coding, you'll find me contributing to open-source projects, writing technical articles, or exploring the latest developments in web technology.
              </p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 grid grid-cols-2 gap-6"
            >
              <div className="text-center p-4 bg-robin-egg-blue rounded-lg shadow-md">
                <div className="text-3xl font-bold text-black-olive mb-2">50+</div>
                <div className="text-sm text-black-olive">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-robin-egg-blue rounded-lg shadow-md">
                <div className="text-3xl font-bold text-black-olive mb-2">5+</div>
                <div className="text-sm text-black-olive">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
                alt="Alex Johnson - Full-Stack Developer"
                className="w-80 h-80 object-cover rounded-2xl shadow-2xl"
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-6 -right-6 w-20 h-20 bg-robin-egg-blue rounded-full flex items-center justify-center shadow-lg"
              >
                <Code className="text-white text-xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
