import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-black-olive-dark text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center"
        >
          <div className="mb-6 md:mb-0">
            <div className="text-2xl font-bold text-white mb-2">Alex Johnson</div>
            <div className="text-robin-egg-blue">Full-Stack Developer</div>
          </div>
          
          <div className="flex items-center space-x-6">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white hover:text-robin-egg-blue transition-colors duration-200 p-2"
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white hover:text-robin-egg-blue transition-colors duration-200 p-2"
            >
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white hover:text-robin-egg-blue transition-colors duration-200 p-2"
            >
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-white hover:text-robin-egg-blue transition-colors duration-200 p-2"
            >
              <a href="mailto:alex.johnson@example.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="border-t border-black-olive-light mt-8 pt-8 text-center text-robin-egg-blue"
        >
          <p>&copy; 2024 Alex Johnson. All rights reserved. | Built with React & Tailwind CSS</p>
        </motion.div>
      </div>
    </footer>
  );
}
