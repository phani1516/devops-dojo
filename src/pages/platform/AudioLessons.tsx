import { Headphones, Play, ArrowRight, Library } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AudioLessons() {
    const navigate = useNavigate();

    return (
        <div className="flex-1 flex flex-col items-center p-6 bg-dojo-bg-primary pt-12 pb-32">
            
            <div className="text-center max-w-2xl mb-12">
                <div className="w-20 h-20 bg-purple-500/10 border-2 border-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
                    <Headphones className="w-10 h-10 text-purple-400" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">The Audio Archive</h1>
                <p className="text-dojo-text-secondary text-lg leading-relaxed">
                    Listen to deep-dive narrations of DevOps concepts while on the go. 
                    These tracks expand on the core curriculum with real-world war stories and architectural philosophy.
                </p>
            </div>

            <div className="w-full max-w-3xl space-y-4">
                {[
                    { id: 1, title: "The Philosophy of Everything is a File", duration: "12:45", category: "Linux Architectures", status: "Available" },
                    { id: 2, title: "Anatomy of an Outage: DNS Failure", duration: "18:20", category: "War Stories", status: "Available" },
                    { id: 3, title: "Why We Use Containers", duration: "15:10", category: "Docker Foundations", status: "Coming Soon" },
                ].map((track) => {
                    const isAvailable = track.status === 'Available';
                    return (
                    <div
                        key={track.id}
                        aria-disabled={!isAvailable}
                        className={`glass-panel p-4 rounded-xl flex items-center gap-4 transition-colors group ${
                            isAvailable
                                ? 'hover:border-purple-500/50 cursor-pointer'
                                : 'opacity-60 cursor-not-allowed'
                        }`}
                    >
                        <div className="w-12 h-12 bg-dojo-surface-elevated rounded-lg flex items-center justify-center shrink-0 border border-dojo-divider group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-colors">
                            <Play className="w-5 h-5 text-dojo-text-secondary group-hover:text-purple-400 fill-current opacity-70 group-hover:opacity-100" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-white mb-0.5">{track.title}</h3>
                            <p className="text-xs text-dojo-text-secondary flex items-center gap-2">
                                <Library className="w-3 h-3" />
                                {track.category}
                            </p>
                        </div>
                        <div className="text-right">
                            <span className={`text-xs font-mono px-2 py-1 rounded border ${track.status === 'Available' ? 'bg-dojo-success/10 text-dojo-success border-dojo-success/30' : 'bg-dojo-surface text-dojo-text-secondary border-dojo-divider'}`}>
                                {track.status}
                            </span>
                            <div className="text-xs text-dojo-text-secondary mt-1">{track.duration}</div>
                        </div>
                    </div>
                    );
                })}
            </div>

            <div className="mt-12 text-center">
                 <button 
                    onClick={() => navigate('/foundations/linux')}
                    className="inline-flex items-center gap-2 bg-dojo-surface-elevated hover:bg-white text-white hover:text-black border border-dojo-divider px-6 py-3 rounded-xl font-bold transition-all"
                >
                    Back to Interactive Curriculum
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>

        </div>
    );
}
