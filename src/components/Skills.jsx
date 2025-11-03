import React from 'react'
import SectionHeader from './SectionHeader.jsx'
import Badge from './Badge.jsx'
import { skills } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Skills() {
  const { ref, inView } = useInView()
  const categories = Object.entries(skills)
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader title="Skills" />
        <div ref={ref} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-4 ${inView ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}>
          {categories.map(([cat, values]) => (
            <div key={cat} className="card">
              <h3 className="font-semibold capitalize">{cat}</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {values.map((v) => (
                  <Badge key={v}>{v}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )}

