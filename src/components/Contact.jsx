import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import { person } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Contact() {
  const { ref, inView } = useInView()
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader title="Contact" />
        <div ref={ref} className={`grid md:grid-cols-3 gap-4 ${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          <div className="card">
            <h3 className="font-semibold">Location</h3>
            <p className="text-white/80 mt-2">{person.location}</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">Email</h3>
            <a href={`mailto:${person.email}`} className="text-primary mt-2 inline-block">{person.email}</a>
          </div>
          <div className="card">
            <h3 className="font-semibold">Phone</h3>
            <p className="text-white/80 mt-2">{person.phone}</p>
            <p className="text-white/80">{person.phoneAlt}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

