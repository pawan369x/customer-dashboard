import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import {
    Users, UserPlus, Search, X, Save, Mail, MapPin, Phone,
    ShieldCheck, LayoutDashboard, TrendingUp, Settings,
    LogOut, ChevronLeft, Plus, BarChart3,
    DollarSign, Zap, Target, TrendingDown
} from 'lucide-react';

const AdvancedDashboard = () => {
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isExpanded, setIsExpanded] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [customers, setCustomers] = useState([
        { id: 1, name: 'Pawan Kumar', email: 'pawan@dev.com', location: 'Bir Billing, HP', tier: 'Elite', phone: '+91 98765-43210' },
        { id: 2, name: 'Sahil Mehra', email: 'sahil@work.com', location: 'Chandigarh, IN', tier: 'Premium', phone: '+91 88776-55443' },
    ]);
    const [formData, setFormData] = useState({ name: '', email: '', tier: 'Elite', phone: '' });

    const sidebarRef = useRef(null);

    useEffect(() => {
        if (sidebarRef.current && window.innerWidth >= 768) {
            gsap.to(sidebarRef.current, {
                width: isExpanded ? 280 : 90,
                duration: 0.5,
                ease: "expo.out"
            });
        }
    }, [isExpanded]);

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const newCust = { ...formData, id: customers.length + 1, location: 'Cloud_Node' };
        setCustomers([...customers, newCust]);
        setIsFormOpen(false);
        setFormData({ name: '', email: '', tier: 'Elite', phone: '' });
    };

    const navItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={22} /> },
        { name: 'Customers', icon: <Users size={22} /> },
        { name: 'Analytics', icon: <TrendingUp size={22} /> },
        { name: 'Settings', icon: <Settings size={22} /> },
    ];

    const RenderContent = () => {
        switch (activeTab) {
            case 'Dashboard':
                return (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 md:space-y-8">
                        {/* Advanced Glassy Boxes */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
                            {[
                                { label: 'Net Revenue', val: '$128.4K', icon: <DollarSign size={20} />, trend: '+12%', color: 'blue' },
                                { label: 'Total Sales', val: '1,240', icon: <Target size={20} />, trend: '+4%', color: 'emerald' },
                                { label: 'Active Clients', val: '892', icon: <Users size={20} />, trend: '+18%', color: 'purple' },
                                { label: 'System Load', val: '24%', icon: <Zap size={20} />, trend: 'Stable', color: 'amber' },
                            ].map((s, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    className="bg-white p-6 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between h-40 md:h-44 relative overflow-hidden group"
                                >
                                    <div className="flex justify-between items-center relative z-10">
                                        <div className={`p-3 bg-${s.color}-50 text-${s.color}-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300`}>
                                            {s.icon}
                                        </div>
                                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-widest">{s.trend}</span>
                                    </div>
                                    <div className="relative z-10">
                                        <p className="text-slate-400 font-bold text-[11px] uppercase tracking-[0.2em] mb-1">{s.label}</p>
                                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tighter">{s.val}</h2>
                                    </div>
                                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                                        {s.icon}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Professional Trading Style Candle Graph */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-[#0a0f1e] p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl relative overflow-hidden"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-4">
                                <div>
                                    <h3 className="text-white text-lg font-bold flex items-center gap-3">
                                        <div className="w-1.5 h-6 bg-blue-500 rounded-full" /> Market Analytics
                                    </h3>
                                    <p className="text-slate-500 text-xs mt-1 font-medium tracking-wide">Real-time performance index</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-sm" /><span className="text-[10px] text-slate-400 font-bold uppercase">Up</span></div>
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded-sm" /><span className="text-[10px] text-slate-400 font-bold uppercase">Down</span></div>
                                </div>
                            </div>

                            <div className="flex items-end gap-2 md:gap-3 h-40 md:h-52 px-2 relative overflow-x-auto no-scrollbar mask-gradient">
                                {[
                                    { h: 70, w: 20, type: 'up' }, { h: 50, w: 10, type: 'down' }, { h: 85, w: 30, type: 'up' },
                                    { h: 60, w: 15, type: 'up' }, { h: 45, w: 5, type: 'down' }, { h: 80, w: 25, type: 'up' },
                                    { h: 55, w: 12, type: 'down' }, { h: 95, w: 40, type: 'up' }, { h: 70, w: 18, type: 'down' },
                                    { h: 110, w: 45, type: 'up' }, { h: 90, w: 35, type: 'up' }, { h: 65, w: 22, type: 'down' }
                                ].map((candle, i) => (
                                    <div key={i} className="flex-1 min-w-[20px] md:min-w-0 flex flex-col items-center group relative h-full justify-end">
                                        {/* Wick */}
                                        <motion.div
                                            initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ delay: i * 0.05 }}
                                            className={`w-[1px] absolute bottom-0 mb-4 opacity-30 ${candle.type === 'up' ? 'bg-emerald-400' : 'bg-red-400'}`}
                                            style={{ height: `${candle.h + 10}%` }}
                                        />
                                        {/* Candle Body */}
                                        <motion.div
                                            initial={{ scaleY: 0 }}
                                            animate={{ scaleY: 1 }}
                                            transition={{ delay: i * 0.08, type: "spring", stiffness: 100 }}
                                            className={`w-full rounded-sm origin-bottom z-10 cursor-pointer transition-all duration-300 group-hover:brightness-125 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] ${candle.type === 'up' ? 'bg-emerald-500' : 'bg-red-500'}`}
                                            style={{ height: `${candle.h}%` }}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-8 px-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest border-t border-white/5 pt-6 overflow-x-auto">
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m} className="min-w-[30px] text-center">{m}</span>)}
                            </div>
                        </motion.div>
                    </motion.div>
                );
            case 'Customers':
                return (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[600px]">
                                <thead className="bg-slate-50/50 border-b border-slate-100">
                                    <tr>
                                        <th className="p-6 md:p-8 text-[11px] font-bold uppercase text-slate-400 tracking-widest">Client Entity</th>
                                        <th className="p-6 md:p-8 text-[11px] font-bold uppercase text-slate-400 tracking-widest">Network_Mail</th>
                                        <th className="p-6 md:p-8 text-[11px] font-bold uppercase text-slate-400 tracking-widest text-right">Tier</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {customers.map((c) => (
                                        <motion.tr whileHover={{ backgroundColor: "#f8fafc" }} key={c.id} className="transition-colors group cursor-pointer">
                                            <td className="p-6 md:p-8 flex items-center gap-5">
                                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                                    {c.name[0]}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 text-[14px] md:text-[16px] tracking-tight">{c.name}</p>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">SID_{c.id}092</p>
                                                </div>
                                            </td>
                                            <td className="p-6 md:p-8 text-sm font-semibold text-slate-600 tracking-tight">{c.email}</td>
                                            <td className="p-6 md:p-8 text-right font-black text-[11px] text-blue-600 uppercase tracking-widest">{c.tier}</td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            <style>
                {`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
                * { font-family: 'Poppins', sans-serif !important; }
                .no-scrollbar::-webkit-scrollbar { display: none; }
                body { background-color: #fcfdfe; }`}
            </style>

            <div className="flex h-screen overflow-hidden text-slate-800">

                {/* ADVANCED SIDEBAR (DESKTOP) */}
                <aside ref={sidebarRef} onMouseEnter={() => setIsExpanded(true)} onMouseLeave={() => setIsExpanded(false)}
                    className="hidden md:flex h-full bg-[#0a0f1e] text-white flex-col z-50 shadow-2xl relative transition-all duration-300"
                >
                    <div className="h-24 flex items-center px-7 border-b border-white/5 shrink-0">
                        <div className="bg-blue-600 p-2.5 rounded-2xl shadow-[0_0_20px_rgba(37,99,235,0.4)]"><ShieldCheck size={24} /></div>
                        {isExpanded && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="ml-4 font-bold text-xl tracking-tighter uppercase italic">Pawan.io</motion.span>}
                    </div>

                    <nav className="flex-1 px-4 py-10 space-y-3 overflow-y-auto no-scrollbar">
                        {navItems.map((item) => (
                            <button key={item.name} onClick={() => setActiveTab(item.name)}
                                className={`w-full flex items-center p-4 rounded-2xl transition-all duration-300 group ${activeTab === item.name ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/40' : 'text-slate-500 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <div className="shrink-0">{item.icon}</div>
                                {isExpanded && <span className="ml-5 font-bold text-[14px] tracking-tight whitespace-nowrap uppercase tracking-widest">{item.name}</span>}
                            </button>
                        ))}
                    </nav>

                    <div className="p-8 border-t border-white/5">
                        <button className="flex items-center text-slate-500 hover:text-red-400 transition-all font-bold text-xs uppercase tracking-widest">
                            <LogOut size={20} />
                            {isExpanded && <span className="ml-4">Logout</span>}
                        </button>
                    </div>
                </aside>

                {/* MOBILE BOTTOM NAVIGATION */}
                <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0f1e]/90 backdrop-blur-xl border-t border-white/10 z-50 px-6 py-4 flex justify-between items-center pb-safe-area">
                    {navItems.map((item) => (
                        <button key={item.name} onClick={() => setActiveTab(item.name)}
                            className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === item.name ? 'text-blue-500' : 'text-slate-500'}`}
                        >
                            <div className={`p-2 rounded-xl ${activeTab === item.name ? 'bg-blue-500/20' : ''}`}>
                                {item.icon}
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wide">{item.name}</span>
                        </button>
                    ))}
                    <button className="flex flex-col items-center gap-1 text-slate-500">
                        <div className="p-2">
                            <LogOut size={22} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wide">Exit</span>
                    </button>
                </div>


                {/* MAIN CONTENT AREA */}
                <main className={`flex-1 overflow-y-auto no-scrollbar relative p-6 md:p-12 mb-24 md:mb-0 transition-all duration-500 ${isExpanded ? 'md:opacity-30 md:blur-md md:scale-[0.985] md:origin-left' : ''}`}>
                    <div className="max-w-7xl mx-auto">
                        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-0">
                            <div>
                                <p className="text-blue-600 font-bold text-[10px] md:text-[11px] tracking-[0.5em] mb-3 uppercase">// SYSTEM_{activeTab.toUpperCase()}</p>
                                <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 leading-none">{activeTab}</h1>
                            </div>
                            <button onClick={() => setIsFormOpen(true)} className="w-full md:w-auto bg-slate-900 hover:bg-blue-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-[2rem] font-bold text-xs tracking-widest flex items-center justify-center gap-3 shadow-2xl transition-all active:scale-95">
                                <Plus size={20} strokeWidth={3} /> NEW_ENTRY
                            </button>
                        </header>

                        <RenderContent />
                    </div>
                </main>

                {/* WORKING SLIDE-IN FORM */}
                <AnimatePresence>
                    {isFormOpen && (
                        <>
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsFormOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100]" />
                            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
                                className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl p-8 md:p-12 flex flex-col border-l border-slate-100"
                            >
                                <div className="flex justify-between items-center mb-12 md:mb-16">
                                    <h3 className="text-2xl font-bold text-slate-900 uppercase tracking-tighter italic">Initialization_</h3>
                                    <button onClick={() => setIsFormOpen(false)} className="p-3 hover:bg-slate-100 rounded-2xl transition-all text-slate-400"><X size={24} /></button>
                                </div>
                                <form onSubmit={handleFormSubmit} className="space-y-6 md:space-y-8 flex-1 overflow-y-auto no-scrollbar pr-2 pb-24 md:pb-0">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">Entity Name</label>
                                        <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl md:rounded-3xl p-4 md:p-5 focus:border-blue-600 focus:bg-white outline-none font-bold text-[16px] transition-all" placeholder="Enter Name..." />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">Secure Mail</label>
                                        <input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl md:rounded-3xl p-4 md:p-5 focus:border-blue-600 focus:bg-white outline-none font-bold text-[16px] transition-all" placeholder="email@node.com" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">Clearance</label>
                                            <select value={formData.tier} onChange={(e) => setFormData({ ...formData, tier: e.target.value })} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl md:rounded-3xl p-4 md:p-5 outline-none font-bold text-[16px] appearance-none text-blue-600">
                                                <option>Elite</option><option>Premium</option><option>Basic</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">Phone</label>
                                            <input required type="text" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl md:rounded-3xl p-4 md:p-5 font-bold text-[16px] outline-none" placeholder="+91..." />
                                        </div>
                                    </div>
                                    <button type="submit" className="w-full bg-blue-600 text-white py-5 md:py-6 rounded-[2rem] font-bold text-sm uppercase tracking-[0.2em] hover:bg-blue-700 shadow-[0_20px_40px_rgba(37,99,235,0.3)] transition-all flex items-center justify-center gap-3 mt-8 md:mt-10">
                                        <Save size={20} strokeWidth={3} /> COMMIT_DATABASE
                                    </button>
                                </form>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
};

export default AdvancedDashboard;