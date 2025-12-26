import React from 'react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'
import { motion } from 'framer-motion'

export default function Projects(){
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 initial={{ y: 8, opacity: 0 }} animate={{ y:0, opacity:1 }} className="text-2xl font-semibold mb-6">Projects</motion.h2>
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <motion.div key={p.id} initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}