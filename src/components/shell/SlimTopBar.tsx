import { useNavigate } from 'react-router-dom';
import { Volume2, VolumeX, RotateCcw, ChevronRight, Menu, FileText } from 'lucide-react';
import { useState } from 'react';

interface SlimTopBarProps {
    moduleTitle: string;
    lessonTitle: string;
    progressPercent: number;
    onMenuClick: () => void;
    isMobile: boolean;
    onNext: () => void;
    canAdvance: boolean;
}

export default function SlimTopBar({
    moduleTitle,
    lessonTitle,
    progressPercent,
    onMenuClick,
    isMobile,
    onNext,
    canAdvance
}: SlimTopBarProps) {
    const navigate = useNavigate();
    const [audioEnabled, setAudioEnabled] = useState(false);
    const [showTranscript, setShowTranscript] = useState(false);

    return (
        <div className="h-14 shrink-0 bg-dojo-surface border-b border-dojo-divider flex items-center justify-between px-4 sm:px-6 z-20 sticky top-0">
            
            {/* Left: Mobile Menu & Breadcrumb */}
            <div className="flex items-center gap-3">
                {isMobile && (
                    <button onClick={onMenuClick} className="p-2 -ml-2 text-dojo-text-secondary hover:text-white transition-colors">
                        <Menu className="w-5 h-5" />
                    </button>
                )}
                
                <span 
                    onClick={() => navigate('/cli/linux/map')}
                    className="text-sm font-semibold text-dojo-text-secondary hover:text-white cursor-pointer transition-colors hidden sm:block"
                >
                    Linux Map
                </span>
                <span className="text-dojo-text-secondary hidden sm:block">/</span>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <span className="text-xs sm:text-sm font-bold text-white tracking-wide truncate max-w-[150px] sm:max-w-xs">
                        {moduleTitle}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono text-dojo-neon-cyan px-2 rounded bg-dojo-surface-elevated border border-dojo-divider w-fit">
                        {lessonTitle}
                    </span>
                </div>
            </div>

            {/* Middle: Progress Bar (Desktop only) */}
            <div className="hidden md:flex flex-1 max-w-md mx-8 items-center gap-4">
                <div className="flex-1 h-1.5 bg-dojo-bg-primary rounded-full overflow-hidden border border-dojo-divider">
                    <div 
                        className="h-full bg-dojo-neon-emerald transition-all duration-500 ease-out"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
                <span className="text-xs font-mono text-dojo-neon-emerald">{progressPercent}%</span>
            </div>

            {/* Right: Audio, Transcripts & Utilities */}
            <div className="flex items-center gap-1 sm:gap-2">
                
                <div className="hidden sm:flex items-center gap-1">
                    <button 
                        className="p-2 text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated rounded transition-colors"
                        title="Restart Slide"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                    
                    <div className="w-px h-6 bg-dojo-divider mx-1" />
                    
                    <button 
                        onClick={() => setShowTranscript(!showTranscript)}
                        className={`p-2 rounded transition-colors ${showTranscript ? 'text-white bg-dojo-surface-elevated' : 'text-dojo-text-secondary hover:text-white hover:bg-dojo-surface-elevated'}`}
                        title="Toggle Transcript"
                    >
                        <FileText className="w-4 h-4" />
                    </button>
                    
                    <button 
                        onClick={() => setAudioEnabled(!audioEnabled)}
                        className="p-2 text-dojo-text-secondary hover:text-dojo-neon-cyan hover:bg-dojo-neon-cyan/10 rounded transition-colors"
                        title={audioEnabled ? "Mute Narration" : "Enable Narration"}
                    >
                        {audioEnabled ? <Volume2 className="w-4 h-4 text-dojo-neon-cyan" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                </div>

                {/* Mobile Audio Toggle Only */}
                <div className="sm:hidden">
                     <button 
                        onClick={() => setAudioEnabled(!audioEnabled)}
                        className="p-1.5 text-dojo-text-secondary hover:text-dojo-neon-cyan transition-colors"
                    >
                        {audioEnabled ? <Volume2 className="w-4 h-4 text-dojo-neon-cyan" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                </div>
                
                <div className="w-px h-6 bg-dojo-divider mx-1 sm:mx-2" />
                
                {/* Global Next Slide Button */}
                {/* Note: In a full implementation, validation state is lifted. For now, it's just a UI element. */}
                <button 
                    onClick={canAdvance ? onNext : undefined}
                    disabled={!canAdvance}
                    className={`ml-1 sm:ml-2 px-3 sm:px-4 py-1.5 rounded text-xs sm:text-sm font-bold flex items-center gap-1 transition-all ${
                        canAdvance 
                            ? 'bg-dojo-success text-[#0B1020] hover:bg-dojo-neon-glow shadow-[0_0_15px_rgba(34,230,122,0.3)] cursor-pointer' 
                            : 'bg-dojo-surface-elevated text-dojo-text-secondary border border-dojo-divider cursor-not-allowed opacity-50'
                    }`}
                >
                    <span className="hidden sm:inline">Next</span> 
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
            
        </div>
    );
}
