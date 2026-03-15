import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Quiz Data (5 questions for end of module 1)
const quizData = {
    title: "Terminal Foundations Check",
    description: "Verify your understanding of basic navigation and directory structures.",
    questions: [
        {
            id: 1,
            scenario: "You have just opened a new terminal session. You need to verify exactly which directory you are currently in to avoid creating files in the wrong location.",
            actionType: "Select the correct command:",
            options: ["ls -la", "pwd", "cd /home", "echo $PATH"],
            correctIndex: 1,
            explanation: "pwd (Print Working Directory) outputs the absolute path of your current location in the filesystem."
        },
        {
            id: 2,
            scenario: "You are looking for a hidden configuration file named `.bashrc` in your current directory. A normal directory listing doesn't show it.",
            actionType: "Which flag must you add to your command?",
            options: ["ls -l", "ls -r", "ls -a", "ls -h"],
            correctIndex: 2,
            explanation: "The -a (all) flag tells the ls command to show hidden files (files starting with a dot)."
        },
        {
            id: 3,
            scenario: "You are currently in `/var/log` and you want to quickly return to your home directory `/home/operator`. You don't want to type the full path.",
            actionType: "Select the shortcut command:",
            options: ["cd home", "cd ~", "cd ..", "return"],
            correctIndex: 1,
            explanation: "The tilde (~) symbol is a universal shortcut in Linux shells that represents the current user's home directory."
        },
        {
            id: 4,
            scenario: "You run `ls` and see a file colored blue (in most standard terminal themes) with a name like `config_backup`.",
            actionType: "What does the blue color typically signify?",
            options: ["It is an executable script.", "It is a hidden file.", "It is a directory.", "It is a broken symlink."],
            correctIndex: 2,
            explanation: "By convention, the ls command colors directories blue to distinguish them from standard files."
        },
        {
            id: 5,
            scenario: "You attempt to run `cd /root` but receive a 'Permission denied' error.",
            actionType: "Why did this happen?",
            options: [
                "The directory does not exist.",
                "You are already in that directory.",
                "Your standard user account lacks the privileges to enter the root user's home directory.",
                "The cd command is broken."
            ],
            correctIndex: 2,
            explanation: "/root is the personal home directory of the superuser (root). It is locked down to prevent standard users from exploring it."
        }
    ]
};

