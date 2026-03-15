import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface GitWorkspaceProps {
    expectedCommand: string;
    successOutput: string;
    onSuccess: () => void;
}

// A simple mock commit to display in the graph
interface GitCommit {
    id: string;
    message: string;
    branch: string;
    active: boolean;
}

export default function GitWorkspace({ expectedCommand, successOutput, onSuccess }: GitWorkspaceProps) {
    const [history, setHistory] = useState<{ cmd: string; out: string; isErr: boolean }[]>([]);
    const [input, setInput] = useState('');
    const [failedAttempts, setFailedAttempts] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Mock Git state to power the graph visually
    const [commits, setCommits] = useState<GitCommit[]>([
        { id: 'a1b2c3d', message: 'initial commit', branch: 'main', active: true }
    ]);
    const [branches, setBranches] = useState<string[]>(['main']);
    const [currentBranch, setCurrentBranch] = useState('main');

    // Auto focus and auto scroll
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

        // Visual Graph Effects
        if (cmd === 'git commit -m "update k8s deploy"') {
             setCommits(prev => [...prev.map(c => ({...c, active: false})), { id: 'x9y8z7a', message: 'update k8s deploy', branch: currentBranch, active: true }]);
        } else if (cmd.startsWith('git switch -c')) {
             const newBranch = cmd.split(' ')[3] || cmd.split(' ')[2];
             if (newBranch && !branches.includes(newBranch)) {
                 setBranches(prev => [...prev, newBranch]);
             }
             if (newBranch) setCurrentBranch(newBranch);
        } else if (cmd.startsWith('git switch') || cmd.startsWith('git checkout')) {
             const targetBranch = cmd.split(' ').pop() || '';
             if (branches.includes(targetBranch)) {
                 setCurrentBranch(targetBranch);
                 setCommits(prev => prev.map(c => ({...c, active: c.branch === targetBranch})));
             }
        } else if (cmd.startsWith('git branch')) {
             out = branches.map(b => (b === currentBranch ? `* ${b}` : `  ${b}`)).join('\n');
        }

        // Output parsing
        if (cmd === expectedCommand) {
            out = out || successOutput;
            setFailedAttempts(0);
            onSuccess();
        } else if (cmd === 'clear') {
            setHistory([]);
            setInput('');
            return;
        } else if (!out) {
            if (cmd === 'git status') {
                out = `On branch ${currentBranch}\nnothing to commit, working tree clean`;
            } else if (cmd === 'git log') {
                out = commits.slice().reverse().map(c => `commit ${c.id}\nAuthor: Learner\n\n    ${c.message}`).join('\n\n');
            } else if (cmd.startsWith('git')) {
                // If it's a git command we don't handle specifically, just pass it or fail
                isErr = true;
                out = `git: '${cmd.split(' ')[1]}' is not a git command. See 'git --help'.`;
            } else {
                isErr = true;
                out = `bash: ${cmd.split(' ')[0]}: command not found`;
            }
        }

        if (isErr || (!out && cmd !== expectedCommand)) {
            setFailedAttempts(prev => prev + 1);
        }

        setHistory(prev => [...prev, { cmd, out, isErr }]);
        setInput('');
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-[#0D1117] font-mono text-sm overflow-hidden border-r bg-dojo-bg-primary">
            
            {/* Top: Terminal Shell */}
            <div 
                className="flex-1 p-4 overflow-hidden flex flex-col relative"
                onClick={() => inputRef.current?.focus()}
            >
                {/* Terminal Header Bar (GitHub themed) */}
                <div className="flex items-center justify-between mb-4 border-b border-[#30363D] pb-2">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#30363D]" />
                        <div className="w-3 h-3 rounded-full bg-[#30363D]" />
                        <div className="w-3 h-3 rounded-full bg-[#30363D]" />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-[#8B949E] tracking-wider">~/dojo-repo</span>
                        <span className="text-xs bg-[#238636]/20 text-[#2EA043] px-2 py-0.5 rounded-full border border-[#2EA043]/30">branch: {currentBranch}</span>
                    </div>
                </div>

                {/* Terminal Output */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide pr-2 space-y-3 pb-4 z-10">
                    <div className="mb-6 opacity-80">
                        <p className="text-[#C9D1D9]">Git Collaborative Workspace Env</p>
                        <p className="text-[#8B949E]">Repository mounted. Ready for commands.</p>
                    </div>

                    {history.map((entry, idx) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={idx} 
                            className="space-y-1"
                        >
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[#2EA043] font-semibold">learner@dojo</span>
                                <span className="text-[#30363D]">:</span>
                                <span className="text-[#58A6FF]">~/dojo-repo</span>
                                <span className="text-[#C9D1D9]">$ {entry.cmd}</span>
                            </div>
                            {entry.out && (
                                <div className={`pl-2 whitespace-pre-wrap ${entry.isErr ? 'text-[#FF7B72]' : 'text-[#8B949E]'}`}>
                                    {entry.out}
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* Active Input Line */}
                    <form onSubmit={handleExecute} className="flex items-center gap-2 mt-2">
                        <span className="text-[#2EA043] font-semibold shrink-0">learner@dojo</span>
                        <span className="text-[#30363D] shrink-0">:</span>
                        <span className="text-[#58A6FF] shrink-0">~/dojo-repo</span>
                        <span className="text-[#C9D1D9] shrink-0">$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 bg-transparent outline-none text-[#C9D1D9] border-none caret-[#C9D1D9] placeholder:text-[#FF7B72]/50"
                            placeholder={failedAttempts >= 3 ? `Hint: type '${expectedCommand}'` : ''}
                            autoComplete="off"
                            spellCheck="false"
                        />
                    </form>
                </div>
            </div>

            {/* Bottom: Compact Visual Commit Graph */}
            <div className="h-48 border-t border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-end relative shadow-[inset_0_4px_24px_rgba(0,0,0,0.2)]">
                <div className="text-xs text-[#8B949E] uppercase tracking-widest font-semibold absolute top-3 left-4">Commit Graph</div>
                <div className="flex items-center space-x-8 px-8 flex-nowrap overflow-x-auto scrollbar-hide w-full py-4">
                    <AnimatePresence>
                        {commits.map((commit, i) => (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                key={commit.id}
                                className="relative flex flex-col items-center group cursor-pointer"
                            >
                                {/* connection line */}
                                {i > 0 && (
                                    <div className="absolute w-8 h-0.5 bg-[#30363D] right-full top-3" />
                                )}
                                
                                {/* node */}
                                <div className={`w-6 h-6 rounded-full border-2 z-10 
                                    ${commit.active ? 'bg-[#238636] border-[#2EA043] shadow-[0_0_12px_rgba(46,160,67,0.4)]' : 'bg-[#0D1117] border-[#30363D]'} 
                                    transition-colors duration-300`} 
                                />
                                
                                {/* tooltip popover */}
                                <div className="absolute bottom-8 opacity-0 group-hover:opacity-100 transition-opacity bg-[#0D1117] border border-[#30363D] rounded px-3 py-2 whitespace-nowrap z-20 shadow-xl pointer-events-none">
                                    <div className="text-[#C9D1D9] truncate max-w-[150px]">{commit.message}</div>
                                    <div className="flex justify-between items-center mt-1">
                                         <div className="text-[#8B949E] text-xs">[{commit.id}]</div>
                                         <div className="text-[#58A6FF] text-[10px] ml-2">{commit.branch}</div>
                                    </div>
                                </div>
                                
                                {/* simple subtle label below */}
                                <div className="mt-2 text-[10px] text-[#6E7681]">
                                    {commit.id}
                                </div>
                                {commit.active && (
                                    <div className="absolute top-8 mt-1 text-[10px] text-[#2EA043] font-bold tracking-widest bg-[#238636]/20 px-1 rounded">HEAD</div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
