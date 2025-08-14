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
