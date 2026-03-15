import { useNavigate } from 'react-router-dom';
import { PlayCircle, ShieldCheck, ArrowRight, Github } from 'lucide-react';

export default function GitHubActionsLanding() {
    const navigate = useNavigate();

    return (
        <div className="min-h-full pb-32">
            
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-[#30363D] bg-[#0D1117]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1F6FEB]/10 to-transparent opacity-50" />
                
                <div className="relative max-w-6xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
                    <div className="w-16 h-16 rounded-2xl bg-[#161B22] border border-[#30363D] flex items-center justify-center mb-8 shadow-lg">
                        <Github className="w-8 h-8 text-[#C9D1D9]" />
                    </div>
                    
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#C9D1D9] leading-tight mb-6">
                        GitHub Actions Pipelines
                    </h1>
                    
                    <p className="text-xl text-[#8B949E] max-w-2xl mb-10 leading-relaxed">
                        Master the tool powering open source and enterprise CI/CD. Write workflows, trigger actions, and automate deployments.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={() => navigate('/cicd/github-actions/map')}
                            className="bg-[#238636] hover:bg-[#2EA043] text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 group border border-transparent hover:border-white/20"
                        >
                            Start Automation Flow
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Feature Highlights */}
            <div className="max-w-6xl mx-auto px-6 lg:px-12 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Feature 1 */}
                    <div className="bg-[#161B22] border border-[#30363D] p-8 rounded-2xl hover:border-[#8B949E]/50 transition-colors">
                        <div className="w-12 h-12 rounded-xl bg-[#21262D] border border-[#30363D] flex items-center justify-center mb-6">
                            <PlayCircle className="w-6 h-6 text-[#58A6FF]" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">YAML Workflows</h3>
                        <p className="text-[#8B949E] leading-relaxed">
                            Write the exact syntax required to parse jobs, steps, and runners within the context of your repository.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-[#161B22] border border-[#30363D] p-8 rounded-2xl hover:border-[#8B949E]/50 transition-colors">
                        <div className="w-12 h-12 rounded-xl bg-[#21262D] border border-[#30363D] flex items-center justify-center mb-6">
                            <ShieldCheck className="w-6 h-6 text-[#3FB950]" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Live Runners</h3>
                        <p className="text-[#8B949E] leading-relaxed">
                            Trigger simulated workflows and watch the status checks pass just as they would in production.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
