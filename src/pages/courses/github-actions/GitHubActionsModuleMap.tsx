import { useNavigate } from 'react-router-dom';
import { PlayCircle, ShieldCheck, LayoutGrid, CheckCircle2, Clock, Settings, Zap, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock progress state
const progressState: { completedModules: number[], unlockedModules: number[] } = {
    completedModules: [],
    unlockedModules: [1],
};

const curriculumData = [
    {
        section: "Workflow Foundations",
        description: "Understanding actions context and triggers.",
        icon: 'Zap',
        modules: [
            { id: 1, title: "1. The Anatomy of a Workflow", commands: "on, jobs, steps", time: "15m" },
            { id: 2, title: "2. Exploring the Runner", commands: "ubuntu-latest", time: "15m" },
        ]
    },
    {
        section: "Continuous Integration",
        description: "Building, linting, and testing Python code.",
        icon: 'Settings',
        modules: [
            { id: 3, title: "3. Writing the Build Job", commands: "actions/checkout", time: "25m" },
            { id: 4, title: "4. Status Checks & PRs", commands: "branch protection", time: "30m" },
        ]
    },
    {
        section: "Continuous Delivery",
        description: "Deploying to Kubernetes.",
        icon: 'ShieldCheck',
        modules: [
            { id: 5, title: "5. Contexts and Secrets", commands: "secrets.KUBECONFIG", time: "25m" },
            { id: 6, title: "6. Capstone: Automated Deployment", commands: "Full Pipeline", time: "45m", isChallenge: true },
        ]
    }
];

export default function GitHubActionsModuleMap() {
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
        <div className="min-h-full pb-32 pt-12 px-6 lg:px-12 max-w-6xl mx-auto text-[#C9D1D9] font-sans">
            {/* Header */}
            <div className="mb-12">
                <div className="flex items-center gap-2 text-sm text-[#8B949E] mb-6">
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
                    <span>/</span>
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/cicd/github-actions')}>GitHub Actions</span>
                    <span>/</span>
                    <span className="text-[#58A6FF]">Curriculum Map</span>
                </div>
                
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <LayoutGrid className="w-8 h-8 text-[#58A6FF]" />
                    Actions Curriculum Map
                </h1>
                <p className="text-[#8B949E]">Complete modules sequentially to unlock automated deployments.</p>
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
                                {sIndex === 0 && <Zap className="w-5 h-5 text-[#D1D5DA]" />}
                                {sIndex === 1 && <Settings className="w-5 h-5 text-[#58A6FF]" />}
                                {sIndex === 2 && <ShieldCheck className="w-5 h-5 text-[#3FB950]" />}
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
                                        onClick={() => isUnlocked && navigate(`/cicd/github-actions/module/${mod.id}/slide/1`)}
                                        className={`relative group rounded-xl p-5 border transition-all duration-300 ${
                                            isUnlocked 
                                                ? 'bg-[#161B22] hover:bg-[#21262D] cursor-pointer hover:border-[#58A6FF]/50 hover:shadow-[0_0_20px_rgba(88,166,255,0.1)]' 
                                                : 'bg-[#0D1117] opacity-60 cursor-not-allowed border-[#30363D]'
                                        } ${isNext ? 'border-[#58A6FF] shadow-[0_0_15px_rgba(88,166,255,0.15)] ring-1 ring-[#58A6FF]/50' : 'border-[#30363D]'}`}
                                    >
                                        
                                        {/* Status Badge Top Right */}
                                        <div className="absolute top-4 right-4">
                                            {isCompleted && <CheckCircle2 className="w-5 h-5 text-[#3FB950]" />}
                                            {!isUnlocked && <Lock className="w-4 h-4 text-[#8B949E]" />}
                                        </div>

                                        {/* Module Content */}
                                        {mod.isChallenge ? (
                                            <div className="mb-3 w-8 h-8 rounded-lg bg-[#D29922]/20 border border-[#D29922] flex items-center justify-center text-[#D29922]">
                                                <ShieldCheck className="w-4 h-4" />
                                            </div>
                                        ) : (
                                            <div className={`mb-3 w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold ${
                                                isCompleted ? 'bg-[#3FB950]/20 border-[#3FB950] text-[#3FB950]' : 
                                                isNext ? 'bg-[#58A6FF] border-[#58A6FF] text-[#0D1117]' :
                                                isUnlocked ? 'bg-[#21262D] border-[#30363D] text-[#C9D1D9]' :
                                                'bg-[#0D1117] border-[#30363D] text-[#8B949E]'
                                            }`}>
                                                {mod.id}
                                            </div>
                                        )}

                                        <h3 className={`font-bold mb-1 pr-6 ${isUnlocked ? 'text-[#C9D1D9]' : 'text-[#8B949E]'}`}>
                                            {mod.title}
                                        </h3>
                                        
                                        <p className="text-xs font-mono text-[#8B949E] mb-4 line-clamp-1 h-4">
                                            {isUnlocked ? mod.commands : '•••••••••••••'}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xs font-medium text-[#8B949E] flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {mod.time}
                                            </span>
                                            
                                            {isUnlocked && !isCompleted && (
                                                <button className={`flex items-center gap-1 text-xs font-bold transition-colors ${isNext ? 'text-[#58A6FF] group-hover:text-[#79BEFF]' : 'text-[#8B949E] group-hover:text-white'}`}>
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
