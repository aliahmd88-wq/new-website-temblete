'use client'

export default function Services() {
  const services = [
    {
      icon: '🚚',
      title: 'Local Sales',
      description: 'Buying & Selling used local trucks and cars with precision inspection protocols.',
      color: 'from-blue-600'
    },
    {
      icon: '🏎️',
      title: 'Luxury Imports',
      description: 'Specialized in high-performance sports cars and heavy-duty trucks from global markets.',
      color: 'from-orange-600'
    },
    {
      icon: '⚙️',
      title: 'Parts & Components',
      description: 'Genuine spare parts and logistical support for heavy-duty commercial fleets.',
      color: 'from-blue-600'
    },
    {
      icon: '🌍',
      title: 'Personal Import Service',
      description: 'Tailored vehicle sourcing from international markets with full customs handling.',
      color: 'from-orange-600'
    },
  ]

  return (
    <section id="services" className="py-32 px-6 md:px-16 bg-[#131313]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="font-headline text-5xl font-bold text-white mb-4">Core Ecosystem</h2>
          <div className="w-24 h-1 bg-orange-600"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="group bg-[#1c1b1b] p-10 hover:bg-[#2a2a2a] transition-all duration-500 relative overflow-hidden border border-transparent hover:border-white/10"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="font-headline text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-[#c1c6d7] leading-relaxed">{service.description}</p>
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
