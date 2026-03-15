import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Lightbulb, CheckCircle2, ArrowRight, ShieldCheck, Flag } from 'lucide-react';
import { SlideData } from '../../data/linuxCurriculum';

interface TeachingPaneProps {
    lessonData: SlideData;
    isSuccess: boolean;
    onNext: () => void;
}

export default function TeachingPane({ lessonData, isSuccess, onNext }: TeachingPaneProps) {
    const [selectedHint, setSelectedHint] = useState<number | null>(null);
    const [showHint, setShowHint] = useState(false);

    // Reset hint state when slide changes
    useEffect(() => {
        setSelectedHint(null);
        setShowHint(false);
    }, [lessonData.id]);

    // Parse bold text for markdown-lite support
    const parseText = (text: string) => {
        if (!text) return null;
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, index) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={index} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    const renderSlideContent = () => {
        switch (lessonData.type) {
            case 'intro':
            case 'recap':
                return (
                    <div className="space-y-6">
                        <div className="w-16 h-16 rounded-2xl bg-dojo-surface-elevated border border-dojo-divider flex items-center justify-center mb-6 shadow-lg">
                            <Flag className="w-8 h-8 text-dojo-neon-cyan" />
                        </div>
                        <h2 className="text-3xl font-bold text-white leading-tight">{lessonData.title}</h2>
                        <div className="text-dojo-text-secondary leading-relaxed text-base whitespace-pre-wrap">
                            {parseText(lessonData.content || '')}
                        </div>
                        <button 
                            onClick={onNext}
                            className="mt-8 bg-dojo-surface-elevated hover:bg-white text-white hover:text-black border border-dojo-divider px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
                        >
                            Continue
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                );
            case 'reward':
                return (
                    <div className="space-y-6 text-center pt-10">
                        <div className="w-24 h-24 rounded-full bg-dojo-success/10 border-4 border-dojo-success/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(34,230,122,0.2)]">
                            <ShieldCheck className="w-12 h-12 text-dojo-success" />
                        </div>
                        <h2 className="text-3xl font-bold text-white">{lessonData.title}</h2>
                        <div className="text-dojo-text-secondary leading-relaxed text-base max-w-sm mx-auto">
                            {parseText(lessonData.content || '')}
                        </div>
                        <div className="pt-8">
                            <button 
                                onClick={onNext}
                                className="bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(34,230,122,0.3)] inline-flex items-center gap-2 group"
                            >
                                Advance to Next Module
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                );
            case 'learn':
            case 'challenge':
            default:
                return (
                    <div className="space-y-8">
                         <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                {lessonData.type === 'challenge' ? (
                                    <span className="px-2 py-1 bg-dojo-warning/20 border border-dojo-warning/50 text-dojo-warning text-xs font-bold uppercase tracking-wider rounded">Mission Scenario</span>
                                ) : (
                                    <span className="px-2 py-1 bg-dojo-neon-cyan/20 border border-dojo-neon-cyan/50 text-dojo-neon-cyan text-xs font-bold uppercase tracking-wider rounded">Instruction</span>
                                )}
                            </div>
                            <h2 className="text-3xl font-bold text-white">{lessonData.title}</h2>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-8">
                            
                            {/* Learning Objective */}
                            {lessonData.learningObjective && (
                                <div className="bg-dojo-surface-elevated/50 border-l-2 border-dojo-neon-cyan p-4 rounded-r-lg shadow-sm">
                                    <h3 className="text-[10px] font-bold text-dojo-neon-cyan uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <CheckCircle2 className="w-3 h-3" />
                                        Learning Objective
                                    </h3>
                                    <p className="text-white text-sm leading-relaxed">{parseText(lessonData.learningObjective)}</p>
                                </div>
                            )}

                            {/* Concept Explanation */}
                            <div className="text-dojo-text-secondary leading-relaxed text-sm md:text-base whitespace-pre-wrap">
                                {parseText(lessonData.conceptExplanation || lessonData.content || '')}
                            </div>

                            {/* Syntax Widget */}
                            {lessonData.syntax && (
                                <div className="mt-6">
                                    <h3 className="text-xs font-bold text-dojo-text-secondary uppercase tracking-wider mb-2">Syntax Structure</h3>
                                    <code className="block bg-[#0B1020] border border-dojo-divider p-4 rounded-xl text-dojo-neon-cyan font-mono text-sm shadow-inner">
                                        {lessonData.syntax}
                                    </code>
                                </div>
                            )}

                            {/* Examples Widget */}
                            {lessonData.examples && lessonData.examples.length > 0 && (
                                <div className="mt-6 space-y-2">
                                    <h3 className="text-xs font-bold text-dojo-text-secondary uppercase tracking-wider mb-2">Examples in action</h3>
                                    <div className="space-y-2">
                                        {lessonData.examples.map((ex, idx) => (
                                            <div key={idx} className="bg-dojo-surface flex items-start gap-3 border border-dojo-divider p-3 rounded-lg text-sm group hover:border-dojo-text-secondary/30 transition-colors">
                                                <Terminal className="w-4 h-4 text-dojo-text-secondary mt-0.5" />
                                                <code className="text-white font-mono break-all">{ex}</code>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Common Mistakes Widget */}
                            {lessonData.commonMistakes && lessonData.commonMistakes.length > 0 && (
                                <div className="mt-6 bg-dojo-error/5 border border-dojo-error/20 p-5 rounded-xl">
                                    <h3 className="text-[10px] font-bold text-dojo-error uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <ShieldCheck className="w-3 h-3" />
                                        Watch Out For
                                    </h3>
                                    <ul className="space-y-3">
                                        {lessonData.commonMistakes.map((mistake, idx) => (
                                            <li key={idx} className="flex gap-3 text-sm text-dojo-text-secondary/90 leading-relaxed">
                                                <span className="text-dojo-error mt-0.5">•</span>
                                                <span>{parseText(mistake)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </motion.div>

                        {/* Hint System Toggle */}
                        {lessonData.hintData && (
                            <button 
                                onClick={() => setShowHint(!showHint)}
                                className="flex items-center gap-2 text-sm font-semibold text-dojo-text-secondary hover:text-dojo-neon-cyan transition-colors"
                            >
                                <Lightbulb className="w-4 h-4" />
                                {showHint ? "Hide Intelligence" : "Request Intelligence"}
                            </button>
                        )}

                        {/* Hint Content UI */}
                        <AnimatePresence>
                            {showHint && lessonData.hintData && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-5 rounded-xl border border-dojo-divider bg-dojo-surface-elevated shadow-lg mt-4">
                                        <p className="text-sm font-medium text-white mb-4">{parseText(lessonData.hintData.question)}</p>
                                        <div className="space-y-2 flex flex-col">
                                            {lessonData.hintData?.options.map((opt, idx) => {
                                                const isSelected = selectedHint === idx;
                                                const isCorrect = idx === lessonData.hintData?.correctIndex;
                                                const hasSelected = selectedHint !== null;

                                                let btnClass = "text-left px-4 py-3 rounded-lg border text-sm transition-all ";
                                                if (!hasSelected) {
                                                    btnClass += "bg-[#0B1020] border-dojo-divider text-dojo-text-secondary hover:border-dojo-neon-cyan/50 hover:text-white";
                                                } else if (isCorrect) {
                                                    btnClass += "bg-dojo-success/20 border-dojo-success text-white shadow-[0_0_15px_rgba(34,230,122,0.15)]";
                                                } else if (isSelected && !isCorrect) {
                                                    btnClass += "bg-dojo-error/20 border-dojo-error text-white opacity-75";
                                                } else {
                                                    btnClass += "bg-[#0B1020] border-dojo-divider text-dojo-text-secondary opacity-50";
                                                }

                                                return (
                                                    <button 
                                                        key={idx} 
                                                        onClick={() => !hasSelected && setSelectedHint(idx)}
                                                        disabled={hasSelected}
                                                        className={btnClass}
                                                    >
                                                        {parseText(opt)}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
        }
    };

    return (
        <div className="flex-1 bg-dojo-surface overflow-y-auto scrollbar-hide flex flex-col relative h-[calc(100vh-120px)] lg:h-auto">
            
            <div className="p-6 md:p-8 max-w-2xl mx-auto w-full pb-32">
                {renderSlideContent()}
            </div>

            {/* Bottom Terminal Status Banner (Sticky for Learn/Challenge only) */}
            {(lessonData.type === 'learn' || lessonData.type === 'challenge') && (
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-dojo-surface/95 backdrop-blur-md border-t border-dojo-divider z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
                    <div className="max-w-2xl mx-auto w-full">
                        {!isSuccess ? (
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-dojo-surface-elevated border border-dojo-divider flex shrink-0 items-center justify-center">
                                    <Terminal className="w-5 h-5 text-dojo-text-secondary" />
                                </div>
                                <div>
                                    <h4 className="text-[10px] md:text-xs font-bold text-dojo-text-secondary uppercase tracking-widest mb-1">
                                        {lessonData.type === 'challenge' ? 'Required Action' : 'Try it out'}
                                    </h4>
                                    <p className="text-xs md:text-sm text-white font-medium">Awaiting terminal input...</p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 md:gap-4">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-dojo-success/20 border border-dojo-success flex shrink-0 items-center justify-center shadow-[0_0_20px_rgba(34,230,122,0.3)]">
                                        <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-dojo-success" />
                                    </div>
                                    <div>
                                        <h4 className="text-base md:text-lg font-bold text-dojo-success">Command Accepted</h4>
                                        <p className="text-xs md:text-sm text-dojo-text-secondary">Terminal output verified.</p>
                                    </div>
                                </div>
                                
                                <button 
                                    onClick={onNext}
                                    className="bg-dojo-success hover:bg-dojo-neon-glow text-[#0B1020] px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold transition-all shadow-[0_0_15px_rgba(34,230,122,0.4)] flex items-center gap-2 group text-sm md:text-base"
                                >
                                    Next
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
