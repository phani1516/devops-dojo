import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Grip, Home, BookOpen, Terminal, Box, Cloud, Settings, X, Activity } from 'lucide-react';

export default function DojoSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const apps = [
        { name: 'Dashboard', icon: Home, path: '/', color: 'text-dojo-neon-emerald' },
        { name: 'Linux', icon: Terminal, path: '/foundations/linux', color: 'text-[#22E67A]' },
        { name: 'Docker', icon: Box, path: '/containers/docker', color: 'text-[#29C7FF]' },
        { name: 'Kubernetes', icon: Cloud, path: '/orchestration/kubernetes', color: 'text-[#845EC2]' },
        { name: 'Terraform', icon: Settings, path: '/infrastructure/terraform', color: 'text-[#F5B942]' },
        { name: 'CI/CD', icon: Activity, path: '/cicd/github-actions', color: 'text-[#FF6B6B]' },
        { name: 'Labs', icon: BookOpen, path: '/labs', color: 'text-dojo-text-secondary' },
    ];

    return (
        <div className="fixed top-3 right-4 z-[100]">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md bg-dojo-surface/80 hover:bg-dojo-surface-elevated border border-dojo-divider backdrop-blur-md transition-all text-dojo-text-secondary hover:text-white"
                aria-label="App Switcher"
            >
                {isOpen ? <X className="w-5 h-5" /> : <Grip className="w-5 h-5" />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div
                            className="fixed inset-0 z-[90]"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.95 }}
                            transition={{ duration: 0.15, ease: 'easeOut' }}
                            className="absolute top-12 right-0 w-64 bg-dojo-surface border border-dojo-divider rounded-xl shadow-2xl z-[100] p-4"
                        >
                            <div className="mb-3">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-dojo-text-secondary">Dojo Switcher</h3>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {apps.map((app) => (
                                    <button
                                        key={app.name}
                                        onClick={() => {
                                            navigate(app.path);
                                            setIsOpen(false);
                                        }}
                                        className="flex flex-col items-center justify-center p-3 rounded-lg hover:bg-dojo-bg-primary border border-transparent hover:border-dojo-divider transition-all group"
                                    >
                                        <app.icon className={`w-6 h-6 mb-2 ${app.color} group-hover:scale-110 transition-transform`} />
                                        <span className="text-[10px] font-medium text-dojo-text-secondary group-hover:text-white text-center">
                                            {app.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
