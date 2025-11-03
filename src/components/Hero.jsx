import React from 'react'
import { person } from '../data/content.js'
import Button from './Button.jsx'

export default function Hero() {
  return (
    <section id="home" className="section">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div className="animate-fadeInUp">
          <p className="text-primary font-semibold">Hello, I'm</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2">{person.name}</h1>
          <p className="text-white/70 mt-3 text-lg">{person.title}</p>
          <div className="mt-6 flex gap-3">
            <Button href={person.resumeUrl} variant="primary" download>
              <span>Download Resume</span>
            </Button>
            <Button href="#contact" variant="outline">
              <span>Contact Me</span>
            </Button>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-white/5 border border-white/10" />
        </div>
      </div>
    </section>
  )
}

