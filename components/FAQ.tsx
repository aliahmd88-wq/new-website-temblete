'use client'

import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "How do I order a vehicle?",
      answer: "You can browse our inventory on this page and click the 'Inquire on WhatsApp' button for any vehicle you're interested in. You can also contact us directly through our floating WhatsApp button to discuss your specific needs."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept multiple payment methods including bank transfers, credit cards, and cryptocurrency for international transactions. Payment details and arrangements are discussed directly with our team after inquiry."
    },
    {
      question: "Do you offer delivery services?",
      answer: "Yes! We offer worldwide delivery services. Our logistics team can arrange safe and insured transportation to your location. Delivery costs depend on distance and vehicle specifications."
    },
    {
      question: "Are your vehicles inspected?",
      answer: "Absolutely. Every vehicle undergoes rigorous multi-point inspection to ensure quality and authenticity. We provide detailed inspection reports with every purchase."
    },
    {
      question: "Can I customize my order?",
      answer: "Yes, we offer personalized vehicle sourcing services. If you have specific requirements, our team can source vehicles matching your exact specifications from our global network."
    },
    {
      question: "What about warranty and after-sales support?",
      answer: "We provide warranty coverage on vehicles and offer comprehensive after-sales support. All details are discussed and included in your purchase agreement."
    }
  ]

  return (
    <section id="faq" className="py-32 px-6 md:px-16 bg-[#131313]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="font-headline text-5xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-[#c1c6d7]">Everything you need to know about ordering vehicles from ALIFLEET</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-white/10 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex justify-between items-center hover:bg-[#1c1b1b] transition-colors font-headline text-left text-white"
              >
                <span className="text-lg font-bold">{faq.question}</span>
                <span className={`transform transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {openIndex === idx && (
                <div className="px-8 py-6 bg-[#1c1b1b] border-t border-white/10 text-[#c1c6d7] leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-blue-600/20 to-orange-600/20 rounded-lg border border-white/10">
          <h3 className="font-headline text-2xl font-bold text-white mb-4">Still have questions?</h3>
          <p className="text-[#c1c6d7] mb-6">
            Our expert team is ready to help you find the perfect vehicle. Contact us on WhatsApp for personalized assistance.
          </p>
          <a 
            href="https://wa.me/971400000000?text=Hi%20ALIFLEET,%20I%20have%20some%20questions%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-full font-headline hover:bg-blue-700 transition-colors"
          >
            Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
