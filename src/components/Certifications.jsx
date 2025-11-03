import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import { certifications } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Certifications() {
  const { ref, inView } = useInView()
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeader title="Certifications" />
        <div ref={ref} className={`${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          <div className="card overflow-x-auto">
            <ul className="min-w-[480px] space-y-2">
              {certifications.map((c, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-white/85">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

