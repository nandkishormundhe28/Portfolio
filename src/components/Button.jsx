import React from 'react'

export default function Button({ as = 'a', href = '#', onClick, variant = 'primary', children, className = '', download = false }) {
  const Comp = as
  const variantClass = variant === 'primary' ? 'btn btn-primary' : 'btn btn-outline'
  return (
    <Comp href={href} onClick={onClick} className={`${variantClass} ${className}`} download={download}>
      {children}
    </Comp>
  )
}

