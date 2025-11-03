import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import { profile } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function About() {
  const { ref, inView } = useInView()
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader title="About" subtitle="A brief about me" />
        <div ref={ref} className={`card leading-relaxed text-white/85 ${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          <p className="whitespace-pre-line">{profile}</p>
        </div>
      </div>
    </section>
  )
}

