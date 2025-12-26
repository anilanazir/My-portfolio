import React from "react";
import { motion } from "framer-motion";

const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "React","Redux Toolkit","React Router"],
  Styling: ["Tailwind CSS", "Bootstrap", 'shadcn/ui'],
  Tools: ["Git","GitHub", "Vite"],
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.h2
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-semibold mb-8"
        >
          Skills
        </motion.h2>

        <div className="space-y-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                {category}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {items.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="card p-4 flex items-center justify-center"
                  >
                    <span className="font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
