import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import Badge from './Badge.jsx'
import { projects } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Projects() {
  const { ref, inView } = useInView()
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader title="Projects" />
        <div ref={ref} className={`grid md:grid-cols-2 gap-4 ${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          {projects.map((p, idx) => (
            <div key={idx} className="card group hover:border-white/20 transition-colors">
              <h3 className="font-semibold group-hover:text-primary transition-colors">{p.name}</h3>
              <p className="text-white/80 mt-2">{p.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {p.stack.map((s, i) => (
                  <Badge key={i}>{s}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

