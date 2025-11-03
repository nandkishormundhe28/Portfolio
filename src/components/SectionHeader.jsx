import React from 'react'

export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
      {subtitle && <p className="text-white/70 mt-1">{subtitle}</p>}
    </div>
  )
}

