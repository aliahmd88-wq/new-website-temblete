'use client'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] w-full py-16 px-6 md:px-16 border-t border-white/5 font-body text-sm tracking-wide">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto mb-12">
        <div className="space-y-6">
          <div className="text-xl font-black text-white font-headline">ALIFLEET</div>
          <p className="text-neutral-500 pr-8">Precision performance in every vehicle. Specializing in luxury imports and industrial fleet solutions.</p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
              <span>📱</span>
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
              <span>👥</span>
            </a>
            <a href="mailto:precision@alifleet.com" className="text-white hover:text-blue-400 transition-colors">
              <span>✉️</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-neutral-500 hover:text-blue-400 hover:translate-x-1 transition-transform inline-block">Terms of Service</a></li>
            <li><a href="#" className="text-neutral-500 hover:text-blue-400 hover:translate-x-1 transition-transform inline-block">Privacy Policy</a></li>
            <li><a href="#" className="text-neutral-500 hover:text-blue-400 hover:translate-x-1 transition-transform inline-block">Shipping Logistics</a></li>
            <li><a href="#" className="text-neutral-500 hover:text-blue-400 hover:translate-x-1 transition-transform inline-block">Technical Support</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-neutral-500 text-sm">
            <li className="flex items-start gap-3">
              <span>📍</span>
              <span>Global Logistics Hub, Dubai, UAE</span>
            </li>
            <li className="flex items-center gap-3">
              <span>📞</span>
              <span>+971 4 000 0000</span>
            </li>
            <li className="flex items-center gap-3">
              <span>✉️</span>
              <span>precision@alifleet.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Location</h4>
          <div className="w-full h-32 rounded bg-neutral-900 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=300&h=200&fit=crop&q=80"
              alt="Dubai" 
              className="w-full h-full object-cover grayscale opacity-50"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 text-center md:text-left">
        <p className="text-neutral-500">© 2024 ALIFLEET PRECISION PERFORMANCE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}
