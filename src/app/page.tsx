import {About} from '@/components/About'
import {BookingForm} from '@/components/BookingForm'
import {ExpertQA} from '@/components/ExpertQA'
import {Footer} from '@/components/Footer'
import {Hero} from '@/components/Hero'
import {MythFact} from '@/components/MythFact'
import {Navbar} from '@/components/Navbar'
import {Services} from '@/components/Services'
import {StoryCarousel} from '@/components/StoryCarousel'
import Image from 'next/image'

export default function Home() {
  return (
    <div className='bg-[#F5F4F2] text-[#0A0A0A] w-full min-h-screen'>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <ExpertQA />
        <MythFact />
        <StoryCarousel />
        <BookingForm />
      </main>
      <Footer />
    </div>
  )
}
