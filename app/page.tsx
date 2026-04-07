'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Inventory from '@/components/Inventory'
import Trust from '@/components/Trust'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <main className="bg-[#131313]">
      <Navigation />
      <Hero />
      <Services />
      <Inventory />
      <Trust />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
