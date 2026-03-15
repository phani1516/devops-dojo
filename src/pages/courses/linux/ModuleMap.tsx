import { useNavigate } from 'react-router-dom';
import { Terminal, Shield, Cpu, Activity, PlayCircle, Lock, LayoutGrid, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock progress state - this would come from a global store/context later
const progressState = {
    completedModules: [1], // Only module 1 is "done"
    unlockedModules: [1, 2], // Modules 1 and 2 are playable
};

const curriculumData = [
    {
        section: "Foundations",
        description: "The absolute basics of moving around the system.",
        modules: [
            { id: 1, title: "1. Terminal Orientation", commands: "pwd, ls, cd", time: "15m" },
            { id: 2, title: "2. File & Directory Creation", commands: "mkdir, rmdir, touch", time: "20m" },
            { id: 3, title: "3. File Operations", commands: "cp, mv, rm, ln", time: "25m" },
            { id: 4, title: "4. Reading & Output", commands: "cat, echo, more, less", time: "20m" },
        ]
    },
    {
        section: "Daily CLI Work",
        description: "Filtering, finding, and zipping data like a pro.",
        modules: [
            { id: 5, title: "5. Text Filtering & Editing", commands: "grep, awk, sed", time: "45m" },
            { id: 6, title: "6. Searching & Discovery", commands: "find, locate, file", time: "30m" },
            { id: 7, title: "7. Archiving & Compression", commands: "tar, gzip, zip", time: "25m" },
        ]
    },
    {
        section: "Systems & Operations",
        description: "Managing the core of the Linux machine.",
        modules: [
            { id: 8, title: "8. Permissions & Ownership", commands: "chmod, chown", time: "35m" },
            { id: 9, title: "9. User Privilege Management", commands: "useradd, passwd, sudo", time: "30m" },
            { id: 10, title: "10. Process Monitoring", commands: "ps, top, htop, kill", time: "40m" },
            { id: 11, title: "11. System Health", commands: "free, vmstat, uptime", time: "20m" },
            { id: 12, title: "12. Storage & Disks", commands: "df, du, lsblk, fdisk, LVM", time: "50m" },
            { id: 13, title: "13. Services & Logs", commands: "systemctl, journalctl", time: "45m" },
        ]
    },
    {
        section: "Troubleshooting & Admin",
        description: "Advanced networking and diagnostics.",
        modules: [
            { id: 14, title: "14. Networking", commands: "ip, ss, netstat, ping...", time: "55m" },
            { id: 15, title: "15. Security & Packet Analysis", commands: "tcpdump, iptables, ufw, sshd", time: "60m" },
            { id: 16, title: "16. Diagnostics & Tuning", commands: "strace, lsof, iostat, sysctl", time: "60m" },
            { id: 17, title: "FINAL EXAM: Lab & Quiz", commands: "Comprehensive Sandbox", time: "120m", isChallenge: true },
        ]
    }
];

export default function ModuleMap() {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <div className="min-h-full pb-32 pt-12 px-6 lg:px-12 max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-2 text-sm text-dojo-text-secondary mb-6">
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
                    <span>/</span>
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/foundations/linux')}>Linux</span>
                    <span>/</span>
                    <span className="text-dojo-neon-emerald">Module Map</span>
                </div>
                
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <LayoutGrid className="w-8 h-8 text-dojo-neon-emerald" />
                    Linux Curriculum Map
                </h1>
                <p className="text-dojo-text-secondary">Complete modules sequentially to unlock advanced operations.</p>
            </div>

            {/* Curriculum Sections */}
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-16"
            >
                {curriculumData.map((section, sIndex) => (
                    <div key={sIndex} className="relative">
                        
                        {/* Section Header */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-dojo-surface-elevated border border-dojo-divider flex items-center justify-center shrink-0">
                                {sIndex === 0 && <Terminal className="w-5 h-5 text-dojo-neon-emerald" />}
                                {sIndex === 1 && <Activity className="w-5 h-5 text-dojo-neon-cyan" />}
                                {sIndex === 2 && <Cpu className="w-5 h-5 text-purple-400" />}
                                {sIndex === 3 && <Shield className="w-5 h-5 text-dojo-warning" />}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{section.section}</h2>
                                <p className="text-sm text-dojo-text-secondary">{section.description}</p>
                            </div>
                        </div>

                        {/* Grid of Modules */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pl-4 md:pl-16">
                            {/* Connecting vertical line (desktop) */}
                            <div className="hidden md:block absolute left-6 top-16 bottom-0 w-px bg-dojo-divider z-[-1]" />
                            
                            {section.modules.map((mod) => {
                                const isUnlocked = progressState.unlockedModules.includes(mod.id) || mod.id === 1;
                                const isCompleted = progressState.completedModules.includes(mod.id);
                                const isNext = isUnlocked && !isCompleted && mod.id === Math.max(...progressState.unlockedModules);
                                
                                return (
                                    <motion.div 
                                        variants={itemVariants}
                                        key={mod.id}
                                        onClick={() => isUnlocked && navigate(`/foundations/linux/module/${mod.id}/slide/1`)}
                                        className={`relative group rounded-xl p-5 border transition-all duration-300 ${
                                            isUnlocked 
                                                ? 'bg-dojo-surface hover:bg-dojo-surface-elevated cursor-pointer hover:border-dojo-neon-emerald/50 hover:shadow-[0_0_20px_rgba(34,230,122,0.1)]' 
                                                : 'bg-dojo-bg-primary/50 opacity-60 cursor-not-allowed border-dojo-divider'
                                        } ${isNext ? 'border-dojo-neon-emerald shadow-[0_0_15px_rgba(34,230,122,0.15)] ring-1 ring-dojo-neon-emerald/50' : 'border-dojo-divider'}`}
                                    >
                                        
                                        {/* Status Badge Top Right */}
                                        <div className="absolute top-4 right-4">
                                            {isCompleted && <CheckCircle2 className="w-5 h-5 text-dojo-neon-emerald" />}
                                            {!isUnlocked && <Lock className="w-4 h-4 text-dojo-text-secondary" />}
                                        </div>

                                        {/* Module Content */}
                                        {mod.isChallenge ? (
                                            <div className="mb-3 w-8 h-8 rounded-lg bg-dojo-warning/20 border border-dojo-warning flex items-center justify-center text-dojo-warning">
                                                <Shield className="w-4 h-4" />
                                            </div>
                                        ) : (
                                            <div className={`mb-3 w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold ${
                                                isCompleted ? 'bg-dojo-neon-emerald/20 border-dojo-neon-emerald text-dojo-neon-emerald' : 
                                                isNext ? 'bg-dojo-neon-emerald border-dojo-neon-emerald text-dojo-bg-primary' :
                                                isUnlocked ? 'bg-dojo-surface-elevated border-dojo-divider text-dojo-text-primary' :
                                                'bg-dojo-bg-primary border-dojo-divider text-dojo-text-secondary'
                                            }`}>
                                                {mod.id}
                                            </div>
                                        )}

                                        <h3 className={`font-bold mb-1 pr-6 ${isUnlocked ? 'text-white' : 'text-dojo-text-secondary'}`}>
                                            {mod.title}
                                        </h3>
                                        
                                        <p className="text-xs font-mono text-dojo-neon-cyan/70 mb-4 line-clamp-1 h-4">
                                            {isUnlocked ? mod.commands : '•••••••••••••'}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xs font-medium text-dojo-text-secondary flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {mod.time}
                                            </span>
                                            
                                            {isUnlocked && !isCompleted && (
                                                <button className={`flex items-center gap-1 text-xs font-bold transition-colors ${isNext ? 'text-dojo-neon-emerald group-hover:text-dojo-neon-glow' : 'text-dojo-text-secondary group-hover:text-white'}`}>
                                                    <PlayCircle className="w-4 h-4" />
                                                    {isNext ? 'START' : 'ENTER'}
                                                </button>
                                            )}
                                        </div>
                                        
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
