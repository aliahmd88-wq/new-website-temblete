'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 md:px-8 py-4">
      <div className="text-2xl font-bold tracking-tighter text-white font-headline">ALIFLEET</div>
      
      <div className="hidden md:flex items-center gap-8 font-headline tracking-tight">
        <Link href="#inventory" className="text-blue-400 border-b-2 border-blue-400 pb-1 hover:text-blue-300 transition-colors">
          Inventory
        </Link>
        <Link href="#services" className="text-neutral-400 hover:text-white transition-colors">
          Services
        </Link>
        <Link href="#about" className="text-neutral-400 hover:text-white transition-colors">
          About
        </Link>
        <Link href="#faq" className="text-neutral-400 hover:text-white transition-colors">
          FAQ
        </Link>
      </div>

      <a href="https://wa.me/971400000000?text=Hello%20ALIFLEET,%20I%20would%20like%20to%20inquire%20about%20your%20services" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-6 py-2 rounded-full font-headline font-bold text-sm hover:bg-blue-700 transition-colors">
        Contact Us
      </a>

      <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0a]/95 border-b border-white/5 p-4 flex flex-col gap-4">
          <Link href="#inventory" className="text-neutral-400 hover:text-white">Inventory</Link>
          <Link href="#services" className="text-neutral-400 hover:text-white">Services</Link>
          <Link href="#about" className="text-neutral-400 hover:text-white">About</Link>
          <Link href="#faq" className="text-neutral-400 hover:text-white">FAQ</Link>
        </div>
      )}
    </nav>
  )
}
