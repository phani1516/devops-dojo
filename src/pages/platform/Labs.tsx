import { Beaker, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Labs() {
    const navigate = useNavigate();

    return (
        <div className="flex-1 flex items-center justify-center p-6 bg-dojo-bg-primary">
            <div className="text-center max-w-lg">
                <div className="w-20 h-20 bg-dojo-neon-cyan/10 border-2 border-dojo-neon-cyan rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(41,199,255,0.2)]">
                    <Beaker className="w-10 h-10 text-dojo-neon-cyan" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-4">Interactive Labs Arena</h1>
                <p className="text-dojo-text-secondary text-lg mb-8 leading-relaxed">
                    Unstructured sandbox environments for practicing real-world scenarios without the guardrails of the guided curriculum.
                </p>
                <div className="inline-block p-4 bg-[#0B1020] border border-dojo-divider rounded-xl w-full text-left mb-6">
                    <p className="text-sm text-dojo-neon-emerald font-mono mb-2">STATUS: SYSTEM_INITIALIZING</p>
                    <p className="text-sm text-dojo-text-secondary">Lab environments are currently being provisioned. Please complete the core learning paths first.</p>
                </div>
                <button 
                    onClick={() => navigate('/foundations/linux')}
                    className="flex items-center justify-center gap-2 bg-dojo-surface-elevated hover:bg-white text-white hover:text-black border border-dojo-divider px-6 py-3 rounded-xl font-bold transition-all w-full"
                >
                    Return to Guided Path
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
