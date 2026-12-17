import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'

const cities = [
  'Bellville', 'Boling-Iago', 'Brookshire', 'Columbus', 
  'Eagle Lake', 'East Bernard', 'El Campo', 'Fulshear', 
  'Katy', 'Needville', 'Orchard', 'Pleak', 
  'Richmond', 'Rosenberg', 'Sealy', 'Simonton', 
  'Sugar Land', 'Wallis', 'Wharton', 'Beasley'
].sort()

export default function ServiceAreasGrid() {
  const [activeTab, setActiveTab] = useState('ac') // 'ac' or 'furnace'

  return (
    <>
      {/* Simple City Grid (Themed) */}
      <section className="bg-camo-olive py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-camo-black/40" />
        <div className="camo-overlay" style={{ opacity: 0.15 }} />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-camo-cream mb-2 leading-tight">
              Serving Greater Houston <br/> and These Areas
            </h2>
            <div className="w-24 h-1 bg-camo-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6 text-center">
            {cities.map((city) => {
              const citySlug = city.toLowerCase().replace(/\s+/g, '-')
              return (
                <Link
                  key={`simple-${city}`}
                  to={`/ac-repair-${citySlug}-tx`}
                  className="text-camo-cream hover:text-camo-gold font-semibold underline decoration-camo-gold/30 underline-offset-4 transition-colors"
                >
                  {city}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Accordion Tabs (Themed) */}
      <section className="bg-camo-black py-16 relative z-10 border-t border-camo-gold/30">
        <div className="camo-overlay" style={{ opacity: 0.05 }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="border border-camo-gold/20 rounded-sm overflow-hidden bg-camo-black/40 shadow-xl">
            
            {/* AC Repair Tab */}
            <button 
              onClick={() => setActiveTab(activeTab === 'ac' ? '' : 'ac')}
              className={`w-full flex items-center justify-between px-8 py-5 text-lg md:text-xl font-bold font-heading transition-colors ${activeTab === 'ac' ? 'bg-camo-olive/60 text-camo-gold border-b border-camo-gold/20' : 'bg-transparent text-camo-cream hover:bg-camo-olive/40'}`}
            >
              <span className="flex-1 text-center">Air Conditioning Repair</span>
              {activeTab === 'ac' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            
            {/* AC Repair Content */}
            {activeTab === 'ac' && (
              <div className="bg-black/40 p-6 lg:p-10 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl mx-auto">
                  {cities.map((city) => {
                    const citySlug = city.toLowerCase().replace(/\s+/g, '-')
                    return (
                      <Link
                        key={`ac-${city}`}
                        to={`/ac-repair-${citySlug}-tx`}
                        className="text-camo-cream/80 hover:text-camo-gold text-sm md:text-base font-medium transition-colors py-1 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-camo-gold/60"></span>
                        Air Conditioning Repair {city}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Furnace Repair Tab */}
            <button 
              onClick={() => setActiveTab(activeTab === 'furnace' ? '' : 'furnace')}
              className={`w-full flex items-center justify-between px-8 py-5 text-lg md:text-xl font-bold font-heading transition-colors border-t border-camo-gold/20 ${activeTab === 'furnace' ? 'bg-camo-olive/60 text-camo-gold border-b border-camo-gold/20' : 'bg-transparent text-camo-cream hover:bg-camo-olive/40'}`}
            >
              <span className="flex-1 text-center">Furnace Repair</span>
              {activeTab === 'furnace' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>

            {/* Furnace Repair Content */}
            {activeTab === 'furnace' && (
              <div className="bg-black/40 p-6 lg:p-10 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl mx-auto">
                  {cities.map((city) => {
                    const citySlug = city.toLowerCase().replace(/\s+/g, '-')
                    return (
                      <Link
                        key={`furnace-${city}`}
                        to={`/furnace-repair-${citySlug}-tx`} 
                        className="text-camo-cream/80 hover:text-camo-gold text-sm md:text-base font-medium transition-colors py-1 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-camo-gold/60"></span>
                        Furnace Repair {city}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

        </div>
      </section>
    </>
  )
}
