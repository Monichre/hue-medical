"use client"

import { useState, useEffect } from "react"

export function InteractiveGradient() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setOpacity(1)
    }

    const handleMouseLeave = () => {
      setOpacity(0)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div
      className="fixed pointer-events-none w-96 h-96 bg-gradient-radial from-sage-200/5 to-transparent rounded-full blur-3xl transition-opacity duration-500 ease-out"
      style={{
        left: position.x - 192,
        top: position.y - 192,
        opacity: opacity,
      }}
    />
  )
}
