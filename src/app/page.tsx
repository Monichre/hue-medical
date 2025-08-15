import {RecoveryReImagined} from '@/components/home/RecoveryReImagined'
import {BookingForm} from '@/components/BookingForm'
import {ExpertQA} from '@/components/home/ExpertQA'
import {Footer} from '@/components/Footer'
import {Hero} from '@/components/home/Hero'
import {LoadingScreen} from '@/components/LoadingScreen'
import {MythFact} from '@/components/MythFact'
import {Navbar} from '@/components/Navbar'
import {Services} from '@/components/home/Services'
import {StoryCarousel} from '@/components/StoryCarousel'
import {MedicalAssistant} from '@/components/MedicalAssistant'

import MeetAngelica from '@/components/home/MeetAngelica'
import {ExpertApproach} from '@/components/home/ExpertApproach'
import BeginYourJourney from '@/components/home/BeginYourJourney'

export default function Home() {
  return (
    <LoadingScreen>
      <Navbar />
      <main>
        <Hero />
        <div className='h-full w-full bg-white relative z-30'>
          <div className='pointer-events-none absolute inset-0 -z-10'>
            <div className='absolute -top-20 left-6 w-24 h-24 bg-[#C6B8A3]/10 rounded-lg' />
            <div className='absolute top-1/3 -right-10 w-48 h-48 bg-[#1C3B30]/10 rounded-full' />
          </div>
          <RecoveryReImagined />
          <MeetAngelica />
          <ExpertApproach />
          {/* <Services /> */}
          {/* <BeginYourJourney /> */}
          {/* <ExpertQA /> */}
          <MythFact />

          <BookingForm />
        </div>
      </main>
      <Footer />

      {/* AI Medical Assistant - Fixed positioned */}
      <MedicalAssistant />
    </LoadingScreen>
  )
}
