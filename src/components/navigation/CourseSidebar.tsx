import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, Lock, X, ChevronRight } from 'lucide-react';
import { linuxCurriculum } from '../../data/linuxCurriculum';

interface CourseSidebarProps {
    activeModuleId?: number;
    isMobile?: boolean;
    onCloseMobile?: () => void;
}

export default function CourseSidebar({ activeModuleId = 1, isMobile, onCloseMobile }: CourseSidebarProps) {
    const navigate = useNavigate();

    // Mock global state for sidebar unlock progress
    const unlockedModules = [1, 2, 3];
    const completedModules = [1];

    const sidebarModules = linuxCurriculum.map(mod => ({
        id: mod.id,
        title: mod.title,
        isLocked: !unlockedModules.includes(mod.id),
        isCompleted: completedModules.includes(mod.id),
        isActive: mod.id === activeModuleId
    }));

    return (
        <div className={`w-64 h-full bg-dojo-bg-primary border-r border-dojo-divider flex flex-col pt-[56px] lg:pt-0 ${isMobile ? 'fixed inset-y-0 left-0 z-50' : 'hidden lg:flex'}`}>
            
            {/* Header */}
            <div className="p-4 border-b border-dojo-divider bg-dojo-surface/50 relative">
                <div className="flex items-center gap-2 text-dojo-neon-emerald mb-1">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Curriculum</span>
                </div>
                <h3 className="font-semibold text-sm text-white line-clamp-1">Linux SysOps Path</h3>
                {isMobile && (
                    <button 
                        onClick={onCloseMobile} 
                        className="absolute top-4 right-4 text-dojo-text-secondary hover:text-white"
                        aria-label="Close sidebar"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* Scrollable Module List */}
            <div className="flex-1 overflow-y-auto scrollbar-hide py-2">
                {sidebarModules.map((mod) => (
                    <button
                        key={mod.id}
                        disabled={mod.isLocked}
                        onClick={() => {
                            navigate(`/foundations/linux/module/${mod.id}/slide/1`);
                            if (isMobile && onCloseMobile) onCloseMobile();
                        }}
                        className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                            mod.isActive 
                                ? 'bg-dojo-surface-elevated border-l-2 border-dojo-neon-emerald' 
                                : mod.isLocked 
                                    ? 'opacity-50 cursor-not-allowed border-l-2 border-transparent' 
                                    : 'hover:bg-dojo-surface border-l-2 border-transparent hover:border-dojo-divider'
                        }`}
                    >
                        {/* Status Icon */}
                        <div className="shrink-0 mt-0.5">
                            {mod.isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-dojo-neon-emerald" />
                            ) : mod.isLocked ? (
                                <Lock className="w-4 h-4 text-dojo-text-secondary" />
                            ) : mod.isActive ? (
                                <div className="w-4 h-4 rounded-full border-2 border-dojo-neon-emerald flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-dojo-neon-emerald animate-pulse" />
                                </div>
                            ) : (
                                <div className="w-4 h-4 rounded-full border-2 border-dojo-text-secondary" />
                            )}
                        </div>

                        {/* Title & Chevron */}
                        <div className="flex-1 min-w-0 pr-2">
                            <p className={`text-sm ${mod.isActive ? 'text-white font-semibold' : 'text-dojo-text-secondary'}`}>
                                {mod.title}
                            </p>
                        </div>
                        
                        {!mod.isLocked && mod.isActive && (
                            <ChevronRight className="w-4 h-4 text-dojo-text-secondary shrink-0 mt-0.5" />
                        )}
                    </button>
                ))}
            </div>

        </div>
    );
}
