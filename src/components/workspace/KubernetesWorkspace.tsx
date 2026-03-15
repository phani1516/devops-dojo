import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, File, Server, Box, Cpu } from 'lucide-react';

interface KubernetesWorkspaceProps {
    expectedCommand?: string;
    successOutput?: string;
    onSuccess?: () => void;
    initialManifest?: string;
}

// Mock AKS Cluster State

const MOCK_PODS = [
    { name: 'python-app-7d6f5c8-v9q1x', status: 'Running', namespace: 'default', node: 'aks-agentpool-1' },
    { name: 'python-app-7d6f5c8-k3m2a', status: 'Running', namespace: 'default', node: 'aks-agentpool-2' },
    { name: 'coredns-85598bn-p8j7h', status: 'Running', namespace: 'kube-system', node: 'aks-systempool-1' }
];
const MOCK_NODES = [
    { name: 'aks-agentpool-1', status: 'Ready', roles: 'worker', version: 'v1.28.3' },
    { name: 'aks-agentpool-2', status: 'Ready', roles: 'worker', version: 'v1.28.3' },
    { name: 'aks-systempool-1', status: 'Ready', roles: 'control-plane,worker', version: 'v1.28.3' }
];

export default function KubernetesWorkspace({ 
    expectedCommand = '', 
    successOutput = 'Command executed successfully.',
    onSuccess,
    initialManifest = '' 
}: KubernetesWorkspaceProps): JSX.Element {
    
    const [activeTab, setActiveTab] = useState('deployment.yaml');
    const [editorContext, setEditorContext] = useState(initialManifest || 'apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: python-app\\n...');
    
    // Terminal State
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<{type: 'cmd' | 'out' | 'err' | 'success', text: string}[]>([
        { type: 'out', text: 'AKS Control Plane Connected (v1.28.3)' },
        { type: 'out', text: 'az aks get-credentials --resource-group dojo-rg --name dojo-cluster' },
        { type: 'success', text: 'Merged "dojo-cluster" as current context in ~/.kube/config' }
    ]);
    const terminalEndRef = useRef<HTMLDivElement>(null);
    const [failedAttempts, setFailedAttempts] = useState(0);

    const scrollToBottom = () => {
        terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [history]);

    const handleCommandSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const cmd = input.trim();
        setHistory(prev => [...prev, { type: 'cmd', text: `$ ${cmd}` }]);
        setInput('');

        // Handle specific mocks or expected logic
        if (expectedCommand && cmd === expectedCommand) {
            setHistory(prev => [...prev, { type: 'success', text: successOutput }]);
            if (onSuccess) {
                setTimeout(onSuccess, 500);
            }
            setFailedAttempts(0);
        } else if (cmd === 'clear') {
            setHistory([]);
        } else if (cmd.startsWith('kubectl get pods')) {
             setHistory(prev => [...prev, { type: 'out', text: 'NAME                           READY   STATUS    RESTARTS   AGE\\npython-app-7d6f5c8-v9q1x       1/1     Running   0          2m\\npython-app-7d6f5c8-k3m2a       1/1     Running   0          2m' }]);
        } else if (cmd.startsWith('kubectl get nodes')) {
             setHistory(prev => [...prev, { type: 'out', text: 'NAME               STATUS   ROLES   AGE   VERSION\\naks-agentpool-1    Ready    <none>  10d   v1.28.3\\naks-agentpool-2    Ready    <none>  10d   v1.28.3\\naks-systempool-1   Ready    <none>  10d   v1.28.3' }]);
        } else if (cmd.startsWith('kubectl apply')) {
             setHistory(prev => [...prev, { type: 'out', text: 'deployment.apps/python-app configured' }]);
        } else {
             const attempts = failedAttempts + 1;
             setFailedAttempts(attempts);
             
             if (cmd.startsWith('kubectl')) {
                 setHistory(prev => [...prev, 
                     { type: 'err', text: `Error from server (NotFound): resources not found` }
                 ]);
             } else {
                 setHistory(prev => [...prev, 
                     { type: 'err', text: `bash: ${cmd.split(' ')[0]}: command not found` }
                 ]);
             }

             if (attempts >= 3 && expectedCommand) {
                 setHistory(prev => [...prev, { type: 'out', text: `💡 Hint: Try running '${expectedCommand}'` }]);
             }
        }
    };

    return (
        <div className="flex w-full h-full bg-[#0F1724] text-[#EAF2FF] font-mono text-sm">
            
            {/* Left Pane: Cluster Explorer */}
            <div className="w-64 border-r border-white/5 bg-[#1A2638] flex flex-col shrink-0">
                <div className="p-3 border-b border-white/5 text-xs text-[#9FB3C8] font-bold uppercase tracking-wider flex items-center gap-2">
                    <Server className="w-4 h-4 text-[#29C7FF]" />
                    AKS Cluster Explorer
                </div>
                
                <div className="flex-1 overflow-y-auto p-2 space-y-4 text-xs">
                    {/* Workloads */}
                    <div>
                        <div className="flex items-center gap-2 text-[#9FB3C8] px-2 py-1 mb-1">
                            <Box className="w-4 h-4" />
                            Workloads (Pods)
                        </div>
                        <div className="space-y-1">
                            {MOCK_PODS.map(pod => (
                                <div key={pod.name} className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 rounded cursor-pointer group">
                                    <div className={`w-2 h-2 rounded-full ${pod.status === 'Running' ? 'bg-[#22E67A]' : 'bg-[#FF6B6B]'}`} />
                                    <span className="truncate flex-1 group-hover:text-white transition-colors">{pod.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Infrastructure */}
                    <div>
                        <div className="flex items-center gap-2 text-[#9FB3C8] px-2 py-1 mb-1 mt-2">
                            <Cpu className="w-4 h-4" />
                            Nodes (Agent Pools)
                        </div>
                        <div className="space-y-1">
                            {MOCK_NODES.map(node => (
                                <div key={node.name} className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 rounded cursor-pointer group">
                                    <Server className="w-3.5 h-3.5 text-[#8B949E]" />
                                    <span className="truncate flex-1 group-hover:text-white transition-colors">{node.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Center Area (Top: Editor, Bottom: Terminal) */}
            <div className="flex-1 flex flex-col min-w-0">
                
                {/* Editor Pane */}
                <div className="flex-1 border-b border-white/5 flex flex-col min-h-[30%]">
                    {/* Editor Tabs */}
                    <div className="flex bg-[#161F2E] border-b border-white/5 text-xs">
                        {['deployment.yaml', 'service.yaml'].map(file => (
                            <button
                                key={file}
                                onClick={() => setActiveTab(file)}
                                className={`px-4 py-2 border-r border-white/5 flex items-center gap-2 transition-colors ${
                                    activeTab === file 
                                        ? 'bg-[#0F1724] text-white border-t-2 border-t-[#29C7FF]' 
                                        : 'text-[#9FB3C8] hover:bg-white/5 border-t-2 border-t-transparent'
                                }`}
                            >
                                <File className="w-3.5 h-3.5" />
                                {file}
                            </button>
                        ))}
                    </div>
                    {/* Editor Area */}
                    <div className="flex-1 relative bg-[#0F1724]">
                        <div className="absolute top-0 bottom-0 left-0 w-10 border-r border-white/5 flex flex-col items-end py-4 pr-2 text-[#9FB3C8] text-xs select-none break-words">
                            {[...Array(20)].map((_, i) => <div key={i}>{i + 1}</div>)}
                        </div>
                        <textarea
                            value={editorContext}
                            onChange={(e) => setEditorContext(e.target.value)}
                            spellCheck={false}
                            className="w-full h-full bg-transparent text-[#EAF2FF] resize-none outline-none pl-14 pr-4 py-4 focus:ring-1 focus:ring-inset focus:ring-[#29C7FF]/30 leading-relaxed font-mono whitespace-pre text-sm"
                            placeholder="apiVersion: v1..."
                        />
                    </div>
                </div>

                {/* Terminal Pane */}
                <div className="flex-1 bg-[#0D1117] flex flex-col min-h-[30%]">
                    <div className="px-4 py-2 bg-[#161F2E] border-b border-[#30363D] flex items-center gap-2 shrink-0">
                        <TerminalIcon className="w-4 h-4 text-[#8B949E]" />
                        <span className="text-xs text-[#8B949E] font-medium uppercase tracking-wider">Cluster Shell (kubectl)</span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-2 select-text" onClick={() => document.getElementById('k8s-cmd-input')?.focus()}>
                        {history.map((line, i) => (
                            <div key={i} className={`whitespace-pre-wrap ${
                                line.type === 'cmd' ? 'text-white font-semibold' :
                                line.type === 'err' ? 'text-[#FF6B6B]' :
                                line.type === 'success' ? 'text-[#22E67A]' :
                                'text-[#EAF2FF] opacity-90'
                            }`}>
                                {line.text}
                            </div>
                        ))}
                        
                        <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 mt-2">
                            <span className="text-dojo-neon-cyan font-bold">~</span>
                            <input
                                id="k8s-cmd-input"
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="flex-1 bg-transparent outline-none text-white border-none focus:ring-0 p-0"
                                autoFocus
                                autoComplete="off"
                                spellCheck="false"
                                placeholder={failedAttempts >= 3 && expectedCommand ? expectedCommand : ''}
                            />
                        </form>
                        <div ref={terminalEndRef} />
                    </div>
                </div>

            </div>
        </div>
    );
}
