import { useNavigate } from 'react-router-dom';
import { FolderGit2, Users, PlayCircle, Lock, LayoutGrid, CheckCircle2, Clock, GitMerge, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock progress state
const progressState: { completedModules: number[], unlockedModules: number[] } = {
    completedModules: [],
    unlockedModules: [1],
};

const curriculumData = [
    {
        section: "Core Concepts",
        description: "Understanding version control history vs basic files.",
        modules: [
            { id: 1, title: "1. Version Control Foundations", commands: "Mental Model", time: "15m" },
            { id: 2, title: "2. Init, Clone, Config", commands: "init, clone, config", time: "15m" },
            { id: 3, title: "3. Working Tree & Commits", commands: "add, commit", time: "25m" },
            { id: 4, title: "4. Inspecting Change", commands: "log, diff, show", time: "20m" },
        ]
    },
    {
        section: "Collaboration & Safety",
        description: "Moving sideways safely and interacting with remotes.",
        modules: [
            { id: 5, title: "5. Branches & Context", commands: "branch, switch", time: "25m" },
            { id: 6, title: "6. Restore and Clean", commands: "restore, clean", time: "20m" },
            { id: 7, title: "7. Remotes & Synchronization", commands: "remote, fetch, pull, push", time: "30m" },
        ]
    },
    {
        section: "Integration & Recovery",
        description: "Handling divergent timelines and fixing mistakes.",
        modules: [
            { id: 8, title: "8. Merge and Rebase", commands: "merge, rebase", time: "35m" },
            { id: 9, title: "9. Reset, Revert, and Recovery", commands: "reset, revert, reflog", time: "30m" },
            { id: 10, title: "10. DevOps Monorepo Capstone", commands: "Full Workflow", time: "60m", isChallenge: true },
        ]
    }
];

export default function GitModuleMap() {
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
                <div className="flex items-center gap-2 text-sm text-[#8B949E] mb-6">
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
                    <span>/</span>
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/foundations/git')}>Git</span>
                    <span>/</span>
                    <span className="text-[#2EA043]">Module Map</span>
                </div>
                
                <h1 className="text-3xl font-bold text-[#C9D1D9] mb-2 flex items-center gap-3">
                    <LayoutGrid className="w-8 h-8 text-[#2EA043]" />
                    Git Curriculum Map
                </h1>
                <p className="text-[#8B949E]">Complete modules sequentially to unlock integration workflows.</p>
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
                            <div className="w-12 h-12 rounded-xl bg-[#161B22] border border-[#30363D] flex items-center justify-center shrink-0">
                                {sIndex === 0 && <FolderGit2 className="w-5 h-5 text-[#2EA043]" />}
                                {sIndex === 1 && <Users className="w-5 h-5 text-[#58A6FF]" />}
                                {sIndex === 2 && <GitMerge className="w-5 h-5 text-[#A371F7]" />}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{section.section}</h2>
                                <p className="text-sm text-[#8B949E]">{section.description}</p>
                            </div>
                        </div>

                        {/* Grid of Modules */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pl-4 md:pl-16">
                            {/* Connecting vertical line (desktop) */}
                            <div className="hidden md:block absolute left-6 top-16 bottom-0 w-px bg-[#30363D] z-[-1]" />
                            
                            {section.modules.map((mod) => {
                                const isUnlocked = progressState.unlockedModules.includes(mod.id);
                                const isCompleted = progressState.completedModules.includes(mod.id);
                                const isNext = isUnlocked && !isCompleted && mod.id === Math.max(...progressState.unlockedModules);
                                
                                return (
                                    <motion.div 
                                        variants={itemVariants}
                                        key={mod.id}
                                        onClick={() => isUnlocked && navigate(`/foundations/git/module/${mod.id}/slide/1`)}
                                        className={`relative group rounded-xl p-5 border transition-all duration-300 ${
                                            isUnlocked 
                                                ? 'bg-[#161B22] hover:bg-[#21262D] cursor-pointer hover:border-[#2EA043]/50 hover:shadow-[0_0_20px_rgba(46,160,67,0.1)]' 
                                                : 'bg-[#0D1117] opacity-60 cursor-not-allowed border-[#30363D]'
                                        } ${isNext ? 'border-[#2EA043] shadow-[0_0_15px_rgba(46,160,67,0.15)] ring-1 ring-[#2EA043]/50' : 'border-[#30363D]'}`}
                                    >
                                        
                                        {/* Status Badge Top Right */}
                                        <div className="absolute top-4 right-4">
                                            {isCompleted && <CheckCircle2 className="w-5 h-5 text-[#2EA043]" />}
                                            {!isUnlocked && <Lock className="w-4 h-4 text-[#8B949E]" />}
                                        </div>

                                        {/* Module Content */}
                                        {mod.isChallenge ? (
                                            <div className="mb-3 w-8 h-8 rounded-lg bg-[#D29922]/20 border border-[#D29922] flex items-center justify-center text-[#D29922]">
                                                <ShieldAlert className="w-4 h-4" />
                                            </div>
                                        ) : (
                                            <div className={`mb-3 w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold ${
                                                isCompleted ? 'bg-[#2EA043]/20 border-[#2EA043] text-[#2EA043]' : 
                                                isNext ? 'bg-[#2EA043] border-[#2EA043] text-[#0D1117]' :
                                                isUnlocked ? 'bg-[#21262D] border-[#30363D] text-[#C9D1D9]' :
                                                'bg-[#0D1117] border-[#30363D] text-[#8B949E]'
                                            }`}>
                                                {mod.id}
                                            </div>
                                        )}

                                        <h3 className={`font-bold mb-1 pr-6 ${isUnlocked ? 'text-[#C9D1D9]' : 'text-[#8B949E]'}`}>
                                            {mod.title}
                                        </h3>
                                        
                                        <p className="text-xs font-mono text-[#58A6FF]/70 mb-4 line-clamp-1 h-4">
                                            {isUnlocked ? mod.commands : '•••••••••••••'}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xs font-medium text-[#8B949E] flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {mod.time}
                                            </span>
                                            
                                            {isUnlocked && !isCompleted && (
                                                <button className={`flex items-center gap-1 text-xs font-bold transition-colors ${isNext ? 'text-[#2EA043] group-hover:text-[#46c15b]' : 'text-[#8B949E] group-hover:text-white'}`}>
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
