'use client'

import { Suspense } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Conditions from '@/components/Conditions'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Background3D from '@/components/Background3D'

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <Navigation />
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>
      <div className="relative z-10 w-full">
        <section id="home">
          <Hero />
        </section>
        <About />
        <Conditions />
        <Contact />
      </div>
    </main>
  )
}

