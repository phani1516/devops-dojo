import { Users, Lock, ArrowRight, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Community() {
    const navigate = useNavigate();

    return (
        <div className="flex-1 bg-dojo-bg-primary pt-12 px-6 flex justify-center pb-32">
            <div className="max-w-2xl w-full">
                
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-blue-500/10 border-2 border-blue-500 rounded-2xl md:rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                        <Users className="w-10 h-10 text-blue-400" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-3">Operator Syndicate</h1>
                    <p className="text-dojo-text-secondary text-lg">
                        The private community for DevOps Dojo initiates. Discuss technical challenges, share scripts, and network with other operators.
                    </p>
                </div>

                <div className="glass-panel p-8 rounded-2xl text-center border-dojo-warning/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-dojo-warning to-transparent opacity-50"></div>
                    
                    <Lock className="w-12 h-12 text-dojo-warning mx-auto mb-4 opacity-70" />
                    <h2 className="text-xl font-bold text-white mb-2">Clearance Required</h2>
                    <p className="text-sm text-dojo-text-secondary mb-6 max-w-md mx-auto">
                        Access to the Syndicate forums unlocks after completing at least 50% of the Linux or Git Foundations paths. Your current clearance is too low.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
                        <div className="bg-[#0B1020] border border-dojo-divider p-3 rounded-xl text-left">
                            <span className="text-[10px] text-dojo-text-secondary uppercase tracking-widest block mb-1">Your Clearance</span>
                            <span className="font-mono text-dojo-neon-cyan font-bold">Lvl 1 (Initiate)</span>
                        </div>
                        <div className="bg-[#0B1020] border border-dojo-divider p-3 rounded-xl text-left">
                            <span className="text-[10px] text-dojo-text-secondary uppercase tracking-widest block mb-1">Required</span>
                            <span className="font-mono text-dojo-warning font-bold">Lvl 5 (Operator)</span>
                        </div>
                    </div>

                    <button 
                        onClick={() => navigate('/foundations/linux')}
                        className="bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] px-8 py-3 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(34,230,122,0.3)] inline-flex items-center gap-2 group"
                    >
                        Increase Clearance
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-dojo-text-secondary text-sm">
                    <MessageSquare className="w-4 h-4" />
                    <span>2,401 Operators currently online in secure channels.</span>
                </div>

            </div>
        </div>
    );
}
