import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="section ">
      <div className="container">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <div className="card p-6">
          <p className="mb-4 text-gray-300 ">
            Email:{" "}
            <a href="mailto:anilanazir7@gmail.com" className="text-accent hover:text-emerald-300!">
              anilanazir7@gmail.com
            </a>
          </p>
          <div className="flex gap-4">
            <a
              className="text-emerald-400! hover:text-emerald-300! transition"
              href="https://github.com/anilanazir"
              target="_blank"
            >
              GitHub
            </a>
            <a
             className="text-emerald-400! hover:text-emerald-300! transition"
              href="http://www.linkedin.com/in/anila-nazir"
              target="_blank"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
