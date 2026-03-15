import { useNavigate } from 'react-router-dom';
import { GitBranch, CheckCircle2, Lock, X, ChevronRight } from 'lucide-react';
import { gitCurriculum } from '../../data/gitCurriculum';

interface GitSidebarProps {
    activeModuleId?: number;
    isMobile?: boolean;
    onCloseMobile?: () => void;
}

export default function GitSidebar({ activeModuleId = 1, isMobile, onCloseMobile }: GitSidebarProps) {
    const navigate = useNavigate();

    // Mock global state for sidebar unlock progress
    const unlockedModules = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // Unlock all for testing
    const completedModules: number[] = [];

    const sidebarModules = gitCurriculum.map(mod => ({
        id: mod.id,
        title: mod.title,
        isLocked: !unlockedModules.includes(mod.id),
        isCompleted: completedModules.includes(mod.id),
        isActive: mod.id === activeModuleId
    }));

    return (
        <div className={`w-64 h-full bg-[#161B22] border-r border-[#30363D] flex flex-col pt-[56px] lg:pt-0 ${isMobile ? 'fixed inset-y-0 left-0 z-50' : 'hidden lg:flex'}`}>
            
            {/* Header */}
            <div className="p-4 border-b border-[#30363D] bg-[#0D1117] relative">
                <div className="flex items-center gap-2 text-[#2EA043] mb-1">
                    <GitBranch className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Curriculum</span>
                </div>
                <h3 className="font-semibold text-sm text-white line-clamp-1">Git Version Control</h3>
                {isMobile && (
                    <button 
                        onClick={onCloseMobile} 
                        className="absolute top-4 right-4 text-[#8B949E] hover:text-white"
                        aria-label="Close sidebar"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* Scrollable Module List */}
            <div className="flex-1 overflow-y-auto scrollbar-hide py-2 bg-[#0D1117]">
                {sidebarModules.map((mod) => (
                    <button
                        key={mod.id}
                        disabled={mod.isLocked}
                        onClick={() => {
                            navigate(`/foundations/git/module/${mod.id}/slide/1`);
                            if (isMobile && onCloseMobile) onCloseMobile();
                        }}
                        className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                            mod.isActive 
                                ? 'bg-[#161B22] border-l-2 border-[#2EA043]' 
                                : mod.isLocked 
                                    ? 'opacity-50 cursor-not-allowed border-l-2 border-transparent' 
                                    : 'hover:bg-[#161B22] border-l-2 border-transparent hover:border-[#30363D]'
                        }`}
                    >
                        {/* Status Icon */}
                        <div className="shrink-0 mt-0.5">
                            {mod.isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-[#2EA043]" />
                            ) : mod.isLocked ? (
                                <Lock className="w-4 h-4 text-[#8B949E]" />
                            ) : mod.isActive ? (
                                <div className="w-4 h-4 rounded-full border-2 border-[#2EA043] flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#2EA043] animate-pulse" />
                                </div>
                            ) : (
                                <div className="w-4 h-4 rounded-full border-2 border-[#8B949E]" />
                            )}
                        </div>

                        {/* Title & Chevron */}
                        <div className="flex-1 min-w-0 pr-2">
                            <p className={`text-sm ${mod.isActive ? 'text-white font-semibold' : 'text-[#8B949E]'}`}>
                                {mod.title}
                            </p>
                        </div>
                        
                        {!mod.isLocked && mod.isActive && (
                            <ChevronRight className="w-4 h-4 text-[#8B949E] shrink-0 mt-0.5" />
                        )}
                    </button>
                ))}
            </div>

        </div>
    );
}
