import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, CheckCircle2, Lock, LayoutGrid, ChevronRight, Cog } from 'lucide-react';
import { jenkinsCurriculum } from '../../../data/jenkinsCurriculum';

export default function JenkinsModuleMap() {
    const navigate = useNavigate();
    
    // In a real app, this would come from a global state/Zustand store
    const [unlockedModules] = useState<number[]>([1, 2]);
    const [completedModules] = useState<number[]>([1]);

    const getSectionHeader = (index: number) => {
        if (index === 0) return { title: "Declarative Foundations", desc: "Understanding syntax and stages." };
        if (index === 2) return { title: "Agents & Actions", desc: "Running pipelines inside isolated environments." };
        if (index === 4) return { title: "Production readiness", desc: "Handling credentials and broken pipelines." };
        return null;
    };

    return (
        <div className="flex-1 bg-[#0D1117] flex overflow-hidden">
            
            <div className="flex-1 flex flex-col relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#d82a29]/5 via-[#0D1117] to-[#0D1117] pointer-events-none" />
                
                {/* Header */}
                <div className="h-20 border-b border-[#30363D] px-6 sm:px-10 flex items-center justify-between z-10 bg-[#0D1117]/80 backdrop-blur-md">
                    <div>
                        <div className="flex items-center gap-2 text-[#8B949E] text-sm font-medium mb-1">
                            <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
                            <ChevronRight className="w-4 h-4" />
                            <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/cicd/jenkins')}>Jenkins</span>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-[#d82a29]">Curriculum Map</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                            <LayoutGrid className="w-6 h-6 text-[#d82a29]" />
                            Pipeline Curriculum Map
                        </h1>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden relative z-10 pb-32">
                    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
                        <p className="text-[#8B949E] text-lg mb-12">
                            Complete modules sequentially to unlock automated deployments.
                        </p>

                        <div className="space-y-16">
                            {jenkinsCurriculum.map((mod, index) => {
                                const sectionHeader = getSectionHeader(index);
                                const isUnlocked = unlockedModules.includes(mod.id);
                                const isCompleted = completedModules.includes(mod.id);

                                return (
                                    <div key={mod.id} className="relative">
                                        
                                        {/* Section Header */}
                                        {sectionHeader && (
                                            <div className="mb-8 relative">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-[#161B22] border border-[#30363D] flex items-center justify-center relative z-10 shrink-0">
                                                        <Cog className="w-5 h-5 text-[#8B949E]" />
                                                    </div>
                                                    <div>
                                                        <h2 className="text-xl font-bold text-white">{sectionHeader.title}</h2>
                                                        <p className="text-[#8B949E] text-sm mt-1">{sectionHeader.desc}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Module Card */}
                                        <div className="pl-6 sm:pl-14">
                                            <div 
                                                className={`relative p-6 rounded-2xl border transition-all duration-300 group ${
                                                    isUnlocked 
                                                        ? 'bg-[#161B22] border-[#30363D] hover:border-[#d82a29]/50 hover:bg-[#1C2128]' 
                                                        : 'bg-[#161B22]/50 border-[#30363D]/50 opacity-70'
                                                }`}
                                            >
                                                {/* Left structural line */}
                                                <div className="absolute top-0 bottom-0 -left-9 sm:-left-10 w-px bg-[#30363D]" />

                                                {/* Connecting horizontal line */}
                                                <div className="absolute top-1/2 -left-9 sm:-left-10 w-9 sm:w-10 h-px bg-[#30363D]" />

                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                                                                isCompleted ? 'bg-[#238636] text-white' : 
                                                                isUnlocked ? 'bg-[#58A6FF] text-white' : 
                                                                'bg-[#30363D] text-[#8B949E]'
                                                            }`}>
                                                                {mod.id}
                                                            </div>
                                                            <h3 className={`text-xl font-bold ${isUnlocked ? 'text-white' : 'text-[#8B949E]'}`}>
                                                                {mod.title}
                                                            </h3>
                                                        </div>
                                                        <p className="text-[#8B949E] text-sm font-mono sm:ml-11">
                                                            {mod.description}
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-auto w-full border-t sm:border-t-0 border-[#30363D] pt-4 sm:pt-0">
                                                        
                                                        <div className="flex items-center gap-2 text-[#8B949E] text-sm font-medium">
                                                            <Clock className="w-4 h-4" /> 15m
                                                        </div>

                                                        {isCompleted ? (
                                                            <div className="flex items-center gap-2 text-[#3FB950] font-bold px-6 py-2 rounded-xl bg-[#238636]/10">
                                                                <CheckCircle2 className="w-5 h-5" />
                                                                DONE
                                                            </div>
                                                        ) : isUnlocked ? (
                                                            <button 
                                                                onClick={() => navigate(`/cicd/jenkins/module/${mod.id}/slide/1`)}
                                                                className="flex items-center gap-2 text-[#58A6FF] hover:text-white font-bold px-6 py-2 rounded-xl hover:bg-[#1F6FEB] border border-[#58A6FF] hover:border-[#1F6FEB] transition-all"
                                                            >
                                                                <PlayCircle className="w-5 h-5" />
                                                                START
                                                            </button>
                                                        ) : (
                                                            <div className="flex items-center gap-2 text-[#8B949E] font-medium px-6 py-2">
                                                                <Lock className="w-5 h-5" />
                                                                LOCKED
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Lock Overlay for locked modules */}
                                                {!isUnlocked && (
                                                    <div className="absolute top-4 right-4">
                                                        <Lock className="w-5 h-5 text-[#484F58]" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    );
}

// Simple Clock icon component since it was missing from lucide-react import
function Clock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
