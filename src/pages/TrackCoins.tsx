import { motion } from 'motion/react';
import { Coins, Trophy, Heart, ArrowUpRight, ArrowDownRight, Zap, MapPin } from 'lucide-react';

const TRANSACTIONS = [
  { id: 1, type: 'earned', label: 'Completed "Azure Bay" Expedition', amount: '+250', date: 'Apr 28, 2024' },
  { id: 2, type: 'earned', label: 'Verified New Hidden Spot', amount: '+100', date: 'Apr 25, 2024' },
  { id: 3, type: 'spent', label: 'Redeemed Premium Guide Discount', amount: '-400', date: 'Apr 22, 2024' },
  { id: 4, type: 'earned', label: 'Review Reward - 5 Stars', amount: '+50', date: 'Apr 20, 2024' },
];

export default function TrackCoins() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="max-w-[1400px] mx-auto px-8 py-10">
        <header className="mb-12">
          <h1 className="font-outfit text-4xl font-bold text-white mb-2">Track Rewards</h1>
          <p className="text-[#64748b]">Your loyalty pays off. Earn coins as you explore and redeem them for exclusive benefits.</p>
        </header>

        {/* Balance Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/5 rounded-[48px] p-16 text-center max-w-2xl mx-auto shadow-2xl relative overflow-hidden mb-24"
        >
          {/* Animated Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#22d3ee] opacity-10 blur-[120px]" />
          
          <div className="relative z-10">
            <div className="w-24 h-24 bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] rounded-[28px] mx-auto mb-10 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.3)]">
              <Coins size={48} className="text-[#020617]" />
            </div>
            <div className="text-[#64748b] text-[10px] uppercase tracking-[0.4em] font-black mb-6">Current Maritime Balance</div>
            <div className="font-outfit text-8xl font-black text-[#22d3ee] mb-10 tracking-tighter select-none">
              8,450
            </div>
            <button className="bg-white text-[#020617] font-black px-14 py-5 rounded-full hover:scale-105 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95">
              Redeem Exclusive Rewards
            </button>
          </div>
        </motion.div>

        {/* Ways to Earn */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-10 rounded-xl bg-[#22d3ee]/10 flex items-center justify-center">
              <Zap className="text-[#22d3ee]" size={20} />
            </div>
            <h2 className="font-outfit text-3xl font-bold text-white">Ways to Earn</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Trophy className="text-[#22d3ee]" />, title: 'Complete Trips', desc: 'Earn 250 coins for every verified coastal expedition.', color: 'rgba(34,211,238,0.1)' },
              { icon: <MapPin className="text-[#0ea5e9]" />, title: 'New Spots', desc: 'Get 100 coins for contributing new secret locations.', color: 'rgba(14,165,233,0.1)' },
              { icon: <Heart className="text-[#f97316]" />, title: 'Leave Reviews', desc: 'Share your experience and earn 50 coins per review.', color: 'rgba(249,115,22,0.1)' },
            ].map((way, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="ocean-glass rounded-[40px] p-12 text-center transition-all border border-white/5 hover:border-[#22d3ee]/30"
              >
                <div className="w-16 h-16 rounded-2xl mx-auto mb-8 flex items-center justify-center" style={{ background: way.color }}>
                  {way.icon}
                </div>
                <h3 className="font-outfit text-2xl font-bold text-white mb-4">{way.title}</h3>
                <p className="text-[#94a3b8] text-base leading-relaxed">{way.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Transaction History */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-10 h-10 rounded-xl bg-[#64748b]/10 flex items-center justify-center">
              <ArrowUpRight className="text-[#64748b]" size={20} />
            </div>
            <h2 className="font-outfit text-3xl font-bold text-white">Nautical Ledger</h2>
          </div>
          
          <div className="ocean-glass rounded-[40px] overflow-hidden border border-white/5">
            <div className="hidden sm:flex px-10 py-6 bg-white/5 text-[#64748b] text-[10px] font-black uppercase tracking-[0.2em]">
              <div className="flex-1">Description</div>
              <div className="w-40">Date</div>
              <div className="w-32 text-right">Amount</div>
            </div>
            
            {TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="flex flex-col sm:flex-row items-start sm:items-center px-10 py-8 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-all">
                <div className="flex-1 flex items-center gap-6 mb-3 sm:mb-0">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.type === 'earned' ? 'bg-[#2ECC71]/10 text-[#2ECC71]' : 'bg-red-500/10 text-red-500'}`}>
                    {tx.type === 'earned' ? <ArrowDownRight size={20} /> : <ArrowUpRight size={20} />}
                  </div>
                  <span className="text-white font-bold text-lg">{tx.label}</span>
                </div>
                <div className="w-40 text-[#64748b] font-medium">{tx.date}</div>
                <div className={`w-32 text-right font-outfit text-2xl font-black ${tx.type === 'earned' ? 'text-[#22d3ee]' : 'text-red-500'}`}>
                  {tx.amount}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
