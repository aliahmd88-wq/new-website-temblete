'use client'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971400000000?text=Hello%20ALIFLEET,%20I%20would%20like%20to%20inquire%20about%20your%20vehicles%20and%20services"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-2xl hover:scale-110 transition-all duration-300 text-2xl"
      title="Chat with us on WhatsApp"
    >
      💬
    </a>
  )
}
