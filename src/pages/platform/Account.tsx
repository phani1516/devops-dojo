import { User, Settings, Shield, Bell, LogOut, Hexagon } from 'lucide-react';

export default function Account() {
    return (
        <div className="flex-1 bg-dojo-bg-primary pt-12 px-6 pb-32">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                    <User className="w-8 h-8 text-dojo-neon-cyan" />
                    Operator Profile
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Col: Profile Card & Nav */}
                    <div className="lg:col-span-1 space-y-6">
                        
                        <div className="glass-panel p-6 rounded-2xl text-center">
                            <div className="w-24 h-24 rounded-full bg-dojo-surface-elevated border-2 border-dojo-divider flex items-center justify-center mx-auto mb-4 relative">
                                <User className="w-10 h-10 text-dojo-text-secondary" />
                                <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-dojo-success border-2 border-[#0B1020]" />
                            </div>
                            <h2 className="text-xl font-bold text-white mb-1">Guest Operator</h2>
                            <p className="text-sm text-dojo-text-secondary mb-4">dojo_initiate_992</p>
                            
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dojo-neon-cyan/10 border border-dojo-neon-cyan/30 text-xs font-bold text-dojo-neon-cyan uppercase tracking-wider">
                                <Hexagon className="w-3 h-3" />
                                Level 1
                            </div>
                        </div>

                        <div className="glass-panel rounded-2xl overflow-hidden text-sm">
                            <button className="w-full text-left px-5 py-4 border-b border-dojo-divider hover:bg-dojo-surface-elevated text-white font-semibold flex items-center gap-3 transition-colors">
                                <Settings className="w-4 h-4 text-dojo-text-secondary" />
                                General Settings
                            </button>
                            <button className="w-full text-left px-5 py-4 border-b border-dojo-divider hover:bg-dojo-surface-elevated text-dojo-text-secondary flex items-center gap-3 transition-colors">
                                <Shield className="w-4 h-4 text-dojo-text-secondary" />
                                Security & Privacy
                            </button>
                            <button className="w-full text-left px-5 py-4 border-b border-dojo-divider hover:bg-dojo-surface-elevated text-dojo-text-secondary flex items-center gap-3 transition-colors">
                                <Bell className="w-4 h-4 text-dojo-text-secondary" />
                                Notifications
                            </button>
                            <button className="w-full text-left px-5 py-4 hover:bg-dojo-error/10 text-dojo-error flex items-center gap-3 transition-colors">
                                <LogOut className="w-4 h-4 text-dojo-error" />
                                Sign Out
                            </button>
                        </div>
                    </div>

                    {/* Right Col: Settings Area */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass-panel p-8 rounded-2xl">
                            <h3 className="text-xl font-bold text-white mb-6 border-b border-dojo-divider pb-4">Personal Information</h3>
                            
                            <form className="space-y-5">
                                <div className="grid grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-bold text-dojo-text-secondary uppercase tracking-wider mb-2">First Name</label>
                                        <input type="text" className="w-full bg-[#0B1020] border border-dojo-divider rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dojo-neon-cyan transition-colors" defaultValue="Guest" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-dojo-text-secondary uppercase tracking-wider mb-2">Last Name</label>
                                        <input type="text" className="w-full bg-[#0B1020] border border-dojo-divider rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dojo-neon-cyan transition-colors" defaultValue="Operator" />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-bold text-dojo-text-secondary uppercase tracking-wider mb-2">Email Address</label>
                                    <input type="email" className="w-full bg-[#0B1020] border border-dojo-divider rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dojo-neon-cyan transition-colors" defaultValue="guest@devopsdojo.io" />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-dojo-text-secondary uppercase tracking-wider mb-2">Terminal Theme Preference</label>
                                    <select className="w-full bg-[#0B1020] border border-dojo-divider rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dojo-neon-cyan transition-colors appearance-none">
                                        <option>Dojo Default (Neon Emerald)</option>
                                        <option>Cyberpunk (Magenta/Cyan)</option>
                                        <option>High Contrast (Black/White)</option>
                                        <option>Classic Ubuntu (Aubergine)</option>
                                    </select>
                                </div>

                                <div className="pt-4">
                                    <button type="button" className="bg-dojo-surface-elevated hover:bg-white text-white hover:text-black border border-dojo-divider px-6 py-3 rounded-xl font-bold transition-all">
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