export default function Quiz() {
    const navigate = useNavigate();
    // const { id } = useParams(); // Module ID reserved for fetching real data
    
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [quizComplete, setQuizComplete] = useState(false);

    const question = quizData.questions[currentQuestionIdx];
    const isCorrect = selectedAnswer === question.correctIndex;

    const handleSubmit = () => {
        if (selectedAnswer === null) return;
        setIsSubmitted(true);
        if (isCorrect) setScore(s => s + 1);
    };

    const handleNext = () => {
        if (currentQuestionIdx + 1 < quizData.questions.length) {
            setCurrentQuestionIdx(prev => prev + 1);
            setSelectedAnswer(null);
            setIsSubmitted(false);
        } else {
            setQuizComplete(true);
        }
    };

    if (quizComplete) {
        const passed = score >= 4; // Require 80% to pass
        
        return (
            <div className="min-h-full bg-dojo-bg-primary pt-20 px-6 flex justify-center pb-32">
                <div className="max-w-xl w-full">
                    <div className="glass-panel p-10 rounded-2xl text-center space-y-6">
                        
                        <div className="flex justify-center mb-4">
                            {passed ? (
                                <div className="w-24 h-24 rounded-full bg-dojo-success/20 border-2 border-dojo-success flex items-center justify-center shadow-[0_0_40px_rgba(34,230,122,0.4)]">
                                    <CheckCircle2 className="w-12 h-12 text-dojo-success" />
                                </div>
                            ) : (
                                <div className="w-24 h-24 rounded-full bg-dojo-error/20 border-2 border-dojo-error flex items-center justify-center shadow-[0_0_40px_rgba(255,107,107,0.4)]">
                                    <XCircle className="w-12 h-12 text-dojo-error" />
                                </div>
                            )}
                        </div>

                        <h2 className="text-3xl font-bold text-white">
                            {passed ? "Module Mastered!" : "Module Failed"}
                        </h2>
                        
                        <p className="text-dojo-text-secondary text-lg">
                            You scored <span className="font-bold text-white">{score}</span> out of {quizData.questions.length}.
                        </p>

                        {!passed && (
                            <div className="p-4 bg-dojo-warning/10 border border-dojo-warning/30 rounded-xl text-sm justify-start text-left flex gap-3 text-dojo-warning/90 mt-4 mb-4">
                                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                You need at least an 80% (4/5) to unlock the next module. Review the module and try again.
                            </div>
                        )}

                        <div className="pt-8 flex flex-col sm:flex-row gap-4">
                            {passed ? (
                                <button
                                    onClick={() => navigate('/foundations/linux/progress')}
                                    className="flex-1 bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] px-6 py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(34,230,122,0.3)] flex items-center justify-center gap-2"
                                >
                                    View Progress Report
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            ) : (
                                <button
                                    onClick={() => window.location.reload()}
                                    className="flex-1 bg-dojo-surface-elevated hover:bg-white text-white hover:text-black border border-dojo-divider px-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    Retake Quiz
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-full bg-dojo-bg-primary pt-12 px-6 flex flex-col items-center pb-32">
            
            {/* Header */}
            <div className="w-full max-w-3xl mb-8">
                <div className="flex items-center gap-2 text-sm text-dojo-text-secondary mb-4">
                    <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/foundations/linux/map')}>Linux Map</span>
                    <span>/</span>
                    <span className="text-dojo-neon-emerald">Module Quiz</span>
                </div>
                
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <BookOpen className="w-7 h-7 text-dojo-neon-cyan" />
                            {quizData.title}
                        </h1>
                        <p className="text-dojo-text-secondary mt-1">{quizData.description}</p>
                    </div>
                    
                    {/* Progress Indicator */}
                    <div className="flex gap-1.5">
                        {quizData.questions.map((_, idx) => (
                            <div 
                                key={idx} 
                                className={`w-10 h-1.5 rounded-full transition-colors ${
                                    idx === currentQuestionIdx ? 'bg-dojo-neon-cyan shadow-[0_0_10px_rgba(41,199,255,0.5)]' : 
                                    idx < currentQuestionIdx ? 'bg-dojo-success' : 'bg-dojo-surface-elevated'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Quiz Body */}
            <div className="w-full max-w-3xl glass-panel p-8 rounded-2xl relative">
                
                <h3 className="text-xs font-bold text-dojo-text-secondary uppercase tracking-widest mb-4">Scenario {currentQuestionIdx + 1} of {quizData.questions.length}</h3>
                <p className="text-lg text-white leading-relaxed mb-6">
                    {question.scenario}
                </p>
                <p className="text-sm font-semibold text-dojo-neon-cyan mb-4">
                    {question.actionType}
                </p>

                {/* Options */}
                <div className="space-y-3">
                    {question.options.map((opt, idx) => {
                        const isSelected = selectedAnswer === idx;
                        const isOptCorrect = idx === question.correctIndex;
                        
                        let btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 transition-all flex items-center justify-between ";
                        
                        if (!isSubmitted) {
                            btnClass += isSelected 
                                ? "bg-dojo-surface-elevated border-dojo-neon-cyan shadow-[0_0_15px_rgba(41,199,255,0.15)] ring-1 ring-dojo-neon-cyan/50" 
                                : "bg-[#0B1020] border-dojo-divider text-dojo-text-secondary hover:border-dojo-text-secondary/50 hover:bg-dojo-surface";
                        } else {
                            if (isOptCorrect) {
                                btnClass += "bg-dojo-success/10 border-dojo-success text-white";
                                if (isSelected) btnClass += " shadow-[0_0_15px_rgba(34,230,122,0.2)]";
                            } else if (isSelected && !isOptCorrect) {
                                btnClass += "bg-dojo-error/10 border-dojo-error text-white opacity-80";
                            } else {
                                btnClass += "bg-[#0B1020] border-dojo-divider text-dojo-text-secondary opacity-30";
                            }
                        }

                        return (
                            <button 
                                key={idx}
                                disabled={isSubmitted}
                                onClick={() => setSelectedAnswer(idx)}
                                className={btnClass}
                            >
                                <span className={!isSubmitted && isSelected ? "text-white font-semibold" : ""}>{opt}</span>
                                
                                {isSubmitted && isOptCorrect && (
                                    <CheckCircle2 className="w-5 h-5 text-dojo-success" />
                                )}
                                {isSubmitted && isSelected && !isOptCorrect && (
                                    <XCircle className="w-5 h-5 text-dojo-error" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Explanation and Next Step Container */}
                <AnimatePresence>
                    {isSubmitted && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                            className="overflow-hidden"
                        >
                            <div className={`p-5 rounded-xl border ${isCorrect ? 'bg-dojo-success/10 border-dojo-success/30' : 'bg-dojo-error/10 border-dojo-error/30'}`}>
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 mt-0.5">
                                        {isCorrect ? (
                                            <CheckCircle2 className="w-6 h-6 text-dojo-success" />
                                        ) : (
                                            <AlertCircle className="w-6 h-6 text-dojo-error" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className={`font-bold mb-1 ${isCorrect ? 'text-dojo-success' : 'text-dojo-error'}`}>
                                            {isCorrect ? "Correct!" : "Incorrect"}
                                        </h4>
                                        <p className="text-sm text-white/90 leading-relaxed">
                                            {question.explanation}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Actions */}
            <div className="w-full max-w-3xl mt-8 flex justify-end">
                {!isSubmitted ? (
                    <button
                        onClick={handleSubmit}
                        disabled={selectedAnswer === null}
                        className={`px-8 py-3 rounded-xl font-bold transition-all ${
                            selectedAnswer !== null 
                                ? 'bg-dojo-neon-cyan hover:bg-dojo-secondary-accent text-[#0B1020] shadow-[0_0_15px_rgba(41,199,255,0.3)]' 
                                : 'bg-dojo-surface-elevated text-dojo-text-secondary cursor-not-allowed border border-dojo-divider'
                        }`}
                    >
                        Check Answer
                    </button>
                ) : (
                    <button
                        onClick={handleNext}
                        className="px-8 py-3 rounded-xl font-bold bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] shadow-[0_0_15px_rgba(34,230,122,0.3)] flex items-center gap-2 group"
                    >
                        {currentQuestionIdx + 1 < quizData.questions.length ? "Next Question" : "Complete Quiz"}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                )}
            </div>

        </div>
    );
}
