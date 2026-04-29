import { motion } from 'framer-motion';
import { Terminal, Zap, ArrowRight, Play, Workflow, Boxes } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDojoStore } from '../../store/useDojoStore';

export default function Home() {
    const navigate = useNavigate();
    const { userProfile } = useDojoStore();

    const learningPaths = [
        { title: 'CLI Fundamentals', desc: 'Master Linux & Git', icon: <Terminal className="w-6 h-6" />, color: 'neon-emerald', path: '/foundations/linux' },
        { title: 'CI/CD Pipelines', desc: 'Automate with Jenkins', icon: <Workflow className="w-6 h-6" />, color: 'neon-cyan', path: '/cicd/jenkins' },
        { title: 'Containerization', desc: 'Docker & Kubernetes', icon: <Boxes className="w-6 h-6" />, color: 'purple-400', path: '/containers/docker' }
    ];

    return (
        <div className="min-h-full pb-20">
            {/* HERO SECTION */}
            <section className="relative pt-24 pb-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dojo-surface-elevated border border-dojo-divider text-xs font-semibold text-dojo-neon-cyan mb-8 tracking-wide uppercase">
                        <Zap className="w-3 h-3" />
                        Platform V2.0 Now Live
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white leading-tight break-words">
                        Master DevOps. <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-dojo-neon-emerald to-dojo-neon-cyan">Right in your browser.</span>
                    </h1>
                    
                    <p className="text-lg md:text-xl text-dojo-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
                        A premium guided learning dojo. No installations, no complex local environments. Just pure, immersive tech skill-building.
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <button 
                            onClick={() => navigate('/foundations/linux')}
                            className="bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] px-8 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(34,230,122,0.4)] flex items-center gap-2 group"
                        >
                            Start Learning Free
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => navigate('/foundations/linux/map')}
                            className="bg-dojo-surface hover:bg-dojo-surface-elevated text-white border border-dojo-divider px-8 py-3.5 rounded-xl font-semibold transition-colors flex items-center gap-2">
                            View Curriculum
                        </button>
                    </div>
                </motion.div>
                
                {/* Floating Mockup Teaser */}
                <motion.div 
                     initial={{ opacity: 0, y: 40 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                     className="mt-20 w-full max-w-5xl rounded-2xl overflow-hidden glass-panel-elevated shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-t-dojo-neon-emerald/30 border-l-dojo-neon-emerald/20 flex relative"
                >
                    {/* Fake UI Header */}
                    <div className="h-8 bg-[#0B1020]/80 w-full absolute top-0 left-0 flex items-center px-4 gap-2 border-b border-dojo-divider">
                        <div className="w-3 h-3 rounded-full bg-dojo-error/80" />
                        <div className="w-3 h-3 rounded-full bg-dojo-warning/80" />
                        <div className="w-3 h-3 rounded-full bg-dojo-success/80" />
                    </div>
                    {/* The split screen fake */}
                    <div className="w-[60%] h-64 bg-[#0B1020] mt-8 p-6 font-mono text-sm text-dojo-neon-emerald flex flex-col justify-end relative">
                         <div className="absolute inset-0 bg-gradient-to-t from-dojo-neon-emerald/5 to-transparent pointer-events-none" />
                         <p className="text-dojo-text-secondary">Welcome to the DevOps Dojo Terminal instance.</p>
                         <p className="flex items-center gap-2 mt-2">
                             <span className="text-dojo-neon-emerald">student@dojo:~$</span> 
                             <span className="w-2 h-4 bg-dojo-neon-emerald animate-pulse" />
                         </p>
                    </div>
                    <div className="w-[40%] h-64 bg-dojo-surface mt-8 p-6 border-l border-dojo-divider relative overflow-hidden">
                        <div className="w-1 h-12 bg-dojo-neon-emerald absolute left-0 top-6" />
                        <div className="w-20 h-4 bg-dojo-text-secondary/20 rounded mb-4" />
                        <div className="w-full h-8 bg-dojo-text-primary/10 rounded mb-4" />
                        <div className="w-3/4 h-4 bg-dojo-text-secondary/10 rounded mb-2" />
                        <div className="w-5/6 h-4 bg-dojo-text-secondary/10 rounded" />
                    </div>
                </motion.div>
            </section>

            {/* DASHBOARD ELEMENTS */}
            <section className="px-6 lg:px-12 max-w-7xl mx-auto mb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Continue Learning Card */}
                    <button 
                        onClick={() => navigate('/foundations/linux')}
                        className="md:col-span-2 glass-panel p-6 rounded-2xl text-left hover:border-dojo-neon-emerald/50 group transition-all relative overflow-hidden flex items-center justify-between"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-dojo-neon-emerald/5 rounded-full blur-[80px] group-hover:bg-dojo-neon-emerald/10 transition-colors pointer-events-none" />
                        <div>
                            <p className="text-sm font-semibold text-dojo-neon-emerald mb-2">Continue Learning</p>
                            <h3 className="text-2xl font-bold text-white mb-2">Finding Your Footing</h3>
                            <p className="text-dojo-text-secondary flex items-center gap-2 text-sm">
                                <Terminal className="w-4 h-4" /> CLI Fundamentals &gt; Module 1.1
                            </p>
                        </div>
                        <div className="hidden sm:flex w-14 h-14 rounded-full bg-dojo-surface-elevated items-center justify-center group-hover:bg-dojo-neon-emerald group-hover:text-black transition-colors shadow-lg shadow-black/20">
                            <Play className="w-6 h-6 fill-current ml-1" />
                        </div>
                    </button>

                    {/* Quick Stats */}
                    <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
                        <p className="text-sm font-semibold text-dojo-text-secondary mb-4">Your Profile</p>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-3xl font-bold text-white mb-1">{userProfile.xp.toLocaleString()}</p>
                                    <p className="text-xs text-dojo-neon-emerald flex items-center gap-1 font-mono uppercase tracking-widest">Total XP</p>
                                </div>
                                <div className="w-12 h-12 rounded-full border-4 border-dojo-surface-elevated border-t-dojo-neon-emerald flex items-center justify-center">
                                    <Zap className="w-5 h-5 text-dojo-neon-emerald" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between border-t border-dojo-divider pt-4">
                                <div>
                                    <p className="text-xl font-bold text-white mb-0">Level {userProfile.level}</p>
                                    <p className="text-xs text-dojo-text-secondary">Mission Rank: Apprentice</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-dojo-warning mb-0">{userProfile.streak}</p>
                                    <p className="text-[10px] text-dojo-text-secondary uppercase">Streak</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CURRICULUM PREVIEW */}
            <section className="px-6 lg:px-12 max-w-7xl mx-auto mb-20">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-white">Learning Paths</h2>
                    <button className="text-sm text-dojo-text-secondary hover:text-white transition-colors">See All Rankings</button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {learningPaths.map((path, i) => (
                        <div key={i} className="glass-panel p-1 rounded-2xl relative overflow-hidden group">
                           {/* Decorative glow */}
                           <div className="absolute inset-0 bg-gradient-to-br from-dojo-surface-elevated to-transparent opacity-50 z-0 pointer-events-none" />
                           
                           <div className="bg-dojo-surface rounded-xl p-6 relative z-10 h-full flex flex-col justify-between border border-transparent transition-all group-hover:border-dojo-divider group-hover:bg-dojo-surface-elevated/50">
                                <div>
                                    <div className={`w-12 h-12 rounded-xl bg-dojo-bg-primary border border-dojo-divider flex items-center justify-center mb-6 text-dojo-${path.color}`}>
                                        {path.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{path.title}</h3>
                                    <p className="text-sm text-dojo-text-secondary mb-6">{path.desc}</p>
                                </div>
                                <button 
                                    onClick={() => navigate(path.path)}
                                    className={`w-full py-2.5 rounded-lg text-sm font-semibold border transition-colors ${i === 0 ? 'bg-dojo-neon-emerald/10 border-dojo-neon-emerald/30 text-dojo-neon-emerald hover:bg-dojo-neon-emerald hover:text-black' : 'bg-dojo-surface-elevated border-dojo-divider text-white hover:border-dojo-text-secondary'}`}
                                >
                                    {i === 0 ? 'Resume Path' : 'Start Path'}
                                </button>
                           </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
