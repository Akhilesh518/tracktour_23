import { motion } from 'motion/react';
import { Phone, ShieldAlert, LifeBuoy, AlertTriangle } from 'lucide-react';

export default function Emergency() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="max-w-[1400px] mx-auto px-8 py-10">
        <header className="mb-12">
          <h1 className="font-outfit text-4xl font-bold text-white mb-2 tracking-tight">Maritime Support & SOS</h1>
          <p className="text-[#64748b]">Indian Coastal Guard and emergency response facilities at your fingertips.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="text-center lg:text-left relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-red-600/5 blur-[80px] pointer-events-none" />
            <h2 className="font-outfit text-4xl font-black text-white mb-8 tracking-tighter">Immediate Assistance</h2>
            <p className="text-[#94a3b8] mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed text-lg font-medium">
              Engage the SOS signal to broadcast your live GPS to the Coast Guard and our 24/7 nautical response center.
            </p>
            
            <motion.button 
              whileTap={{ scale: 0.92 }}
              className="group relative w-[260px] h-[260px] rounded-full bg-gradient-to-br from-red-600 to-red-500 shadow-[0_20px_100px_rgba(220,38,38,0.4)] flex items-center justify-center mx-auto lg:mx-0"
            >
              <div className="absolute inset-0 rounded-full border-8 border-red-600/20 animate-ping" />
              <div className="absolute -inset-4 rounded-full border border-red-600/10 scale-110 group-hover:scale-125 transition-transform" />
              <div className="text-center font-outfit text-white">
                <ShieldAlert size={80} className="mx-auto mb-4" />
                <span className="block text-5xl font-black tracking-tighter">SOS</span>
                <span className="text-[10px] uppercase font-black tracking-[0.4em] opacity-80 mt-2">Hold 3 Seconds</span>
              </div>
            </motion.button>
          </div>

          <div className="space-y-8">
            <div className="ocean-glass rounded-[48px] p-12 hover:border-red-600/20 transition-all">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 bg-red-600/10 rounded-[24px] flex items-center justify-center shadow-inner">
                  <Phone size={32} className="text-red-500" />
                </div>
                <div>
                  <h3 className="font-outfit text-2xl font-bold text-white">Indian Emergency Direct</h3>
                  <p className="text-[#64748b] text-sm font-medium">Official Coastal Command shortcuts.</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {[
                  { label: 'Coast Guard Search & Rescue', phone: '1554' },
                  { label: 'Marine Police Helpline', phone: '1093' },
                  { label: 'National Disaster Response (NDRF)', phone: '011-23438017' },
                  { label: 'Goa Coastal Security', phone: '1091' },
                ].map((contact, i) => (
                  <div key={i} className="flex justify-between items-center py-5 border-b border-white/5 last:border-0 hover:bg-white/[0.01] px-4 rounded-2xl transition-all">
                    <span className="text-[#94a3b8] font-bold text-base">{contact.label}</span>
                    <a href={`tel:${contact.phone}`} className="text-[#22d3ee] font-black text-xl hover:scale-110 transition-transform">
                      {contact.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="ocean-glass rounded-[48px] p-12 hover:border-[#22d3ee]/20 transition-all">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-[#22d3ee]/10 rounded-[24px] flex items-center justify-center">
                  <LifeBuoy size={32} className="text-[#22d3ee]" />
                </div>
                <div>
                  <h3 className="font-outfit text-2xl font-bold text-white">Prime Concierge Help</h3>
                  <p className="text-[#64748b] text-sm">24/7 dedicated support for our members.</p>
                </div>
              </div>
              <div className="flex justify-between items-center bg-[#020617]/40 p-6 rounded-[32px] border border-white/5">
                <span className="text-[#94a3b8] font-bold">Priority Line</span>
                <a href="tel:+918005559999" className="text-white font-black text-2xl tracking-tighter">
                  +91-800-SEA-HELP
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <section className="mt-12">
          <h2 className="font-outfit text-3xl font-bold text-white mb-10 tracking-tight">Water Safety Protocol</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Weather Watch', text: 'Check IMD sea-state reports before any off-shore navigation in Andaman or Lakshadweep.', icon: <span className="text-[#22d3ee]">01</span> },
              { title: 'Cove Awareness', text: 'Never enter unguided caves in Goa or Gokarna during high-tide phases. Always pair up.', icon: <span className="text-[#0ea5e9]">02</span> },
              { title: 'Gear Inventory', text: 'Ensure all life-saving rafts and flares are within reach and verified by your guide.', icon: <span className="text-[#f97316]">03</span> },
            ].map((tip, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="ocean-glass rounded-[40px] p-10 border border-white/5"
              >
                <div className="font-outfit font-black text-4xl mb-6 opacity-40">{tip.icon}</div>
                <h4 className="text-white text-xl font-bold mb-4">{tip.title}</h4>
                <p className="text-[#64748b] text-base leading-relaxed font-medium">{tip.text}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
