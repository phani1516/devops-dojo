import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Box, Play, CheckCircle2, FileCode, ShieldCheck, Terminal } from 'lucide-react';
import DockerSidebar from '../../../components/navigation/DockerSidebar';

export default function DockerLanding() {
    const navigate = useNavigate();

    return (
        <div className="flex h-screen w-full bg-[#0B1020] text-white overflow-hidden">
            <DockerSidebar />
            
            <main className="flex-1 overflow-y-auto scrollbar-hide">
                <div className="max-w-5xl mx-auto px-12 py-20 space-y-16">
                    {/* Hero Section */}
                    <div className="space-y-6">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 bg-dojo-neon-cyan/10 border border-dojo-neon-cyan/30 rounded-full text-dojo-neon-cyan text-xs font-bold uppercase tracking-wider"
                        >
                            <Box className="w-4 h-4" />
                            Container Engineering
                        </motion.div>
                        
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Docker <span className="text-dojo-neon-cyan opacity-80">Packaging</span></h1>
                            <p className="mt-6 text-xl text-dojo-text-secondary max-w-2xl leading-relaxed">
                                Master the art of lightweight, predictable, and secure application packaging. This is a VS Code-inspired, production-first Docker environment.
                            </p>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="pt-4 flex items-center gap-4">
                            <button 
                                onClick={() => navigate('/containers/docker/map')}
                                className="group relative px-8 py-4 bg-dojo-neon-cyan text-[#0B1020] font-bold rounded-lg overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(41,199,255,0.4)] flex items-center gap-3"
                            >
                                <Play className="w-5 h-5 fill-current" />
                                Start Engine
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </button>
                        </motion.div>
                    </div>

                    {/* Features/Curriculum Grid */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="grid md:grid-cols-2 gap-6 pt-12 border-t border-white/5">
                        <div className="bg-[#111827] border border-white/5 p-8 rounded-2xl hover:border-dojo-neon-cyan/30 transition-colors">
                            <FileCode className="w-8 h-8 text-dojo-neon-cyan mb-4" />
                            <h3 className="text-xl font-bold mb-2">Smart Dockerfiles</h3>
                            <p className="text-dojo-text-secondary leading-relaxed">Write build recipes that leverage layer caching, multi-stage builds, and strict ignore rules.</p>
                        </div>
                        <div className="bg-[#111827] border border-white/5 p-8 rounded-2xl hover:border-[#F5B942]/30 transition-colors">
                            <ShieldCheck className="w-8 h-8 text-[#F5B942] mb-4" />
                            <h3 className="text-xl font-bold mb-2">Production Security</h3>
                            <p className="text-dojo-text-secondary leading-relaxed">Eliminate unnecessary packages, build minimal images, and enforce non-root runtime policies.</p>
                        </div>
                        <div className="bg-[#111827] border border-white/5 p-8 rounded-2xl hover:border-dojo-neon-emerald/30 transition-colors">
                            <Terminal className="w-8 h-8 text-dojo-neon-emerald mb-4" />
                            <h3 className="text-xl font-bold mb-2">Integrated Workspace</h3>
                            <p className="text-dojo-text-secondary leading-relaxed">Work in a realistic IDE. Edit source files, control the build context, and launch containers from the terminal.</p>
                        </div>
                        <div className="bg-[#111827] border border-white/5 p-8 rounded-2xl flex flex-col justify-center items-center text-center opacity-70">
                            <CheckCircle2 className="w-8 h-8 text-dojo-text-secondary mb-4" />
                            <h3 className="text-xl font-bold mb-2">16 Hands-On Modules</h3>
                            <p className="text-sm text-dojo-text-secondary">From basics to a complete packaging capstone.</p>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
