'use client'
import React, {useEffect, useState} from 'react'
import Image from 'next/image'

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ease-out px-6 md:px-12 ${
        scrolled ? 'bg-[#0A0A0A] py-6' : 'bg-transparent py-8'
      }`}
    >
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <a href='#' className='flex items-center gap-3'>
          <Image
            src='/logo.svg'
            alt='Hue Medical Logo'
            width={70}
            height={70}
            className='object-contain'
            style={{filter: 'brightness(0) invert(1)'}}
          />
          <Image
            src='/wordmark.png'
            alt='Hue Medical'
            width={80}
            height={40}
            className='object-contain'
            style={{filter: 'brightness(0) invert(1)'}}
          />
        </a>
        <nav className='hidden md:block'>
          <ul className='flex space-x-10'>
            {['About', 'Services', 'Experts', 'Stories', 'Contact'].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className='text-base tracking-wide text-[#F5F4F2] hover:text-[#E8D8D4] transition-colors'
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
        <button className='bg-[#1C3B30] text-[#F5F4F2] px-6 py-3 text-base tracking-wide hover:bg-opacity-90 transition-colors'>
          Book a Session
        </button>
      </div>
    </header>
  )
}
