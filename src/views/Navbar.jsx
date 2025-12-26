import React from 'react'

export default function Navbar() {
  return (
    <nav>
      <div className="container flex items-center justify-between">
        <a href="#hero" className="text-white font-semibold text-md">Anila Nazir</a>
        <div className="hidden sm:flex gap-6 text-md">
          <a href="#skills"  className="hover:text-accent">Skills</a>
          <a href="#projects" className="hover:text-accent">Projects</a>
          <a href="#about" className="hover:text-accent">About</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
        </div>
        <div className="sm:hidden">
          <MobileMenu />
        </div>
      </div>
    </nav>
  )
}

function MobileMenu(){
  const [open, setOpen] = React.useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} aria-label="open menu" className="p-2 rounded-md bg-[rgba(255,255,255,0.02)]">
        ☰
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-40 card p-4">
          <a href="#skills" className="block py-1">Skills</a>
          <a href="#projects" className="block py-1">Projects</a>
          <a href="#about" className="block py-1">About</a>
          <a href="#contact" className="block py-1">Contact</a>
        </div>
      )}
    </div>
  )
}