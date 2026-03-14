import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ShieldAlert, CheckCircle2, ArrowRight, Activity, Flag } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock challenge data
const challengeData = {
    id: 1,
    title: "Mission: Secure the Logs",
    context: "A recent security audit flagged an open log directory. You need to create a secure archive, move it to a backup location, and clean up the exposed files.",
    tasks: [
        { id: 1, text: "Navigate to `/var/log/nginx`", expected: "cd /var/log/nginx" },
        { id: 2, text: "Create an archive named `access-backup.tar.gz`", expected: "tar -czf access-backup.tar.gz *" },
        { id: 3, text: "Move the archive to `/backup/secure/`", expected: "mv access-backup.tar.gz /backup/secure/" },
        { id: 4, text: "Verify your current directory is `/var/log/nginx`", expected: "pwd", skipIfAlreadyThere: true }
    ]
};

export default function Challenge() {
    const navigate = useNavigate();
    // const { id } = useParams(); // Reserved for fetching specific challenge data
    
    const [history, setHistory] = useState<{ cmd: string; out: string; isErr: boolean }[]>([]);
    const [input, setInput] = useState('');
    const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
    const [missionComplete, setMissionComplete] = useState(false);
    
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (inputRef.current) inputRef.current.focus();
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleExecute = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.trim();
        if (!cmd) return;

        let out = '';
        let isErr = false;
        let advancedTask = false;

        const currentTask = challengeData.tasks[currentTaskIndex];

        if (cmd === currentTask.expected) {
            out = "Task conditions met. Proceeding...\n";
            advancedTask = true;
        } else if (cmd === 'clear') {
            setHistory([]);
            setInput('');
            return;
        } else {
            isErr = true;
            out = `bash: command failed or does not meet mission parameters: ${cmd}`;
        }

        setHistory(prev => [...prev, { cmd, out, isErr }]);
        setInput('');

        if (advancedTask) {
            if (currentTaskIndex + 1 < challengeData.tasks.length) {
                setCurrentTaskIndex(prev => prev + 1);
            } else {
                setMissionComplete(true);
            }
        }
    };

    return (
        <div className="flex h-full w-full bg-dojo-bg-primary overflow-hidden relative">
            
            {/* Left: Stricter Terminal Pane */}
            <div className="flex-1 flex flex-col border-r border-dojo-warning/20 relative" onClick={() => inputRef.current?.focus()}>
                
                {/* Warning Header */}
                <div className="h-10 bg-dojo-warning/10 border-b border-dojo-warning/20 flex items-center px-4 gap-2">
                    <ShieldAlert className="w-4 h-4 text-dojo-warning" />
                    <span className="text-xs font-bold text-dojo-warning uppercase tracking-widest">Active Mission Environment</span>
                </div>

                {/* Terminal Content */}
                <div ref={scrollRef} className="flex-1 bg-[#050810] p-6 font-mono text-sm overflow-y-auto scrollbar-hide space-y-3 pb-20">
                    <div className="mb-6 opacity-70">
                        <p className="text-dojo-warning">Initiating secure enclave connection...</p>
                        <p className="text-dojo-text-secondary">Connected to node-alpha-7. Strict command validation enabled.</p>
                    </div>

                    {history.map((entry, idx) => (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={idx} className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="text-dojo-warning font-semibold">operator@node-7:~$</span>
                                <span className="text-white">{entry.cmd}</span>
                            </div>
                            {entry.out && (
                                <div className={`pl-2 whitespace-pre-wrap ${entry.isErr ? 'text-dojo-error' : 'text-dojo-text-secondary'}`}>
                                    {entry.out}
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {!missionComplete && (
                        <form onSubmit={handleExecute} className="flex items-center gap-2 mt-4">
                            <span className="text-dojo-warning font-semibold shrink-0">operator@node-7:~$</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="flex-1 bg-transparent outline-none text-white border-none caret-dojo-warning"
                                autoComplete="off"
                                spellCheck="false"
                            />
                        </form>
                    )}
                </div>
            </div>

            {/* Right: Mission Orders */}
            <div className="w-[400px] bg-dojo-surface flex flex-col overflow-y-auto scrollbar-hide">
                <div className="p-8 space-y-8">
                    
                    {/* Header */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-dojo-warning/10 border border-dojo-warning/20 text-xs font-semibold text-dojo-warning mb-4">
                            <Activity className="w-4 h-4" />
                            Live Challenge
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">{challengeData.title}</h2>
                        <p className="text-sm text-dojo-text-secondary leading-relaxed">
                            {challengeData.context}
                        </p>
                    </div>

                    {/* Task List */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-dojo-text-secondary uppercase tracking-widest border-b border-dojo-divider pb-2">Mission Objectives</h3>
                        
                        <div className="space-y-3">
                            {challengeData.tasks.map((task, idx) => {
                                const isCompleted = idx < currentTaskIndex || missionComplete;
                                const isActive = idx === currentTaskIndex && !missionComplete;
                                
                                return (
                                    <div key={task.id} className={`p-4 rounded-lg border transition-all ${
                                        isCompleted ? 'bg-dojo-success/10 border-dojo-success shadow-[0_0_15px_rgba(34,230,122,0.1)]' : 
                                        isActive ? 'bg-[#0B1020] border-dojo-warning ring-1 ring-dojo-warning/50' : 
                                        'bg-[#0B1020] border-dojo-divider opacity-50'
                                    }`}>
                                        <div className="flex items-start gap-3">
                                            {isCompleted ? (
                                                <CheckCircle2 className="w-5 h-5 text-dojo-success shrink-0 mt-0.5" />
                                            ) : isActive ? (
                                                <div className="w-5 h-5 rounded-full border-2 border-dojo-warning flex items-center justify-center shrink-0 mt-0.5">
                                                    <div className="w-2 h-2 rounded-full bg-dojo-warning animate-pulse" />
                                                </div>
                                            ) : (
                                                <div className="w-5 h-5 rounded-full border-2 border-dojo-text-secondary shrink-0 mt-0.5" />
                                            )}
                                            <p className={`text-sm ${isActive ? 'text-white' : 'text-dojo-text-secondary'}`}>
                                                {task.text}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Completion State */}
                    {missionComplete && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pt-8 border-t border-dojo-divider">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-dojo-success/20 border border-dojo-success flex items-center justify-center shadow-[0_0_20px_rgba(34,230,122,0.3)]">
                                    <Flag className="w-6 h-6 text-dojo-success" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-dojo-success">Mission Passed</h4>
                                    <p className="text-xs text-dojo-text-secondary">+50 XP Awarded</p>
                                </div>
                            </div>
                            
                            <button 
                                onClick={() => navigate('/cli/linux/quiz/1')}
                                className="w-full bg-dojo-success hover:bg-dojo-neon-glow text-[#0B1020] px-6 py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(34,230,122,0.3)] flex items-center justify-center gap-2 group"
                            >
                                Proceed to Quiz
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    )}

                </div>
            </div>

        </div>
    );
}
