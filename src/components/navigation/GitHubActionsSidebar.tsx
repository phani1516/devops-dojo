import { useNavigate, useParams } from 'react-router-dom';
import { PlayCircle, ShieldCheck, CheckCircle2, Lock, X, LayoutGrid, Github } from 'lucide-react';

export interface ModuleData {
    id: number;
    title: string;
    description: string;
    isChallenge?: boolean;
    icon: string;
}

interface GitHubActionsSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    modules: ModuleData[];
    completedModules: number[];
    unlockedModules: number[];
}

export default function GitHubActionsSidebar({ isOpen, onClose, modules, completedModules, unlockedModules }: GitHubActionsSidebarProps) {
    const navigate = useNavigate();
    const { moduleId } = useParams();
    const currentModuleId = moduleId ? parseInt(moduleId) : 1;

    // Helper to divide modules into sections based on curriculum data
    const getSectionTitle = (index: number) => {
        if (index === 0) return "Workflow Foundations";
        if (index === 2) return "Continuous Integration";
        if (index === 4) return "Continuous Delivery";
        return null;
    };

    return (
        <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-[#0D1117] border-r border-[#30363D] transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:shrink-0`}>
            
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-[#30363D] bg-[#161B22] shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#238636]/10 flex items-center justify-center">
                        <Github className="w-5 h-5 text-[#3FB950]" />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-[#8B949E] tracking-wider">CURRICULUM</div>
                        <div className="text-sm font-bold text-white">GitHub Actions</div>
                    </div>
                </div>
                <button onClick={onClose} className="md:hidden text-[#8B949E] hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Module List */}
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2 scrollbar-hide">
                
                <button 
                    onClick={() => navigate('/cicd/github-actions/map')}
                    className="w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-[#C9D1D9] hover:bg-[#161B22] hover:text-white transition-all mb-4 border border-transparent hover:border-[#30363D]"
                >
                    <LayoutGrid className="w-5 h-5 text-[#8B949E]" />
                    <span className="font-semibold text-sm">Course Map</span>
                </button>

                {modules.map((mod, index) => {
                    const isUnlocked = unlockedModules.includes(mod.id);
                    const isCompleted = completedModules.includes(mod.id);
                    const isActive = currentModuleId === mod.id;
                    const sectionTitle = getSectionTitle(index);

                    return (
                        <div key={mod.id}>
                            {sectionTitle && (
                                <div className={`text-xs font-bold text-[#8B949E] uppercase tracking-wider mb-2 pl-4 ${index > 0 ? 'mt-6' : ''}`}>
                                    {sectionTitle}
                                </div>
                            )}
                            <button
                                onClick={() => isUnlocked && navigate(`/cicd/github-actions/module/${mod.id}/slide/1`)}
                                disabled={!isUnlocked}
                                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all relative overflow-hidden ${
                                    isActive 
                                        ? 'bg-[#1F6FEB]/10 border border-[#1F6FEB]/30 text-white' 
                                        : isUnlocked
                                            ? 'text-[#C9D1D9] hover:bg-[#161B22] border border-transparent hover:border-[#30363D]'
                                            : 'text-[#8B949E] opacity-60 cursor-not-allowed border border-transparent'
                                }`}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#58A6FF]" />
                                )}

                                <div className={`shrink-0 ${isActive ? 'text-[#58A6FF]' : isUnlocked ? 'text-[#8B949E]' : 'text-[#484F58]'}`}>
                                    {isCompleted ? <CheckCircle2 className="w-5 h-5 text-[#3FB950]" /> : 
                                     !isUnlocked ? <Lock className="w-5 h-5" /> : 
                                     mod.isChallenge ? <ShieldCheck className="w-5 h-5" /> :
                                     <PlayCircle className="w-5 h-5" />}
                                </div>
                                
                                <span className={`text-sm flex-1 ${isActive ? 'font-bold' : 'font-medium'}`}>
                                    {mod.title}
                                </span>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
