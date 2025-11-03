import React from 'react'

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient wash */}
      <div
        className="absolute -inset-[20%] opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(120deg, rgba(14,165,233,0.35), rgba(255,255,255,0.06) 40%, rgba(14,165,233,0.25))',
          backgroundSize: '200% 200%'
        }}
      >
        <div className="w-full h-full animate-gradient-x" />
      </div>

      {/* Floating blurred blobs */}
      <div className="absolute top-10 -left-10 w-72 h-72 bg-primary/25 blur-3xl rounded-full animate-float" />
      <div className="absolute bottom-24 right-[-4rem] w-80 h-80 bg-white/10 blur-3xl rounded-full animate-float" style={{ animationDelay: '1.2s' }} />
      <div className="absolute top-[45%] left-[10%] w-64 h-64 bg-primary/20 blur-3xl rounded-full animate-float" style={{ animationDelay: '2.4s' }} />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  )
}

