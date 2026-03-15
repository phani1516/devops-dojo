import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export interface TerminalWorkspaceProps {
    expectedCommand: string;
    successOutput: string;
    onSuccess: () => void;
}

export default function TerminalWorkspace({ expectedCommand, successOutput, onSuccess }: TerminalWorkspaceProps) {
    const [history, setHistory] = useState<{ cmd: string; out: string; isErr: boolean }[]>([]);
    const [input, setInput] = useState('');
    const [failedAttempts, setFailedAttempts] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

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

        // Basic fake validation
        if (cmd === expectedCommand) {
            out = successOutput;
            setFailedAttempts(0);
            onSuccess(); // Trigger global progression
        } else if (cmd === 'clear') {
            setHistory([]);
            setInput('');
            return;
        } else {
            isErr = true;
            if (cmd === 'pwd' && expectedCommand !== 'pwd') {
                out = '/home/operator/dojo';
                isErr = false; // Valid command, just not the one we want for the challenge
            } else if (cmd.startsWith('cd')) {
                const target = cmd.split(' ')[1];
                if (!target) {
                    out = ''; // cd with no args takes you home
                    isErr = false;
                } else {
                    out = `bash: cd: ${target}: No such file or directory`;
                }
            } else if (cmd.startsWith('ls')) {
                const target = cmd.split(' ')[1];
                if (target) {
                    out = `ls: cannot access '${target}': No such file or directory`;
                } else {
                    out = 'projects/  documents/  config.yaml  readme.md'; // Default ls mock
                    isErr = false;
                }
            } else if (cmd.startsWith('cat') || cmd.startsWith('nano') || cmd.startsWith('vim')) {
                out = `bash: ${cmd.split(' ')[0]}: Permission denied (Sandbox restriction)`;
            } else if (cmd.startsWith('sudo')) {
                out = `operator is not in the sudoers file. This incident will be reported.`;
                out = `bash: ${cmd.split(' ')[0]}: command not found`;
            }
            // If it reaches here, it evaluated as an error or an incorrect command
            setFailedAttempts(prev => prev + 1);
        }

        setHistory(prev => [...prev, { cmd, out, isErr }]);
        setInput('');
    };

    return (
        <div 
            className="flex-1 bg-[#0A0D14] p-4 font-mono text-sm overflow-hidden flex flex-col relative h-[50vh] lg:h-auto"
            onClick={() => inputRef.current?.focus()}
        >
            {/* Ambient inner glow */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(34,230,122,0.03)]" />

            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between mb-4 border-b border-dojo-divider pb-2">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-dojo-text-secondary/20" />
                    <div className="w-3 h-3 rounded-full bg-dojo-text-secondary/20" />
                    <div className="w-3 h-3 rounded-full bg-dojo-text-secondary/20" />
                </div>
                <span className="text-xs text-dojo-text-secondary opacity-60 uppercase tracking-widest">dojo-sandbox-tty1</span>
            </div>

            {/* Terminal Window */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide pr-2 space-y-3 pb-20 z-10">
                {/* Welcome Message */}
                <div className="mb-6 opacity-70">
                    <p className="text-dojo-neon-emerald">DevOps Dojo Linux Sandbox v2.0</p>
                    <p className="text-dojo-text-secondary">Type your commands to interact with the simulated environment.</p>
                </div>

                {/* Command History */}
                {history.map((entry, idx) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={idx} 
                        className="space-y-1"
                    >
                        <div className="flex items-center gap-2">
                            <span className="text-dojo-neon-emerald font-semibold">student@dojo:~$</span>
                            <span className="text-white">{entry.cmd}</span>
                        </div>
                        {entry.out && (
                            <div className={`pl-2 whitespace-pre-wrap ${entry.isErr ? 'text-dojo-error' : 'text-dojo-text-secondary'}`}>
                                {entry.out}
                            </div>
                        )}
                    </motion.div>
                ))}

                {/* Active Input Line */}
                <form onSubmit={handleExecute} className="flex items-center gap-2 mt-2">
                    <span className="text-dojo-neon-emerald font-semibold shrink-0">student@dojo:~$</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 bg-transparent outline-none text-white border-none caret-dojo-neon-emerald placeholder:text-dojo-error/50"
                        placeholder={failedAttempts >= 3 ? `Hint: type '${expectedCommand}'` : ''}
                        autoComplete="off"
                        spellCheck="false"
                    />
                </form>
            </div>
        </div>
    );
}
