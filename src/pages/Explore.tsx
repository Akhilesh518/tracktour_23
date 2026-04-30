import { motion } from 'motion/react';
import { Search, Filter, ShieldCheck, Star, MapPin, Grid, List } from 'lucide-react';
import { useState } from 'react';

const PLACES = [
  { id: 1, name: 'Radhanagar Beach', category: 'Andaman Islands', rating: 4.9, image: 'https://images.unsplash.com/photo-1589135410974-dc8568469399?auto=format&fit=crop&q=80&w=800' },
  { id: 2, name: 'Varkala Cliff', category: 'Kerala Coast', rating: 4.8, image: 'https://images.unsplash.com/photo-1590523277028-2169ca79461d?auto=format&fit=crop&q=80&w=800' },
  { id: 3, name: 'Palolem Bay', category: 'South Goa', rating: 5.0, image: 'https://images.unsplash.com/photo-1512757776214-26d36777b513?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: 'Dhanushkodi', category: 'Tamil Nadu', rating: 4.7, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800' },
  { id: 5, name: 'Gokarna OM Beach', category: 'Karnataka', rating: 4.9, image: 'https://images.unsplash.com/photo-1591122676057-a363d6666838?auto=format&fit=crop&q=80&w=800' },
  { id: 6, name: 'Tarkarli Sands', category: 'Maharashtra', rating: 4.6, image: 'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&q=80&w=800' },
];

export default function Explore() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="max-w-[1400px] mx-auto px-8 py-10">
        <header className="mb-10">
          <h1 className="font-outfit text-4xl font-bold text-white mb-6">Discover Coastal Wonders</h1>
          
          <div className="flex flex-col gap-6">
            {/* Search Bar */}
            <div className="relative group max-w-2xl">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#64748b] group-focus-within:text-[#22d3ee] transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search premium destinations, secret beaches, resorts..." 
                className="w-full bg-[#0f172a] border border-white/5 rounded-[24px] h-[64px] pl-16 pr-6 text-white focus:outline-none focus:border-[#22d3ee]/50 transition-all shadow-2xl"
              />
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 ocean-glass rounded-[28px]">
              <div className="flex flex-wrap items-center gap-3">
                {['All Places', 'Cliffs', 'Lagoons', 'Caves', 'Beaches'].map((cat, i) => (
                  <button 
                    key={cat} 
                    className={`px-6 py-2.5 rounded-xl font-medium transition-all ${i === 0 ? 'bg-[#22d3ee] text-[#020617] shadow-[0_0_20px_rgba(34,211,238,0.3)]' : 'bg-[#1e293b] text-[#94a3b8] hover:text-white border border-white/5'}`}
                  >
                    {cat}
                  </button>
                ))}
                <div className="h-6 w-px bg-white/5 mx-2" />
                <button className="flex items-center gap-2 px-6 py-2.5 bg-[#1e293b] border border-white/5 rounded-xl text-[#94a3b8] hover:text-white transition-all">
                  <Star size={16} /> Rating
                </button>
              </div>

              <div className="flex items-center gap-2 bg-[#020617] p-1.5 rounded-2xl border border-white/5">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-[#1e293b] text-[#22d3ee]' : 'text-[#4a6a85]'}`}
                >
                  <Grid size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-[#1e293b] text-[#22d3ee]' : 'text-[#4a6a85]'}`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {PLACES.map((place) => (
            <motion.div 
              key={place.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`group ocean-glass rounded-[40px] overflow-hidden transition-all hover:border-[#22d3ee]/30 cursor-pointer ${viewMode === 'list' ? 'flex h-[260px]' : 'h-[440px]'}`}
            >
              <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-1/3' : 'h-[260px]'}`}>
                <img src={place.image} alt={place.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90" />
                <div className="absolute top-5 right-5 bg-[#22d3ee] text-[#020617] text-[10px] uppercase font-black py-2 px-4 rounded-full flex items-center gap-2 shadow-2xl">
                   Verified
                </div>
              </div>

              <div className="p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={14} className="text-[#22d3ee]" />
                    <span className="text-[#64748b] text-[10px] font-bold uppercase tracking-[0.2em]">{place.category}</span>
                  </div>
                  <h3 className="text-white font-outfit text-2xl font-bold mb-4">{place.name}</h3>
                  <p className="text-[#94a3b8] text-sm line-clamp-2 leading-relaxed">
                    Experience the ultimate luxury at {place.name}, known for its pristine waters and exclusive atmosphere.
                  </p>
                </div>

                <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-[#22d3ee] fill-[#22d3ee]" />
                    <span className="text-white font-bold text-base">{place.rating}</span>
                  </div>
                  <button className="text-[#22d3ee] font-bold text-sm tracking-wide">Explore Shores</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
