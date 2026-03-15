import { useNavigate, useParams } from 'react-router-dom';
import { PlayCircle, ShieldCheck, CheckCircle2, Lock, X, LayoutGrid } from 'lucide-react';
import { ModuleData } from '../../data/jenkinsCurriculum';

interface JenkinsSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    modules: ModuleData[];
    completedModules: number[];
    unlockedModules: number[];
}

export default function JenkinsSidebar({ isOpen, onClose, modules, completedModules, unlockedModules }: JenkinsSidebarProps) {
    const navigate = useNavigate();
    const { moduleId } = useParams();
    const currentModuleId = moduleId ? parseInt(moduleId) : 1;

    const getSectionTitle = (index: number) => {
        if (index === 0) return "Declarative Foundations";
        if (index === 2) return "Agents & Actions";
        if (index === 4) return "Production readiness";
        return null;
    };

    return (
        <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-[#1e272e] border-r border-[#111] transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:shrink-0`}>
            
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-[#2d3436] bg-[#2d3436] shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                        <span className="text-[#d82a29] font-bold text-lg">J</span>
                    </div>
                    <div>
                        <div className="text-xs font-bold text-[#b2bec3] tracking-wider">CURRICULUM</div>
                        <div className="text-sm font-bold text-white">Jenkins Pipelines</div>
                    </div>
                </div>
                <button onClick={onClose} className="md:hidden text-[#b2bec3] hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Module List */}
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2 scrollbar-hide">
                
                <button 
                    onClick={() => navigate('/cicd/jenkins/map')}
                    className="w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-[#dcdde1] hover:bg-[#353b48] hover:text-white transition-all mb-4 border border-transparent hover:border-[#718093]"
                >
                    <LayoutGrid className="w-5 h-5 text-[#b2bec3]" />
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
                                <div className={`text-xs font-bold text-[#b2bec3] uppercase tracking-wider mb-2 pl-4 ${index > 0 ? 'mt-6' : ''}`}>
                                    {sectionTitle}
                                </div>
                            )}
                            <button
                                onClick={() => isUnlocked && navigate(`/cicd/jenkins/module/${mod.id}/slide/1`)}
                                disabled={!isUnlocked}
                                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all relative overflow-hidden ${
                                    isActive 
                                        ? 'bg-[#d82a29]/10 border border-[#d82a29]/30 text-white' 
                                        : isUnlocked
                                            ? 'text-[#dcdde1] hover:bg-[#353b48] border border-transparent hover:border-[#718093]'
                                            : 'text-[#7f8fa6] opacity-60 cursor-not-allowed border border-transparent'
                                }`}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#d82a29]" />
                                )}

                                <div className={`shrink-0 ${isActive ? 'text-[#e84118]' : isUnlocked ? 'text-[#b2bec3]' : 'text-[#718093]'}`}>
                                    {isCompleted ? <CheckCircle2 className="w-5 h-5 text-[#4cd137]" /> : 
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
