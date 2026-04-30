import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const HERO_SVG = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 animate-bounce">
    <circle cx="40" cy="40" r="38" stroke="#FF6B35" strokeWidth="2" strokeDasharray="8 8" />
    <path d="M40 20V60M25 35L40 20L55 35" stroke="#FF6B35" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 50C25 55 35 55 40 50C45 45 55 45 60 50" stroke="#1A6EBD" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const FEATURES = [
  { icon: <MapPin className="text-[#FF6B35]" />, title: 'Premium Locations', desc: 'Curated coastal spots with exclusive access and luxury amenities.', color: 'rgba(255,107,53,0.1)' },
  { icon: <ShieldCheck className="text-[#1A6EBD]" />, title: 'Certified Guides', desc: 'Professional local experts vetted for safety and deep area knowledge.', color: 'rgba(26,110,189,0.1)' },
  { icon: <Star className="text-[#2ECC71]" />, title: 'Concierge Support', desc: '24/7 dedicated assistance for all your coastal adventures.', color: 'rgba(46,204,113,0.1)' },
];

const PLACES = [
  { id: 1, name: 'Radhanagar Beach', category: 'Andaman Islands', rating: 4.9, image: 'https://images.unsplash.com/photo-1589135410974-dc8568469399?auto=format&fit=crop&q=80&w=800' },
  { id: 2, name: 'Varkala Cliff', category: 'Kerala Coast', rating: 4.8, image: 'https://images.unsplash.com/photo-1590523277028-2169ca79461d?auto=format&fit=crop&q=80&w=800' },
  { id: 3, name: 'Palolem Bay', category: 'South Goa', rating: 5.0, image: 'https://images.unsplash.com/photo-1512757776214-26d36777b513?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: 'Dhanushkodi', category: 'Tamil Nadu', rating: 4.7, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800' },
];

