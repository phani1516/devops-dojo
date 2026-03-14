import { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ChevronDown, User, AudioLines, Users, LayoutDashboard, Compass, Layers } from 'lucide-react';

export default function GlobalNav() {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const navRef = useRef<HTMLDivElement>(null);

    const menuItems = [
        {
            category: 'CLI',
            icon: <Terminal className="w-4 h-4" />,
            items: [
                { name: 'Linux', path: '/cli/linux' },
                { name: 'Git', path: '/cli/git' },
                { name: 'Terraform', path: '/cli/terraform' }
            ]
        },
        {
            category: 'CI/CD',
            icon: <Layers className="w-4 h-4" />,
            items: [
                { name: 'Jenkins', path: '/cicd/jenkins' },
                { name: 'Azure DevOps', path: '/cicd/azure' }
            ]
        },
        {
            category: 'Orchestration',
            icon: <Compass className="w-4 h-4" />,
            items: [
                { name: 'Docker', path: '/orch/docker' },
                { name: 'Kubernetes', path: '/orch/kubernetes' }
            ]
        }
    ];

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setOpenDropdown(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header ref={navRef} className="h-16 shrink-0 border-b border-dojo-divider bg-dojo-surface/80 backdrop-blur-xl flex items-center justify-between px-6 z-50 relative shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-3 w-64 group">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-dojo-surface-elevated border border-dojo-neon-emerald/30 shadow-[0_0_15px_rgba(34,230,122,0.15)] group-hover:shadow-[0_0_20px_rgba(34,230,122,0.3)] transition-shadow">
                    <Terminal className="w-5 h-5 text-dojo-neon-emerald" />
                </div>
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-dojo-neon-emerald transition-colors">DEVOPS DOJO</h1>
                </div>
            </NavLink>

            {/* Main Navigation */}
            <nav className="flex-1 flex justify-center items-center gap-1 lg:gap-2">
                <NavLink 
                    to="/" 
                    className={({ isActive }) => `px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                        isActive ? 'text-dojo-neon-emerald bg-dojo-neon-emerald/10' : 'text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated'
                    }`}
                >
                    Home
                </NavLink>

                {menuItems.map((menu) => (
                    <div key={menu.category} className="relative">
                        <button
                            onClick={() => setOpenDropdown(openDropdown === menu.category ? null : menu.category)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                                openDropdown === menu.category
                                    ? 'text-dojo-neon-emerald bg-dojo-neon-emerald/10' 
                                    : 'text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated'
                            }`}
                        >
                            <span className="opacity-70">{menu.icon}</span>
                            {menu.category}
                            <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${openDropdown === menu.category ? 'rotate-180 text-dojo-neon-emerald' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {openDropdown === menu.category && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.15, ease: "easeOut" }}
                                    className="absolute top-full left-0 mt-3 w-56 bg-dojo-surface-elevated backdrop-blur-3xl border border-dojo-divider rounded-xl shadow-2xl overflow-hidden py-2 pl-1 pr-1 flex flex-col z-50 origin-top"
                                >
                                    {menu.items.map((item) => (
                                        <NavLink
                                            key={item.name}
                                            to={item.path}
                                            onClick={() => setOpenDropdown(null)}
                                            className={({ isActive }) => `text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
                                                isActive 
                                                    ? 'bg-dojo-neon-emerald/15 text-dojo-neon-emerald font-semibold' 
                                                    : 'text-dojo-text-primary hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <div className={`w-1.5 h-1.5 rounded-full ${item.name === 'Linux' ? 'bg-dojo-neon-emerald animate-pulse' : 'bg-dojo-text-secondary/30'}`} />
                                            {item.name}
                                        </NavLink>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
                
                <div className="w-px h-5 bg-dojo-divider mx-2" />
                
                <NavLink 
                    to="/labs" 
                    className={({ isActive }) => `px-4 py-2 rounded-lg transition-colors text-sm font-medium flex items-center gap-2 ${
                        isActive ? 'text-dojo-neon-cyan bg-dojo-neon-cyan/10' : 'text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated'
                    }`}
                >
                    <LayoutDashboard className="w-4 h-4 opacity-70" />
                    Labs
                </NavLink>
            </nav>

            {/* Right Tools & Auth */}
            <div className="flex items-center gap-3 w-64 justify-end">
                <NavLink to="/community" className="p-2 text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated rounded-lg transition-colors" title="Community">
                    <Users className="w-5 h-5" />
                </NavLink>
                
                <NavLink to="/audio" className="p-2 text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated rounded-lg transition-colors" title="Audio Lessons">
                    <AudioLines className="w-5 h-5" />
                </NavLink>

                <div className="h-6 w-px bg-dojo-divider ml-1 mr-1" />

                <NavLink to="/account" className="flex items-center gap-3 pl-2 text-dojo-text-primary hover:text-white transition-colors group">
                    <div className="w-9 h-9 rounded-full bg-dojo-surface flex items-center justify-center border border-dojo-divider group-hover:border-dojo-neon-cyan/50 transition-colors">
                        <User className="w-4 h-4 text-dojo-text-secondary group-hover:text-dojo-neon-cyan" />
                    </div>
                    <div className="flex flex-col items-start pr-2">
                        <span className="text-sm font-semibold leading-tight">Guest</span>
                        <span className="text-[10px] text-dojo-neon-emerald leading-tight">Beginner</span>
                    </div>
                </NavLink>
            </div>
        </header>
    );
}
