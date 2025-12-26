import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="section">
      <div className="container text-center">
        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl font-bold leading-tight"
        >
          Hi — I’m <span style={{ color: "var(--accent)" }}>Anila</span>, a
          Frontend Developer.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-gray-300 max-w-2xl mx-auto"
        >
          Focused on building fast, accessible, and scalable web applications
          using React, Redux, and modern UI tools.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex gap-3 justify-center"
        >
          <a
            href="https://docs.google.com/document/d/15AfjUs-K_vLcuKNZB4XS_t1PDlURUceMlNAXO-ylyN8/edit?usp=sharing" target="_blank"
            className="px-5 py-3 rounded-lg bg-accent text-white font-medium"
          >
            View Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
