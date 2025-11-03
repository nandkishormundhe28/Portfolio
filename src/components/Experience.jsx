import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import { experience } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Experience() {
  const { ref, inView } = useInView()
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader title="Experience" />
        <div ref={ref} className={`grid lg:grid-cols-2 gap-4 ${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          {experience.map((exp, idx) => (
            <div key={idx} className="card">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{exp.company}</h3>
                <span className="text-sm text-white/60">{exp.duration}</span>
              </div>
              <p className="text-white/80 mt-1">{exp.role}</p>
              <ul className="mt-3 list-disc list-inside text-white/80 space-y-1">
                {exp.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

