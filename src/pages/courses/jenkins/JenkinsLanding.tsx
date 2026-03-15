import { useNavigate } from 'react-router-dom';
import { PlayCircle, ShieldCheck, Cog, FileCode, LayoutGrid } from 'lucide-react';

export default function JenkinsLanding() {
    const navigate = useNavigate();

    return (
        <div className="flex-1 overflow-y-auto bg-[#0D1117] relative">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#d82a29]/10 via-transparent to-transparent blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-[#d82a29]/10 border border-[#d82a29]/30 flex items-center justify-center shadow-lg shadow-[#d82a29]/5">
                        <Cog className="w-10 h-10 text-[#f05a5a]" />
                    </div>
                    <div>
                        <div className="text-[#8B949E] font-bold tracking-wider text-sm mb-1 uppercase">CI/CD Mastery</div>
                        <h1 className="text-4xl font-extrabold text-white">Jenkins Pipelines</h1>
                    </div>
                </div>

                <div className="max-w-3xl">
                    <h2 className="text-xl text-[#C9D1D9] leading-relaxed mb-10">
                        Master the industry's most ubiquitous automation server. Write Declarative Pipelines, 
                        manage agents, and build robust continuous integration flows with our interactive simulator.
                    </h2>
                    
                    <button 
                        onClick={() => navigate('/cicd/jenkins/map')}
                        className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#d82a29] hover:bg-[#b01e1d] text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-[#d82a29]/30 overflow-hidden"
                    >
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                        <PlayCircle className="w-6 h-6 relative z-10" />
                        <span className="relative z-10 text-white">Start Building Pipelines</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
                    <div className="bg-[#161B22] border border-[#30363D] p-6 rounded-2xl relative overflow-hidden group hover:border-[#d82a29]/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Cog className="w-24 h-24" />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-[#d82a29]/10 flex items-center justify-center mb-6">
                            <FileCode className="w-6 h-6 text-[#f05a5a]" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Declarative Syntax</h3>
                        <p className="text-[#8B949E] leading-relaxed">
                            Learn the modern standard for defining pipelines as code in Jenkinsfiles.
                        </p>
                    </div>

                    <div className="bg-[#161B22] border border-[#30363D] p-6 rounded-2xl relative overflow-hidden group hover:border-[#d82a29]/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Cog className="w-24 h-24" />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-[#d82a29]/10 flex items-center justify-center mb-6">
                            <LayoutGrid className="w-6 h-6 text-[#f05a5a]" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Stage View</h3>
                        <p className="text-[#8B949E] leading-relaxed">
                            Visualize your pipeline structure and understand feedback rapidly.
                        </p>
                    </div>

                    <div className="bg-[#161B22] border border-[#30363D] p-6 rounded-2xl relative overflow-hidden group hover:border-[#d82a29]/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Cog className="w-24 h-24" />
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-[#d82a29]/10 flex items-center justify-center mb-6">
                            <ShieldCheck className="w-6 h-6 text-[#f05a5a]" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Docker Agents</h3>
                        <p className="text-[#8B949E] leading-relaxed">
                            Run Jenkins jobs securely in isolated environments without dependency hell.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
