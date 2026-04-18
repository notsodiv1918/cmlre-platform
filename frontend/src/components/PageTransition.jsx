import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageTransition({ children }) {
  const location = useLocation()
  const [visible, setVisible] = useState(true)
  const [displayChildren, setDisplayChildren] = useState(children)

  useEffect(() => {
    setVisible(false)
    const timer = setTimeout(() => {
      setDisplayChildren(children)
      setVisible(true)
    }, 120)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity 0.2s ease, transform 0.2s ease'
    }}>
      {displayChildren}
    </div>
  )
}
