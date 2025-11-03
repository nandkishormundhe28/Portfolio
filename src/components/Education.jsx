import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import { education } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Education() {
  const { ref, inView } = useInView()
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader title="Education" />
        <div ref={ref} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-4 ${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          {education.map((e, idx) => (
            <div key={idx} className="card">
              <h3 className="font-semibold">{e.degree}</h3>
              <p className="text-white/80 mt-1">{e.institute}</p>
              <div className="flex items-center justify-between text-sm text-white/60 mt-3">
                <span>CGPA: {e.cgpa}</span>
                <span>{e.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

