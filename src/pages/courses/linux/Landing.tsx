import { motion } from 'framer-motion';
import { Terminal, Clock, BarChart, ShieldCheck, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LinuxLanding() {
    const navigate = useNavigate();

    const whatYouWillLearn = [
        "Navigate the filesystem like a pro using pwd, ls, and cd.",
        "Manipulate files and directories efficiently (cp, mv, rm, mkdir).",
        "Master text processing, filtering, and regex with grep, awk, and sed.",
        "Understand user permissions, ownership, and pure root privilege.",
        "Monitor system health and processes in real-time (top, htop, kill).",
        "Configure networking, analyze packets, and handle basic security.",
    ];

    return (
        <div className="min-h-full pb-20 pt-8 px-6 lg:px-12 max-w-5xl mx-auto">
            
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-dojo-text-secondary mb-12">
                <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
                <span>/</span>
                <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/learning-paths')}>Learning Paths</span>
                <span>/</span>
                <span className="text-dojo-neon-emerald">Linux CLI</span>
            </div>

            {/* Header Section */}
            <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
                <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dojo-surface-elevated border border-dojo-divider text-xs font-semibold text-dojo-neon-emerald mb-6 tracking-wide">
                        <Terminal className="w-4 h-4" />
                        CLI Fundamentals
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
                        Linux Systems <br className="hidden md:block" />& Operations
                    </h1>
                    
                    <p className="text-lg text-dojo-text-secondary leading-relaxed mb-8">
                        The command line is the foundation of DevOps. This premium 17-module path transforms you from an absolute beginner into a confident systems operator capable of managing files, processes, disks, and secure networks exclusively through the terminal.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <button 
                            onClick={() => navigate('/foundations/linux/map')}
                            className="w-full sm:w-auto bg-dojo-neon-emerald hover:bg-dojo-neon-glow text-[#0B1020] px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(34,230,122,0.3)] flex items-center justify-center gap-2 group"
                        >
                            Start Learning Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button 
                            onClick={() => navigate('/foundations/linux/map')}
                            className="w-full sm:w-auto bg-dojo-surface hover:bg-dojo-surface-elevated text-white border border-dojo-divider px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                            View Module Map
                        </button>
                    </div>
                </div>

                {/* Stats Card */}
                <div className="w-full md:w-80 shrink-0">
                    <div className="glass-panel p-6 rounded-2xl">
                        <h3 className="text-sm font-semibold text-dojo-text-secondary uppercase tracking-wider mb-6">Course Details</h3>
                        
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-dojo-surface-elevated border border-dojo-divider flex items-center justify-center text-dojo-neon-emerald">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-dojo-text-secondary">Estimated Time</p>
                                    <p className="font-semibold text-white">4 - 6 Hours</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-dojo-surface-elevated border border-dojo-divider flex items-center justify-center text-dojo-neon-cyan">
                                    <BarChart className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-dojo-text-secondary">Skill Level</p>
                                    <p className="font-semibold text-white">Beginner to Intermediate</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-dojo-surface-elevated border border-dojo-divider flex items-center justify-center text-purple-400">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-dojo-text-secondary">Prerequisites</p>
                                    <p className="font-semibold text-white">None</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-dojo-divider">
                            <h4 className="text-xs font-semibold text-dojo-text-secondary uppercase tracking-wider mb-4">Your Progress</h4>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-dojo-text-secondary">Completion</span>
                                <span className="font-semibold text-dojo-neon-emerald">0%</span>
                            </div>
                            <div className="w-full h-2 bg-dojo-bg-primary rounded-full overflow-hidden border border-dojo-divider">
                                <div className="h-full bg-dojo-neon-emerald w-0 rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* What you'll learn */}
            <div className="mt-20">
                <h2 className="text-2xl font-bold text-white mb-8">What You'll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {whatYouWillLearn.map((item, index) => (
                        <div key={index} className="flex items-start gap-3 glass-panel-elevated p-4 rounded-xl">
                            <CheckCircle2 className="w-5 h-5 text-dojo-neon-emerald shrink-0 mt-0.5" />
                            <p className="text-dojo-text-primary text-sm leading-relaxed">{item}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Teaser Video/Image replacement */}
             <motion.div 
                 initial={{ opacity: 0, y: 40 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="mt-20 w-full aspect-video rounded-2xl overflow-hidden glass-panel flex flex-col items-center justify-center relative cursor-pointer group"
                 onClick={() => navigate('/foundations/linux/map')}
            >
                <div className="absolute inset-0 bg-dojo-bg-primary/80 group-hover:bg-dojo-bg-primary/60 transition-colors z-10" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVoNDBNMzAuNSAwVjQwIiBzdHJva2U9InJnYmEoMzQsIDIzMCwgMTIyLCAwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] pointer-events-none z-0" />
                
                <div className="w-20 h-20 rounded-full bg-dojo-neon-emerald/20 flex items-center justify-center z-20 group-hover:scale-110 transition-transform">
                    <div className="w-16 h-16 rounded-full bg-dojo-neon-emerald flex items-center justify-center shadow-[0_0_30px_rgba(34,230,122,0.5)]">
                        <Play className="w-8 h-8 fill-dojo-bg-primary text-dojo-bg-primary ml-1" />
                    </div>
                </div>
                <p className="mt-6 text-white font-semibold z-20 opacity-80 group-hover:opacity-100 transition-opacity">Preview the Interactive Terminal</p>
            </motion.div>

        </div>
    );
}
