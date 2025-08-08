// 'use client'
// import React, {useRef} from 'react'
// import {useParallax} from '../../hooks/useParallax'
// export const Hero = () => {
//   const imageRef = useRef<HTMLDivElement>(null)
//   const contentRef = useRef<HTMLDivElement>(null)
//   const titleRef = useRef<HTMLHeadingElement>(null)
//   const {style: imageStyle} = useParallax(imageRef, {
//     speed: -0.3,
//   })
//   const {style: contentStyle} = useParallax(contentRef, {
//     speed: 0.1,
//   })
//   const {style: titleStyle} = useParallax(titleRef, {
//     speed: 0.2,
//   })
//   return (
//     <section className='relative h-[80vh] w-full overflow-hidden'>
//       <div
//         ref={imageRef}
//         className='absolute inset-0 bg-black'
//         style={imageStyle}
//       >
// <img
//   src='https://uploadthingy.s3.us-west-1.amazonaws.com/n1rZoQ7TcnNSCpGr8fERyS/PNG_image.png'
//   alt='Two people in conversation within an illuminated frame'
//   className='w-full h-full object-cover transition-transform duration-700 ease-out'
// />
//       </div>
//       <div className='absolute inset-0 bg-gradient-to-b from-black/30 to-black/60'></div>
//       <div className='relative h-full w-full max-w-7xl mx-auto grid grid-cols-12 items-center px-6 md:px-12'>
//         <div
//           ref={contentRef}
//           className='col-span-12 md:col-span-7 lg:col-span-6'
//           style={contentStyle}
//         >
//           <h1
//             ref={titleRef}
//             className=' font-medium uppercase text-5xl md:text-7xl lg:text-8xl text-[#F5F4F2] leading-tight tracking-wider'
//             style={titleStyle}
//           >
//             Elevated care for mind & body.
//           </h1>
//           <p className='mt-6 text-[#F5F4F2] text-lg md:text-xl max-w-xl leading-relaxed transition-all duration-1000 ease-out font-light'>
//             Luxury fashion editorial meets evidence-based mental-health care.
//             Experience a new approach to wellness where clinical excellence
//             meets aesthetic refinement.
//           </p>
//           <div className='mt-10 flex flex-col sm:flex-row gap-4'>
//             <button className='bg-[#1C3B30] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px]'>
//               Explore Care
//             </button>
//             <button className='border border-[#F5F4F2] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-white/10 transition-all duration-300 hover:translate-y-[-2px]'>
//               Meet Our Experts
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'
import React, {useRef} from 'react'
import {useParallax} from '../../hooks/useParallax'
import Image from 'next/image'
import {motion, useScroll, useTransform} from 'motion/react'

interface HeroProps {
  parallaxEnabled?: boolean
}

export const Hero = ({parallaxEnabled = true}: HeroProps) => {
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const {style: imageStyle} = useParallax(imageRef, {
    speed: -0.3,
    enabled: parallaxEnabled,
  })
  const {style: contentStyle} = useParallax(contentRef, {
    speed: 0.1,
    enabled: parallaxEnabled,
  })
  const {style: titleStyle} = useParallax(titleRef, {
    speed: 0.2,
    enabled: parallaxEnabled,
  })

  // Local scroll transforms for inner content (subtle lift)
  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40])
  return (
    <motion.section
      ref={sectionRef}
      className='relative h-screen w-full overflow-hidden'
    >
      <div
        ref={imageRef}
        className='absolute inset-0 bg-black'
        style={imageStyle}
      >
        <Image
          src='/117.png'
          height={1000}
          width={1000}
          alt='Two people in conversation within an illuminated frame'
          className='w-full h-full object-cover transition-transform duration-700 ease-out'
        />
      </div>
      <div className='absolute inset-0 bg-gradient-to-b from-black/30 to-black/60'></div>
      <motion.div
        className='relative h-full w-full max-w-7xl mx-auto grid grid-cols-12 items-center px-6 md:px-12'
        style={{opacity: contentOpacity, y: contentY}}
      >
        <div
          ref={contentRef}
          className='col-span-12 md:col-span-7 lg:col-span-6'
          style={contentStyle}
        >
          <h1
            ref={titleRef}
            className=' text-5xl md:text-7xl lg:text-8xl text-[#F5F4F2] tracking-wide'
            style={titleStyle}
          >
            Mental Wellness, ReImagined
          </h1>

          <h2 className='mt-6 text-[#F5F4F2] text-lg md:text-xxl max-w-xl leading-relaxed transition-all duration-1000 ease-out font-light'>
            There will be someone who understands.
          </h2>
          <div className='mt-10 flex flex-col sm:flex-row gap-4'>
            <button className='bg-[#1C3B30] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-opacity-90 transition-all duration-300 hover:translate-y-[-2px]'>
              Explore Care
            </button>
            <button className='border border-[#F5F4F2] text-[#F5F4F2] px-8 py-3 text-base tracking-wide hover:bg-white/10 transition-all duration-300 hover:translate-y-[-2px]'>
              Meet Angelica
            </button>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
