import { useNavigate } from 'react-router-dom';
import { Terminal, Target, Award, Flame, Zap, BarChart3, Database, Shield, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Progress Data - Highlighting both breadth (categories) and depth (commands mastered)
const progressData = {
    overview: {
        completionPercent: 24,
        totalModules: 17,
        completedModules: 4,
        streakDays: 3,
        totalXp: 1250,
        timeSpent: "2h 15m"
    },
    categories: [
        { name: "Foundations", icon: Terminal, completed: 4, total: 4, color: "text-dojo-neon-emerald", border: "border-dojo-neon-emerald", bg: "bg-dojo-neon-emerald" },
        { name: "Daily Operations", icon: Zap, completed: 0, total: 3, color: "text-dojo-neon-cyan", border: "border-dojo-divider", bg: "bg-dojo-bg-primary" },
        { name: "Systems Admin", icon: Database, completed: 0, total: 6, color: "text-purple-400", border: "border-dojo-divider", bg: "bg-dojo-bg-primary" },
        { name: "Networking & Security", icon: Shield, completed: 0, total: 4, color: "text-dojo-warning", border: "border-dojo-divider", bg: "bg-dojo-bg-primary" }
    ],
    recentAchievements: [
        { title: "First Blood", desc: "Completed Terminal Orientation", date: "Today" },
        { title: "File Manipulator", desc: "Passed the Filesystem Challenge", date: "Yesterday" },
        { title: "Perfect Score", desc: "Aced the Foundations Quiz", date: "Today" }
    ],
    commandMastery: [
        { cmd: "pwd", lvl: 100 },
        { cmd: "ls", lvl: 100 },
        { cmd: "cd", lvl: 90 },
        { cmd: "mkdir", lvl: 80 },
        { cmd: "rm", lvl: 75 },
        { cmd: "cp", lvl: 60 },
        { cmd: "grep", lvl: 0 },
        { cmd: "chmod", lvl: 0 }
    ]
};

export default function LinuxProgress() {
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
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/foundations/linux')}>Linux</span>
                    <span>/</span>
                    <span className="text-dojo-neon-emerald">Progress Report</span>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                            <BarChart3 className="w-8 h-8 text-dojo-neon-cyan" />
                            Operator Analytics
                        </h1>
                        <p className="text-dojo-text-secondary">Track your mastery across the Linux SysOps curriculum.</p>
                    </div>
                    
                    <button 
                        onClick={() => navigate('/foundations/linux/map')}
                        className="bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] px-6 py-3 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(34,230,122,0.3)] flex justify-center items-center gap-2"
                    >
                        Resume Training
                        <Terminal className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Column: Core Stats & Achievements */}
                <div className="lg:col-span-1 space-y-8">
                    
                    {/* Hero Stat Box */}
                    <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-dojo-neon-emerald/5 rounded-full blur-3xl group-hover:bg-dojo-neon-emerald/10 transition-colors" />
                        
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 rounded-xl bg-dojo-surface-elevated border border-dojo-divider flex items-center justify-center">
                                <Target className="w-6 h-6 text-dojo-neon-emerald" />
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold text-dojo-text-secondary uppercase tracking-widest mb-1">Total Completion</p>
                                <p className="text-4xl font-bold text-white">{progressData.overview.completionPercent}%</p>
                            </div>
                        </div>

                        <div className="w-full h-2 bg-dojo-bg-primary rounded-full overflow-hidden border border-dojo-divider mb-6">
                            <div 
                                className="h-full bg-dojo-neon-emerald rounded-full" 
                                style={{ width: `${progressData.overview.completionPercent}%` }} 
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#0B1020] p-3 rounded-lg border border-dojo-divider">
                                <p className="text-xs text-dojo-text-secondary mb-1">Modules</p>
                                <p className="text-lg font-semibold text-white">{progressData.overview.completedModules} <span className="text-sm text-dojo-text-secondary font-normal">/ {progressData.overview.totalModules}</span></p>
                            </div>
                            <div className="bg-[#0B1020] p-3 rounded-lg border border-dojo-divider">
                                <p className="text-xs text-dojo-text-secondary mb-1">Total XP</p>
                                <p className="text-lg font-semibold text-dojo-neon-cyan">{progressData.overview.totalXp}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Streak Box */}
                    <motion.div variants={itemVariants} className="glass-panel-elevated p-6 rounded-2xl flex items-center gap-5">
                        <div className="w-14 h-14 rounded-full bg-orange-500/20 border-2 border-orange-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                            <Flame className="w-6 h-6 text-orange-400" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">{progressData.overview.streakDays} Day Streak!</h3>
                            <p className="text-sm text-dojo-text-secondary">Keep the momentum going.</p>
                        </div>
                    </motion.div>

                    {/* Recent Achievements */}
                    <motion.div variants={itemVariants} className="glass-panel p-6 rounded-2xl">
                        <h3 className="text-sm font-bold text-dojo-text-secondary uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            Recent Badges
                        </h3>
                        <div className="space-y-4">
                            {progressData.recentAchievements.map((ach, idx) => (
                                <div key={idx} className="flex gap-4 items-start">
                                    <div className="w-10 h-10 rounded-lg bg-[#0B1020] border border-dojo-neon-emerald/30 flex items-center justify-center shrink-0">
                                        <Hexagon className="w-5 h-5 text-dojo-neon-emerald" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white">{ach.title}</p>
                                        <p className="text-xs text-dojo-text-secondary">{ach.desc}</p>
                                    </div>
                                    <span className="text-[10px] text-dojo-text-secondary ml-auto pt-1">{ach.date}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>

                {/* Right Column: Curriculum Breadth & Command Depth */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* Curriculum Breadth (Categories) */}
                    <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl">
                        <h3 className="text-lg font-bold text-white mb-6">Curriculum Breadth</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {progressData.categories.map((cat, idx) => {
                                const Icon = cat.icon;
                                const isDone = cat.completed === cat.total;
                                const isStarted = cat.completed > 0;
                                
                                return (
                                    <div key={idx} className={`p-5 rounded-xl border ${isDone ? 'bg-dojo-success/5 border-dojo-success/30' : 'bg-[#0B1020] border-dojo-divider'}`}>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${isStarted ? cat.bg + '/20 ' + cat.color + ' ' + cat.border : 'bg-dojo-surface text-dojo-text-secondary border-dojo-divider'}`}>
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                                <span className={`font-semibold ${isStarted ? 'text-white' : 'text-dojo-text-secondary'}`}>{cat.name}</span>
                                            </div>
                                            <span className="text-xs font-mono text-dojo-text-secondary">{cat.completed} / {cat.total}</span>
                                        </div>
                                        
                                        <div className="w-full h-1.5 bg-dojo-bg-primary rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full ${isStarted ? cat.bg : 'bg-transparent'}`}
                                                style={{ width: `${(cat.completed / cat.total) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Command Depth (Mastery Matrix) */}
                    <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-white">Command Mastery Matrix</h3>
                                <p className="text-sm text-dojo-text-secondary">Fluency based on challenges and quizzes.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {progressData.commandMastery.map((cmd, idx) => {
                                const isMastered = cmd.lvl === 100;
                                const inProgress = cmd.lvl > 0 && cmd.lvl < 100;
                                
                                return (
                                    <div key={idx} className={`p-4 rounded-xl border flex flex-col items-center justify-center aspect-square transition-all ${
                                        isMastered ? 'bg-dojo-neon-emerald/10 border-dojo-neon-emerald/50 hover:bg-dojo-neon-emerald/20' :
                                        inProgress ? 'bg-[#0B1020] border-dojo-neon-cyan/50' : 'bg-[#0B1020] border-dojo-divider opacity-50'
                                    }`}>
                                        <span className={`text-lg font-mono font-bold mb-2 ${
                                            isMastered ? 'text-dojo-neon-emerald' : 
                                            inProgress ? 'text-white' : 'text-dojo-text-secondary'
                                        }`}>{cmd.cmd}</span>
                                        
                                        {/* Micro progress bar */}
                                        <div className="w-16 h-1 bg-dojo-bg-primary rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full ${isMastered ? 'bg-dojo-neon-emerald' : 'bg-dojo-neon-cyan'}`}
                                                style={{ width: `${cmd.lvl}%` }}
                                            />
                                        </div>
                                        {isMastered && <span className="text-[10px] text-dojo-neon-emerald mt-2 uppercase tracking-wider font-bold">Mastered</span>}
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                </div>
            </motion.div>

        </div>
    );
}
