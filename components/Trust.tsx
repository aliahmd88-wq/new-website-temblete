'use client'

export default function Trust() {
  return (
    <section id="about" className="py-32 px-6 md:px-16 bg-[#1c1b1b] border-y border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <h2 className="font-headline text-5xl font-bold text-white mb-10 leading-tight">
            Decades of Logistical Authority
          </h2>
          <p className="text-[#c1c6d7] text-lg leading-relaxed mb-12">
            At ALIFLEET, we bridge the gap between industrial necessity and high-performance desire. Our sourcing team leverages global logistics networks to deliver precision-engineered vehicles directly to your door. With years of expertise in international vehicle sourcing and customs handling, we ensure every transaction is seamless and transparent.
          </p>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <div className="text-4xl font-headline font-bold text-blue-400 mb-2">15+</div>
              <p className="text-sm font-body uppercase tracking-widest text-[#c1c6d7]">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-blue-400 mb-2">500+</div>
              <p className="text-sm font-body uppercase tracking-widest text-[#c1c6d7]">Vehicles Delivered</p>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
          <img 
            src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
            alt="Logistics center" 
            className="rounded-lg shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </section>
  )
}
