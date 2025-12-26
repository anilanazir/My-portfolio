import React from 'react'
import Navbar from './views/Navbar'
import Hero from './views/Hero'
import Skills from './views/Skills'
import Projects from './views/Projects'
import About from './views/About'
import Contact from './views/Contact'


export default function App(){
  return (
    <div className="min-h-screen text-gray-100">
      <div className="pt-6">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  )
}