const GUIDES = [
  { id: 1, name: 'Ravi Kumar', specialty: ['Surfing', 'Goa Vibe'], languages: 'HI, EN', price: '₹4500/day', rating: 5, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { id: 2, name: 'Aisha Khan', specialty: ['Scuba', 'Marine Life'], languages: 'HI, EN', price: '₹6000/exp', rating: 4.9, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { id: 3, name: 'Arjun Nair', specialty: ['Backwaters', 'Kayaking'], languages: 'ML, HI', price: '₹3500/day', rating: 4.8, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
  { id: 4, name: 'Meera Das', specialty: ['Andaman Secret'], languages: 'BN, EN', price: '₹5500/day', rating: 5, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Hero Section */}
      <section className="h-screen relative flex flex-col justify-center items-center overflow-hidden bg-[linear-gradient(180deg,#020617_0%,#0f172a_100%)]">
        {/* Bioluminescent Bioluminescence particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2, scale: 0.5, y: Math.random() * 1000 }}
            animate={{ 
              y: [0, -20, 0], 
              opacity: [0.2, 0.5, 0.2],
              scale: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-1 h-1 bg-[#22d3ee] rounded-full blur-[1px]"
            style={{ 
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}

        <div className="relative z-10 text-center px-8">
          <HERO_SVG />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-outfit text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[1.1] mb-6 tracking-tighter"
          >
            Discover India's <br />
            <span className="bg-gradient-to-r from-[#22d3ee] to-[#0ea5e9] bg-clip-text text-transparent">Hidden Coasts</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#94a3b8] text-lg max-w-[580px] mx-auto leading-[1.8] mb-12 font-medium"
          >
            From the moonlit emerald waters of Andaman to the bioluminescent shores of the South, experience premium coastal journeys curated for the luxury explorer.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Link to="/explore" className="bg-[#22d3ee] text-[#020617] px-10 py-4 rounded-full font-bold shadow-[0_0_40px_rgba(34,211,238,0.25)] hover:scale-105 transition-all flex items-center gap-2 group">
              Explore Shores <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/guides" className="ocean-glass text-white px-10 py-4 rounded-full font-bold hover:bg-white/5 transition-all border border-white/10">
              Meet Local Experts
            </Link>
          </motion.div>
        </div>

        {/* Layered Wave SVGs */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg className="relative block w-full h-[100px] opacity-20" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113,2,1200,44.75V0Z" className="fill-[#0ea5e9]"></path>
          </svg>
          <svg className="absolute bottom-0 left-0 block w-full h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#020617]"></path>
          </svg>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#0f172a] border-y border-white/5 py-16">
        <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 md:divide-x divide-white/5">
          {[
            { label: 'Secret Getaways', value: '180+' },
            { label: 'Expert Sailors', value: '450' },
            { label: 'Total Nautical Miles', value: '1.2M' },
          ].map((stat, i) => (
            <div key={i} className="text-center md:px-12">
              <div className="font-outfit text-5xl font-extrabold text-[#22d3ee] mb-2 tracking-tight">{stat.value}</div>
              <div className="text-[#64748b] text-xs font-bold uppercase tracking-[0.3em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 max-w-[1400px] mx-auto px-8 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(34,211,238,0.03)_0%,transparent_70%)] pointer-events-none" />
        
        <span className="text-[#22d3ee] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">World-Class Maritime Service</span>
        <h2 className="font-outfit text-[clamp(2.2rem,4vw,3.2rem)] font-bold mb-20 text-white leading-tight">Authentic Indian Coastal Luxury</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: <MapPin className="text-[#22d3ee]" />, title: 'Exclusive Shores', desc: 'Access to private Indian island reaches and hidden bay sanctuaries.', color: 'rgba(34,211,238,0.1)' },
            { icon: <ShieldCheck className="text-[#0ea5e9]" />, title: 'Verified Experts', desc: 'Indian guides certified in marine safety and coastal preservation.', color: 'rgba(14,165,233,0.1)' },
            { icon: <Star className="text-[#f97316]" />, title: 'Premium Concierge', desc: 'Bespoke 24/7 planning for your nautical expeditions and retreats.', color: 'rgba(249,115,22,0.1)' },
          ].map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="ocean-glass rounded-[40px] p-12 transition-all hover:border-[#22d3ee]/30 group"
            >
              <div className="w-20 h-20 rounded-[28px] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform" style={{ background: f.color }}>
                {f.icon}
              </div>
              <h3 className="font-outfit text-2xl font-bold text-white mb-4">{f.title}</h3>
              <p className="text-[#94a3b8] text-base leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Places */}
      <section className="py-32 bg-[#020617] relative">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <h2 className="font-outfit text-4xl font-bold text-white mb-4">India's Prime Edges</h2>
              <p className="text-[#64748b] text-lg max-w-lg">From the Arabian Sea to the Bay of Bengal, explore the best of our sub-continent.</p>
            </div>
            <Link to="/explore" className="group text-[#22d3ee] font-bold flex items-center gap-3 bg-[#22d3ee]/10 px-8 py-3 rounded-full hover:bg-[#22d3ee]/20 transition-all">
              Launch Explorer <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLACES.map((place) => (
              <motion.div 
                key={place.id}
                whileHover={{ y: -8 }}
                className="group relative h-[450px] rounded-[48px] overflow-hidden border border-white/5 cursor-pointer hover:shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
              >
                <img src={place.image} alt={place.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent opacity-90" />
                
                <div className="absolute top-6 right-6 ocean-glass text-white text-[10px] uppercase font-black py-2 px-4 rounded-full flex items-center gap-2 shadow-2xl">
                  <div className="w-2 h-2 rounded-full bg-[#22d3ee] animate-pulse" /> Verified
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-10">
                  <span className="text-[#22d3ee] text-[10px] uppercase font-bold tracking-[0.3em] block mb-2">{place.category}</span>
                  <h3 className="text-white font-outfit text-3xl font-extrabold mb-4">{place.name}</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xl rounded-full px-4 py-2 border border-white/10">
                      <Star size={14} className="text-[#22d3ee] fill-[#22d3ee]" />
                      <span className="text-white font-bold text-sm">{place.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Guides */}
      <section className="py-24 max-w-[1400px] mx-auto px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-outfit text-3xl font-bold text-white">Elite Coastal Guides</h2>
          <Link to="/guides" className="text-[#FF6B35] font-semibold flex items-center gap-2 hover:translate-x-1 transition-all">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GUIDES.map((guide) => (
            <motion.div 
              key={guide.id}
              whileHover={{ y: -4, borderColor: '#FF6B35' }}
              className="bg-[#111f2e] border border-[#1a2f45] rounded-3xl p-8 text-center transition-all"
            >
              <div className="w-24 h-24 rounded-full mx-auto mb-6 p-1 border-2 border-dashed border-[#FF6B35]/30">
                <img src={guide.avatar} alt={guide.name} className="w-full h-full rounded-full object-cover border-2 border-[#1a2f45]" />
              </div>
              <h3 className="font-outfit text-xl font-bold text-white mb-2">{guide.name}</h3>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {guide.specialty.map(s => (
                  <span key={s} className="bg-[#0d1825] border border-[#1a2f45] text-[#7a9bb5] text-[10px] px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
              <div className="flex justify-center items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < Math.floor(guide.rating) ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-[#4a6a85]'} />
                ))}
              </div>
              <div className="text-2xl font-outfit font-extrabold text-[#FF6B35] mb-6">{guide.price}</div>
              <button className="w-full bg-[#FF6B35] hover:bg-[#e85d27] text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg hover:shadow-[#FF6B35]/20">
                Book Expedition
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-[1400px] mx-auto px-8">
        <div className="bg-[linear-gradient(135deg,rgba(255,107,53,0.08)_0%,rgba(26,110,189,0.08)_100%)] border border-[#1a2f45] rounded-[48px] p-24 text-center overflow-hidden relative">
          {/* Accent Glows */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#FF6B35] opacity-5 blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#1A6EBD] opacity-5 blur-[120px] translate-x-1/2 translate-y-1/2" />

          <h2 className="font-outfit text-5xl font-extrabold text-white mb-6 relative z-10">Start Your Journey Today</h2>
          <p className="text-[#7a9bb5] text-lg max-w-[480px] mx-auto mb-12 relative z-10 leading-relaxed">
            Join thousands of explorers discovering the world's most beautiful coastlines with Track Tour.
          </p>
          <div className="flex gap-4 justify-center relative z-10">
            <button className="bg-gradient-to-br from-[#FF6B35] to-[#e85d27] px-10 py-5 rounded-full font-bold shadow-2xl hover:translate-y-[-2px] transition-all">
              Sign Up Now
            </button>
            <button className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-full font-bold backdrop-blur-md hover:bg-white/10 transition-all">
              Contact Concierge
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 border-t border-[#1a2f45] mt-24">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-[#FF6B35] flex items-center justify-center font-outfit font-black text-white text-xs">TT</div>
                <span className="font-outfit text-xl font-bold text-white tracking-tight">TRACK TOUR</span>
              </div>
              <p className="text-[#7a9bb5] max-w-sm mb-8 leading-relaxed">
                The leading platform for luxury coastal expeditions and premium travel experiences across the globe.
              </p>
              <div className="flex gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-[#111f2e] border border-[#1a2f45] flex items-center justify-center text-[#7a9bb5] hover:text-[#FF6B35] hover:border-[#FF6B35]/50 cursor-pointer transition-all">
                    <Star size={16} />
                  </div>
                ))}
              </div>
            </div>
            {['Explore', 'Community', 'Safety'].map(title => (
              <div key={title}>
                <h4 className="font-outfit font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs">{title}</h4>
                <ul className="space-y-4">
                  {[1, 2, 3, 4].map(idx => (
                    <li key={idx} className="text-[#7a9bb5] hover:text-[#FF6B35] cursor-pointer transition-all text-sm">
                      {title} Link {idx}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#1a2f45] pt-12 flex justify-between items-center text-[#4a6a85] text-xs">
            <div>© 2024 Track Tour. All rights reserved.</div>
            <div className="flex items-center gap-1">Made with <ArrowRight size={14} className="text-[#FF6B35]" /> for explorers</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
