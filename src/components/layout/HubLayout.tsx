import { Outlet, useLocation } from 'react-router-dom';
import GlobalNav from '../navigation/GlobalNav';

export default function HubLayout() {
    const location = useLocation();
    const isHome = location.pathname === '/';
    
    return (
        <div className="flex flex-col h-screen bg-dojo-bg-primary text-dojo-text-primary font-sans overflow-hidden relative selection:bg-dojo-neon-emerald/30 selection:text-white">
            
            {/* Global Ambient Glows (Subtle) */}
            <div className="absolute top-0 right-[15%] w-[40vw] h-[40vw] min-w-[600px] bg-dojo-neon-emerald/5 rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[50vw] h-[50vw] min-w-[600px] bg-dojo-neon-cyan/5 rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen" />

            {/* Deep Grid Overlay on Home only */}
            {isHome && (
                 <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVoNDBNMzAuNSAwVjQwIiBzdHJva2U9InJnYmEoMTIwLDE4MCwxNjAsMC4wMikiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] pointer-events-none z-0 opacity-60" />
            )}

            {/* Persistent Top Navigation for Hub Pages */}
            <GlobalNav />

            {/* Main Content Area - Render child routes here */}
            <main className="flex-1 overflow-y-auto overflow-x-hidden relative z-10 scrollbar-hide">
                <Outlet />
            </main>
        </div>
    );
}
