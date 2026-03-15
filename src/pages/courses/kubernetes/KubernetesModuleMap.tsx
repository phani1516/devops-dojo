import { useNavigate } from 'react-router-dom';
import { Server, Play, CheckCircle2, Lock, ChevronRight } from 'lucide-react';
import KubernetesSidebar from '../../../components/navigation/KubernetesSidebar';
import { kubernetesCurriculum } from '../../../data/kubernetesCurriculum';

export default function KubernetesModuleMap() {
    const navigate = useNavigate();

    // Mock progress state
    const unlockedModules = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 16]; 
    const completedModules: number[] = [];

    const calculateProgress = () => {
        if (completedModules.length === 0) return 0;
        return Math.round((completedModules.length / kubernetesCurriculum.length) * 100);
    };

    return (
        <div className="flex h-screen w-full bg-[#0B1020] text-white overflow-hidden">
            <KubernetesSidebar />
            
            <main className="flex-1 overflow-y-auto scrollbar-hide py-12 px-8 lg:px-16">
                <div className="max-w-4xl mx-auto space-y-12">
                    
                    {/* Header */}
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-dojo-neon-cyan/10 border border-dojo-neon-cyan/30 rounded-full text-dojo-neon-cyan text-xs font-bold uppercase tracking-wider">
                            <Server className="w-4 h-4" />
                            Cluster Orchestration
                        </div>
                        <h1 className="text-4xl font-bold">Kubernetes Operations</h1>
                        <p className="text-dojo-text-secondary text-lg">
                            Master cluster intuition, desired state reconciliation, and real-world AKS inspection workflows. Complete the modules to earn the Kubernetes Operator badge.
                        </p>

                        {/* Overall Progress Bar */}
                        <div className="pt-4">
                            <div className="flex justify-between text-sm font-semibold mb-2">
                                <span className="text-dojo-text-secondary">Course Progress</span>
                                <span className="text-dojo-neon-cyan">{calculateProgress()}%</span>
                            </div>
                            <div className="h-2 w-full bg-[#161B22] border border-[#30363D] rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-dojo-neon-cyan transition-all duration-1000 ease-out"
                                    style={{ width: `${calculateProgress()}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Module List Grid */}
                    <div className="grid gap-4">
                        {kubernetesCurriculum.map((module, index) => {
                            const isLocked = !unlockedModules.includes(module.id);
                            const isCompleted = completedModules.includes(module.id);
                            const isNext = unlockedModules.includes(module.id) && !isCompleted && 
                                           (index === 0 || completedModules.includes(kubernetesCurriculum[index - 1].id));

                            return (
                                <div 
                                    key={module.id} 
                                    onClick={() => !isLocked && navigate(`/orchestration/kubernetes/module/${module.id}/slide/1`)}
                                    className={`relative p-6 rounded-xl border transition-all ${
                                        isLocked 
                                            ? 'bg-[#0D1117] border-[#30363D] opacity-60 cursor-not-allowed' 
                                            : isNext
                                                ? 'bg-[#161B22] border-dojo-neon-cyan/50 hover:border-dojo-neon-cyan cursor-pointer shadow-[0_0_15px_rgba(41,199,255,0.1)]'
                                                : 'bg-[#161B22] border-[#30363D] hover:border-[#8B949E] cursor-pointer'
                                    }`}
                                >
                                    <div className="flex items-start gap-4">
                                        {/* Status Icon */}
                                        <div className="shrink-0 mt-1">
                                            {isCompleted ? (
                                                <CheckCircle2 className="w-8 h-8 text-dojo-neon-cyan" />
                                            ) : isLocked ? (
                                                <div className="w-8 h-8 rounded-full bg-[#0D1117] border border-[#30363D] flex items-center justify-center">
                                                    <Lock className="w-4 h-4 text-[#8B949E]" />
                                                </div>
                                            ) : isNext ? (
                                                <div className="w-8 h-8 rounded-full bg-dojo-neon-cyan/10 border-2 border-dojo-neon-cyan flex items-center justify-center">
                                                    <Play className="w-4 h-4 text-dojo-neon-cyan ml-0.5" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full bg-[#161B22] border-2 border-[#8B949E]" />
                                            )}
                                        </div>

                                        {/* Module Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="text-xs font-mono text-[#8B949E]">MODULE {index + 1}</span>
                                                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                                                    isLocked ? 'border-[#30363D] text-[#8B949E]' : 'border-dojo-neon-cyan/30 text-dojo-neon-cyan bg-dojo-neon-cyan/10'
                                                }`}>
                                                    {module.category}
                                                </span>
                                            </div>
                                            <h3 className={`text-xl font-bold mb-2 ${isLocked ? 'text-[#8B949E]' : 'text-white'}`}>
                                                {module.title}
                                            </h3>
                                            <p className="text-sm text-dojo-text-secondary leading-relaxed max-w-2xl">
                                                {module.description}
                                            </p>
                                        </div>

                                        {/* Action Icon */}
                                        {!isLocked && (
                                            <div className="shrink-0 flex items-center h-full">
                                                <ChevronRight className="w-6 h-6 text-[#8B949E] group-hover:text-white" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
        </div>
    );
}
