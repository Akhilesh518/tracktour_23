import { Home, Compass, Map, Coins, ShieldAlert, User, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Compass, label: 'Explore', path: '/explore' },
  { icon: Map, label: 'Guides', path: '/guides' },
  { icon: Coins, label: 'Coins', path: '/coins' },
  { icon: ShieldAlert, label: 'Safety', path: '/safety' },
];

export default function LeftSidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[72px] bg-[#020617] border-r border-white/5 z-50 flex flex-col items-center py-8 gap-12">
      {/* Logo */}
      <motion.div 
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 rounded-[20px] bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(34,211,238,0.3)] group"
      >
        <span className="font-outfit font-black text-[#020617] text-sm">IN</span>
      </motion.div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-6">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              relative group w-12 h-12 rounded-[18px] flex items-center justify-center transition-all duration-500
              ${isActive 
                ? 'text-[#22d3ee] bg-[#22d3ee]/10 shadow-[0_0_15px_rgba(34,211,238,0.1)]' 
                : 'text-[#4a6a85] bg-transparent hover:text-white hover:bg-white/5'}
            `}
          >
            <item.icon size={22} className="group-hover:scale-110 transition-transform" />
            
            {/* Tooltip */}
            <span className="absolute left-full ml-5 bg-[#0f172a] text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 pointer-events-none whitespace-nowrap z-[60] shadow-2xl">
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="flex-1" />

      {/* User Avatar */}
      <div className="relative group cursor-pointer mt-auto">
        <div className="w-12 h-12 rounded-[18px] bg-[#0f172a] border border-white/5 flex items-center justify-center overflow-hidden hover:border-[#22d3ee]/50 transition-all">
          <User size={20} className="text-[#94a3b8]" />
        </div>
        
        {/* Dropdown Placeholder UI */}
        <div className="absolute bottom-0 left-full ml-5 bg-[#0f172a] border border-white/5 rounded-[24px] p-4 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 pointer-events-none w-48 shadow-2xl">
          <div className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-sm font-bold text-[#94a3b8] transition-colors">
            <User size={16} className="text-[#22d3ee]" /> Profile
          </div>
          <div className="flex items-center gap-3 p-3 hover:bg-red-500/10 rounded-xl text-sm font-bold text-red-400 transition-colors">
            <LogOut size={16} /> Logout
          </div>
        </div>
      </div>
    </aside>
  );
}
