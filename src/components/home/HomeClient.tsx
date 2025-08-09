'use client'

import {useState} from 'react'
import {Navbar} from '@/components/Navbar'
import HomeOrchestrator from '@/components/home/HomeOrchestrator'
import ShowContentAnimator from '@/components/ShowContentAnimator'
import {Services} from '@/components/home/Services'
import BeginYourJourney from '@/components/home/BeginYourJourney'
import {ExpertQA} from '@/components/home/ExpertQA'
import {MythFact} from '@/components/MythFact'
import {BookingForm} from '@/components/BookingForm'
import {Footer} from '@/components/Footer'
import {MedicalAssistant} from '@/components/MedicalAssistant'
import {LoadingScreen} from '@/components/LoadingScreen'

export function HomeClient() {
  const [introDone, setIntroDone] = useState(false)
  return (
    <LoadingScreen onIntroComplete={() => setIntroDone(true)}>
      <Navbar />
      <main>
        <HomeOrchestrator start={introDone} />
        {/* <ShowContentAnimator /> */}
        <Services />
        <BeginYourJourney />
        <ExpertQA />
        <MythFact />
        <BookingForm />
      </main>
      <Footer />
      <MedicalAssistant />
    </LoadingScreen>
  )
}

export default HomeClient
