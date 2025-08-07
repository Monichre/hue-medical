import {About, RecoveryReImagined} from '@/components/home/RecoveryReImagined'
import {BookingForm} from '@/components/BookingForm'
import {ExpertQA} from '@/components/home/ExpertQA'
import {Footer} from '@/components/Footer'
import {Hero} from '@/components/home/Hero'
import {LoadingScreen} from '@/components/LoadingScreen'
import {MythFact} from '@/components/MythFact'
import {Navbar} from '@/components/Navbar'
import {Services} from '@/components/Services'
import {StoryCarousel} from '@/components/StoryCarousel'
import {MedicalAssistant} from '@/components/MedicalAssistant'
import {NewsletterSignup} from '@/components/NewsletterSignup'
import Image from 'next/image'
import MeetAngelica from '@/components/home/MeetAngelica'
import AngelicasApproach from '@/components/home/AngelicasApproach'
import {ExpertCare} from '@/components/home/ExpertCare'

export default function Home() {
  return (
    <LoadingScreen>
      <Navbar />
      <main>
        <Hero />
        <RecoveryReImagined />
        <MeetAngelica />
        {/* <ExpertCare /> */}
        <AngelicasApproach />
        {/* <Services /> */}
        {/* <ServicesSection /> */}
        {/* <ExpertQA /> */}
        {/* <MythFact /> */}
        {/* <StoryCarousel /> */}

        <BookingForm />
      </main>
      <Footer />

      {/* AI Medical Assistant - Fixed positioned */}
      <MedicalAssistant />
    </LoadingScreen>
  )
}
