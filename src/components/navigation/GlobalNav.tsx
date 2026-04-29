import { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ChevronDown, User, LayoutGrid, BookOpen, Microscope, Radio, Users, Settings, ChevronRight, Layers, Cpu, Globe, Activity } from 'lucide-react';

export default function GlobalNav() {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const navRef = useRef<HTMLDivElement>(null);

    const courseCategories = [
        {
            name: 'Foundations',
            icon: <BookOpen className="w-3.5 h-3.5" />,
            items: [
                { name: 'Linux', path: '/foundations/linux' },
                { name: 'Git', path: '/foundations/git' }
            ]
        },
        {
            name: 'Containers',
            icon: <Layers className="w-3.5 h-3.5" />,
            items: [
                { name: 'Docker', path: '/containers/docker' }
            ]
        },
        {
            name: 'Infrastructure',
            icon: <Cpu className="w-3.5 h-3.5" />,
            items: [
                { name: 'Terraform', path: '/infrastructure/terraform' }
            ]
        },
        {
            name: 'Orchestration',
            icon: <Globe className="w-3.5 h-3.5" />,
            items: [
                { name: 'Kubernetes', path: '/orchestration/kubernetes' },
                { name: 'Helm', path: '/orchestration/helm' }
            ]
        },
        {
            name: 'CI/CD',
            icon: <Activity className="w-3.5 h-3.5" />,
            items: [
                { name: 'GitHub Actions', path: '/cicd/github-actions' },
                { name: 'Jenkins', path: '/cicd/jenkins' },
                { name: 'Azure DevOps', path: '/cicd/azure-devops' }
            ]
        }
    ];

    const mainNavLinks = [
        { name: 'Dashboard', path: '/', icon: <Terminal className="w-4 h-4" /> },
        { name: 'Courses', type: 'dropdown', icon: <LayoutGrid className="w-4 h-4" /> },
        { name: 'Labs', path: '/labs', icon: <Microscope className="w-4 h-4" /> },
        { name: 'Audio Lessons', path: '/audio', icon: <Radio className="w-4 h-4" /> },
        { name: 'Community', path: '/community', icon: <Users className="w-4 h-4" /> },
        { name: 'Account', path: '/account', icon: <Settings className="w-4 h-4" /> }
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
            <NavLink
                to="/"
                className="flex items-center justify-start w-48 shrink-0 group"
                aria-label="DevOps Dojo home"
            >
                <img
                    src="/logo.png"
                    alt="DevOps Dojo"
                    width={54}
                    height={54}
                    className="block h-[54px] w-[54px] shrink-0 object-contain drop-shadow-[0_0_14px_rgba(34,230,122,0.55)] group-hover:drop-shadow-[0_0_22px_rgba(34,230,122,0.85)] group-hover:scale-105 transition-all duration-300"
                    loading="eager"
                    decoding="async"
                />
            </NavLink>

            {/* Main Navigation */}
            <nav className="flex-1 flex justify-center items-center gap-1.5">
                {mainNavLinks.map((link) => (
                    link.type === 'dropdown' ? (
                        <div key={link.name} className="relative">
                            <button
                                onClick={() => setOpenDropdown(openDropdown === link.name ? null : link.name)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                                    openDropdown === link.name
                                        ? 'text-dojo-neon-emerald bg-dojo-neon-emerald/10 shadow-[0_0_15px_rgba(34,230,122,0.1)]' 
                                        : 'text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated'
                                }`}
                            >
                                <span className="opacity-70">{link.icon}</span>
                                {link.name}
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openDropdown === link.name ? 'rotate-180 text-dojo-neon-emerald' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {openDropdown === link.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 12, scale: 0.95 }}
                                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[480px] bg-dojo-surface-elevated/95 backdrop-blur-3xl border border-dojo-divider rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden p-5 grid grid-cols-2 gap-x-8 gap-y-6 z-50 origin-top"
                                    >
                                        {courseCategories.map((category) => (
                                            <div key={category.name} className="flex flex-col gap-2.5">
                                                <div className="flex items-center gap-2 px-1">
                                                    <div className="p-1 rounded bg-white/5 text-dojo-text-secondary">
                                                        {category.icon}
                                                    </div>
                                                    <h3 className="text-[11px] uppercase tracking-widest text-dojo-text-secondary font-bold">
                                                        {category.name}
                                                    </h3>
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    {category.items.map((item) => (
                                                        <NavLink
                                                            key={item.name}
                                                            to={item.path}
                                                            onClick={() => setOpenDropdown(null)}
                                                            className={({ isActive }) => `group text-left px-3 py-2 rounded-xl text-[13px] transition-all flex items-center justify-between ${
                                                                isActive 
                                                                    ? 'bg-dojo-neon-emerald/15 text-dojo-neon-emerald font-semibold' 
                                                                    : 'text-dojo-text-primary hover:bg-white/5 hover:text-white'
                                                            }`}
                                                        >
                                                            {({ isActive }) => (
                                                                <>
                                                                    <div className="flex items-center gap-2.5">
                                                                        <div className={`w-1.5 h-1.5 rounded-full transition-all ${isActive ? 'bg-dojo-neon-emerald shadow-[0_0_8px_rgba(34,230,122,0.6)]' : 'bg-dojo-text-secondary/20 group-hover:bg-dojo-text-secondary/40'}`} />
                                                                        {item.name}
                                                                    </div>
                                                                    <ChevronRight className={`w-3 h-3 opacity-0 -translate-x-2 transition-all group-hover:opacity-50 group-hover:translate-x-0 ${isActive ? 'opacity-30' : ''}`} />
                                                                </>
                                                            )}
                                                        </NavLink>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <NavLink 
                            key={link.name}
                            to={link.path || '/'} 
                            className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                                isActive ? 'text-dojo-neon-emerald bg-dojo-neon-emerald/10 shadow-[0_0_15px_rgba(34,230,122,0.1)]' : 'text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated'
                            }`}
                        >
                            <span className="opacity-70">{link.icon}</span>
                            {link.name}
                        </NavLink>
                    )
                ))}
            </nav>

            {/* Right Profile */}
            <div className="flex items-center gap-4 w-48 justify-end">
                <div className="h-6 w-px bg-dojo-divider" />

                <NavLink to="/account" className="flex items-center gap-3 text-dojo-text-primary hover:text-white transition-all group">
                    <div className="hidden lg:flex flex-col items-end">
                        <span className="text-xs font-semibold leading-tight">Guest Operator</span>
                        <span className="text-[10px] text-dojo-neon-emerald font-bold tracking-wide uppercase opacity-80">Rank: Initiate</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-dojo-surface-elevated flex items-center justify-center border border-dojo-divider group-hover:border-dojo-neon-emerald/50 transition-all shadow-xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-dojo-neon-emerald/10 to-transparent" />
                        <User className="w-5 h-5 text-dojo-text-secondary group-hover:text-dojo-neon-emerald relative z-10" />
                    </div>
                </NavLink>
            </div>
        </header>
    );
}
