'use client'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 bg-gradient-to-r from-[#131313] via-[#131313]/40 to-transparent">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/40 to-transparent z-10"></div>
        <img 
          src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop" 
          alt="Luxury cars" 
          className="w-full h-full object-cover opacity-60 grayscale"
        />
      </div>

      <div className="relative z-20 px-6 md:px-16 max-w-6xl mx-auto w-full">
        <p className="font-headline text-blue-400 tracking-widest uppercase text-sm mb-4">Precision Engineering & Luxury</p>
        
        <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white mb-8">
          ALIFLEET: Your Precision Partner in Commercial & Luxury Vehicles
        </h1>

        <p className="text-[#c1c6d7] text-lg mb-8 max-w-2xl leading-relaxed">
          Discover our curated collection of premium vehicles and authentic spare parts. From industrial powerhouses to luxury sports cars, we deliver excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <a 
            href="#inventory"
            className="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full font-headline font-bold text-lg hover:shadow-2xl hover:shadow-blue-600/30 transition-all"
          >
            Explore Inventory
          </a>
          <a 
            href="https://wa.me/971400000000?text=I%20am%20interested%20in%20getting%20a%20quote%20for%20a%20vehicle" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-5 bg-[#353534] text-[#e5e2e1] rounded-full font-headline font-bold text-lg hover:bg-[#2a2a2a] transition-all"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  )
}
