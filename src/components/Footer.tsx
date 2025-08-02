'use client'
import React from 'react'
export const Footer = () => {
  return (
    <footer className='bg-[#0A0A0A] text-[#F5F4F2] py-16 px-6 md:px-12'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
          <div>
            <div className='text-2xl font-serif tracking-wider mb-6'>
              HUE MEDICAL
            </div>
            <p className='text-[#F5F4F2]/70 leading-relaxed font-light'>
              Elevated care for mind & body. A new approach to mental healthcare
              where clinical excellence meets aesthetic refinement.
            </p>
          </div>
          <div>
            <h3 className='text-lg font-medium mb-6'>Services</h3>
            <ul className='space-y-3 text-[#F5F4F2]/70'>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Individual Therapy
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Medication Management
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Couples Counseling
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Specialized Programs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className='text-lg font-medium mb-6'>Company</h3>
            <ul className='space-y-3 text-[#F5F4F2]/70'>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='hover:text-[#F5F4F2] transition-colors font-light'
                >
                  Press
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className='text-lg font-medium mb-6'>Contact</h3>
            <ul className='space-y-3 text-[#F5F4F2]/70 font-light'>
              <li>123 Madison Avenue</li>
              <li>New York, NY 10001</li>
              <li>contact@huemedical.com</li>
              <li>(212) 555-0123</li>
            </ul>
          </div>
        </div>
        <div className='border-t border-[#F5F4F2]/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center'>
          <div className='text-sm text-[#F5F4F2]/50 mb-4 md:mb-0 font-light'>
            © {new Date().getFullYear()} Hue Medical. All rights reserved.
          </div>
          <div className='flex space-x-6'>
            <a
              href='#'
              className='text-[#F5F4F2]/70 hover:text-[#F5F4F2] transition-colors font-light'
            >
              Privacy
            </a>
            <a
              href='#'
              className='text-[#F5F4F2]/70 hover:text-[#F5F4F2] transition-colors font-light'
            >
              Terms
            </a>
            <a
              href='#'
              className='text-[#F5F4F2]/70 hover:text-[#F5F4F2] transition-colors font-light'
            >
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
