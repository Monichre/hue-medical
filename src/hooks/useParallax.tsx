'use client'
import React, {useEffect, useState, RefObject} from 'react'
interface ParallaxOptions {
  speed?: number
  direction?: 'vertical' | 'horizontal'
  easing?: number
  enabled?: boolean
}
export const useParallax = <T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: ParallaxOptions = {}
) => {
  const {
    speed = 0.5,
    direction = 'vertical',
    easing = 0.1,
    enabled = true,
  } = options
  const [offset, setOffset] = useState(0)
  const [inView, setInView] = useState(false)
  const tickingRef = React.useRef(false)
  useEffect(() => {
    if (!enabled) {
      setOffset(0)
      setInView(true)
      return
    }
    const handleScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      // Check if element is in viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        setInView(true)
        // Calculate how far the element is from the center of the viewport
        const scrollPosition =
          (windowHeight - rect.top) / (windowHeight + rect.height)
        // Apply easing to make movement more natural
        const easedPosition = Math.pow(scrollPosition, easing)
        const nextOffset = easedPosition * speed * 100
        if (!tickingRef.current) {
          tickingRef.current = true
          requestAnimationFrame(() => {
            setOffset(nextOffset)
            tickingRef.current = false
          })
        }
      } else {
        setInView(false)
      }
    }
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })
    handleScroll() // Initial check
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [ref, speed, direction, easing, enabled])
  const style = {
    transform:
      direction === 'vertical'
        ? `translateY(${offset}px)`
        : `translateX(${offset}px)`,
    opacity: inView ? 1 : 0,
    transition: 'opacity 0.6s ease-out',
  }
  return {
    style,
    inView,
  }
}
export const useFadeIn = <T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: {
    delay?: number
    duration?: number
  } = {}
) => {
  const {delay = 0, duration = 0.6} = options
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.1,
      }
    )
    if (ref.current) {
      observer.observe(ref.current)
    }
    return () => {
      observer.disconnect()
    }
  }, [ref])
  const style = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity ${duration}s ease-out ${delay}s, transform ${duration}s ease-out ${delay}s`,
  }
  return {
    style,
    isVisible,
  }
}
