'use client'

import { useState } from 'react'

interface Vehicle {
  id: string
  name: string
  price: string
  category: string
  image: string
  specs: string[]
}

const vehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Scania V8 Precision Edition',
    price: 'Price Upon Request',
    category: 'Industrial',
    image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    specs: ['730 HP', '3500 NM Torque']
  },
  {
    id: '2',
    name: 'Porsche 911 GT3 RS',
    price: '$225,000',
    category: 'Luxury Import',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    specs: ['0-100: 3.2s', 'Track Pack']
  },
  {
    id: '3',
    name: 'McLaren 720S Spider',
    price: '$315,000',
    category: 'New Arrival',
    image: 'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    specs: ['710 BHP', 'Carbon Chassis']
  },
  {
    id: '4',
    name: 'Mercedes-AMG GT 63S',
    price: '$180,000',
    category: 'Luxury Import',
    image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    specs: ['630 HP', 'AMG Performance']
  },
  {
    id: '5',
    name: 'BMW M5 Competition',
    price: '$120,000',
    category: 'Luxury',
    image: 'https://images.pexels.com/photos/892522/pexels-photo-892522.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    specs: ['625 HP', 'M Sport Package']
  },
  {
    id: '6',
    name: 'Range Rover Vogue',
    price: '$95,000',
    category: 'SUV',
    image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    specs: ['Twin-Turbo Engine', '4WD']
  },
]

export default function Inventory() {
  const [filter, setFilter] = useState('all')

  const filteredVehicles = filter === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.category.toLowerCase() === filter.toLowerCase())

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Industrial': 'bg-blue-600',
      'Luxury Import': 'bg-orange-600',
      'New Arrival': 'bg-[#353534]',
      'Luxury': 'bg-blue-500',
      'SUV': 'bg-green-600',
    }
    return colors[category] || 'bg-gray-600'
  }

  return (
    <section id="inventory" className="py-32 bg-[#0e0e0e]">
      <div className="px-6 md:px-16 mb-16 flex justify-between items-end flex-wrap gap-4">
        <div>
          <p className="text-blue-400 uppercase tracking-widest text-xs mb-2">The Collection</p>
          <h2 className="font-headline text-5xl font-bold text-white">Active Inventory</h2>
        </div>
        <a href="#" className="text-blue-400 font-headline flex items-center gap-2 hover:gap-4 transition-all">
          View All Gallery →
        </a>
      </div>

      <div className="px-6 md:px-16 mb-8 flex gap-3 flex-wrap">
        <button 
          onClick={() => setFilter('all')}
          className={`px-6 py-2 rounded-full text-sm font-headline transition-all ${
            filter === 'all' 
              ? 'bg-blue-600 text-white' 
              : 'bg-[#1c1b1b] text-[#c1c6d7] hover:bg-[#2a2a2a]'
          }`}
        >
          All Vehicles
        </button>
        {['Industrial', 'Luxury Import', 'Luxury', 'SUV'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-headline transition-all ${
              filter.toLowerCase() === cat.toLowerCase() 
                ? 'bg-blue-600 text-white' 
                : 'bg-[#1c1b1b] text-[#c1c6d7] hover:bg-[#2a2a2a]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 px-6 md:px-16">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.id} className="group relative aspect-[4/5] overflow-hidden bg-neutral-900">
            <img 
              src={vehicle.image} 
              alt={vehicle.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent p-8 flex flex-col justify-end">
              <span className={`inline-block ${getCategoryColor(vehicle.category)} text-white text-xs px-3 py-1 mb-4 w-max font-bold uppercase tracking-widest rounded`}>
                {vehicle.category}
              </span>
              <h3 className="font-headline text-2xl font-bold text-white mb-2">{vehicle.name}</h3>
              <p className="text-blue-400 font-headline mb-6">{vehicle.price}</p>
              <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                {vehicle.specs.map((spec, idx) => (
                  <span key={idx} className="text-xs font-body uppercase text-[#c1c6d7]">{spec}</span>
                ))}
              </div>
              <a 
                href={`https://wa.me/971400000000?text=Hi%20ALIFLEET,%20I%20am%20interested%20in%20the%20${encodeURIComponent(vehicle.name)}.%20Price:%20${encodeURIComponent(vehicle.price)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500 inline-block px-4 py-2 bg-blue-600 text-white rounded text-sm font-headline hover:bg-blue-700 transition-colors"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
