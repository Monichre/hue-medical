'use client'
import React, {useEffect, useState} from 'react'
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
        scrolled ? 'bg-[#0A0A0A] py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <a
          href='#'
          className='text-2xl font-serif uppercase tracking-widest text-[#F5F4F2]'
        >
          <span className='glitch-text' data-text='HUE MEDICAL'>
            HUE MEDICAL
          </span>
        </a>
        <nav className='hidden md:block'>
          <ul className='flex space-x-8'>
            {['About', 'Services', 'Experts', 'Stories', 'Contact'].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className='text-sm tracking-wide text-[#F5F4F2] hover:text-[#E8D8D4] transition-colors'
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
        <button className='bg-[#1C3B30] text-[#F5F4F2] px-5 py-2 text-sm tracking-wide hover:bg-opacity-90 transition-colors'>
          Book a Session
        </button>
      </div>
    </header>
  )
}
