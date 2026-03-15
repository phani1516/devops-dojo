import { motion } from 'framer-motion';
import { GitBranch, Clock, BarChart, ShieldCheck, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function GitLanding() {
    const navigate = useNavigate();

    const whatYouWillLearn = [
        "Master the mental model of the Git version control system.",
        "Track history without corrupting local files (add, commit, restore).",
        "Confidently handle branches and context switching without losing work.",
        "Synchronize with upstream repositories correctly (fetch, pull, push).",
        "Merge, rebase, and maintain shared history in a team environment.",
        "Execute a full DevOps monorepo capstone workflow safely.",
    ];

    return (
        <div className="min-h-full pb-20 pt-8 px-6 lg:px-12 max-w-5xl mx-auto">
            
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-dojo-text-secondary mb-12">
                <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
                <span>/</span>
                <span className="hover:text-white cursor-pointer transition-colors" onClick={() => navigate('/learning-paths')}>Learning Paths</span>
                <span>/</span>
                <span className="text-[#2EA043]">Git Version Control</span>
            </div>

            {/* Header Section */}
            <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
                <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#161B22] border border-[#30363D] text-xs font-semibold text-[#2EA043] mb-6 tracking-wide">
                        <GitBranch className="w-4 h-4" />
                        Source Control Fundamentals
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#C9D1D9] mb-6">
                        Git for DevOps <br className="hidden md:block" />& Collaboration
                    </h1>
                    
                    <p className="text-lg text-[#8B949E] leading-relaxed mb-8">
                        Stop memorizing cheat sheets and start understanding Git. This 10-module path puts you in a terminal-first, realistic DevOps monorepo simulator. Learn to inspect history, integrate safely, and recover calmly from mistakes.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <button 
                            onClick={() => navigate('/foundations/git/map')}
                            className="w-full sm:w-auto bg-[#238636] hover:bg-[#2EA043] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(46,160,67,0.3)] flex items-center justify-center gap-2 group"
                        >
                            Start Learning Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button 
                            onClick={() => navigate('/foundations/git/map')}
                            className="w-full sm:w-auto bg-[#161B22] hover:bg-[#30363D] text-[#C9D1D9] border border-[#30363D] px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                            View Curriculum
                        </button>
                    </div>
                </div>

                {/* Stats Card */}
                <div className="w-full md:w-80 shrink-0">
                    <div className="bg-[#0D1117] border border-[#30363D] p-6 rounded-2xl shadow-xl">
                        <h3 className="text-sm font-semibold text-[#8B949E] uppercase tracking-wider mb-6">Course Details</h3>
                        
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-[#161B22] border border-[#30363D] flex items-center justify-center text-[#58A6FF]">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-[#8B949E]">Estimated Time</p>
                                    <p className="font-semibold text-[#C9D1D9]">3 - 5 Hours</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-[#161B22] border border-[#30363D] flex items-center justify-center text-[#2EA043]">
                                    <BarChart className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-[#8B949E]">Skill Level</p>
                                    <p className="font-semibold text-[#C9D1D9]">Beginner to Intermediate</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-[#161B22] border border-[#30363D] flex items-center justify-center text-[#A371F7]">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-[#8B949E]">Prerequisites</p>
                                    <p className="font-semibold text-[#C9D1D9]">Basic CLI Knowledge</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-[#30363D]">
                            <h4 className="text-xs font-semibold text-[#8B949E] uppercase tracking-wider mb-4">Your Progress</h4>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-[#8B949E]">Completion</span>
                                <span className="font-semibold text-[#2EA043]">0%</span>
                            </div>
                            <div className="w-full h-2 bg-[#161B22] rounded-full overflow-hidden border border-[#30363D]">
                                <div className="h-full bg-[#2EA043] w-0 rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* What you'll learn */}
            <div className="mt-20">
                <h2 className="text-2xl font-bold text-[#C9D1D9] mb-8">What You'll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {whatYouWillLearn.map((item, index) => (
                        <div key={index} className="flex items-start gap-3 bg-[#0D1117] border border-[#30363D] p-4 rounded-xl">
                            <CheckCircle2 className="w-5 h-5 text-[#2EA043] shrink-0 mt-0.5" />
                            <p className="text-[#C9D1D9] text-sm leading-relaxed">{item}</p>
                        </div>
                    ))}
                </div>
            </div>

             <motion.div 
                 initial={{ opacity: 0, y: 40 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="mt-20 w-full aspect-video rounded-2xl overflow-hidden bg-[#0D1117] border border-[#30363D] flex flex-col items-center justify-center relative cursor-pointer group shadow-2xl"
                 onClick={() => navigate('/foundations/git/map')}
            >
                <div className="absolute inset-0 bg-[#0D1117]/80 group-hover:bg-[#0D1117]/60 transition-colors z-10" />
                
                <div className="w-20 h-20 rounded-full bg-[#238636]/20 flex items-center justify-center z-20 group-hover:scale-110 transition-transform">
                    <div className="w-16 h-16 rounded-full bg-[#238636] flex items-center justify-center shadow-[0_0_30px_rgba(46,160,67,0.5)]">
                        <Play className="w-8 h-8 fill-white text-white ml-1" />
                    </div>
                </div>
                <p className="mt-6 text-white font-semibold z-20 opacity-80 group-hover:opacity-100 transition-opacity">Preview the Git Interactive Workspace</p>
            </motion.div>

        </div>
    );
}
