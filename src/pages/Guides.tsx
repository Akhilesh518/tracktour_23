import { motion } from 'motion/react';
import { Search, MapPin, Star, UserCheck, Languages, Globe } from 'lucide-react';

const GUIDES = [
  { id: 1, name: 'Ravi Kumar', specialty: ['Surfing', 'Goa Vibe'], languages: 'HI, EN', price: '₹4500/day', rating: 5, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { id: 2, name: 'Aisha Khan', specialty: ['Scuba', 'Marine Life'], languages: 'HI, EN', price: '₹6000/exp', rating: 4.9, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { id: 3, name: 'Arjun Nair', specialty: ['Backwaters', 'Kayaking'], languages: 'ML, HI', price: '₹3500/day', rating: 4.8, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
  { id: 4, name: 'Meera Das', specialty: ['Andaman Secret'], languages: 'BN, EN', price: '₹5500/day', rating: 5, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200' },
  { id: 5, name: 'Rahul Sharma', specialty: ['Coastal Hist', 'Hiking'], languages: 'HI, EN', price: '₹3000/day', rating: 4.7, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200' },
  { id: 6, name: 'Deepa Varma', specialty: ['Yoga', 'Ayurveda'], languages: 'KA, HI', price: '₹5000/day', rating: 4.9, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200' },
];

export default function Guides() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="max-w-[1400px] mx-auto px-8 py-10">
        <header className="mb-12">
          <h1 className="font-outfit text-4xl font-bold text-white mb-6">Expert Coastal Guides</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#64748b] group-focus-within:text-[#22d3ee] transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search by name, expertise, or language..." 
                className="w-full bg-[#0f172a] border border-white/5 rounded-[24px] h-[64px] pl-16 pr-6 text-white focus:outline-none focus:border-[#22d3ee]/50 transition-all shadow-xl"
              />
            </div>
            <div className="flex gap-4">
              <select className="bg-[#0f172a] border border-white/5 rounded-[24px] px-8 h-[64px] text-[#94a3b8] focus:outline-none focus:border-[#22d3ee]/50 font-semibold cursor-pointer">
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Top Rated</option>
              </select>
              <button className="ocean-glass rounded-[24px] px-8 h-[64px] text-white flex items-center gap-3 font-semibold hover:bg-white/5 transition-all">
                <Languages size={20} className="text-[#22d3ee]" /> Languages
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {GUIDES.map((guide) => (
            <motion.div 
              key={guide.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="ocean-glass rounded-[48px] p-10 text-center transition-all hover:border-[#22d3ee]/30 group"
            >
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#22d3ee]/20 animate-[spin_30s_linear_infinite]" />
                <img 
                  src={guide.avatar} 
                  alt={guide.name} 
                  className="w-full h-full rounded-full object-cover p-2 border-2 border-white/5 group-hover:scale-105 transition-transform" 
                />
                <div className="absolute bottom-2 right-2 bg-[#22d3ee] w-7 h-7 rounded-full border-4 border-[#0f172a] flex items-center justify-center shadow-2xl">
                  <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                </div>
              </div>
              
              <h3 className="font-outfit text-2xl font-bold text-white mb-3">{guide.name}</h3>
              
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {guide.specialty.map(s => (
                  <span key={s} className="bg-[#020617] border border-white/5 text-[#22d3ee] text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-black">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-4 mb-8 bg-[#020617]/50 border border-white/5 p-5 rounded-[32px]">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 text-[#64748b]">
                    <Globe size={14} className="text-[#22d3ee]" /> Languages
                  </div>
                  <span className="text-white font-bold">{guide.languages}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 text-[#64748b]">
                    <Star size={14} className="text-[#22d3ee]" /> Rating
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-black">{guide.rating}</span>
                    <Star size={12} className="fill-[#f59e0b] text-[#f59e0b]" />
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <span className="text-[#64748b] text-[10px] uppercase font-bold tracking-[0.3em] block mb-2">Expedition Rate</span>
                <span className="text-4xl font-outfit font-black text-[#22d3ee]">{guide.price}</span>
              </div>

              <button className="w-full bg-[#22d3ee] text-[#020617] font-black py-4 px-8 rounded-full transition-all shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:scale-105">
                Request Booking
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
