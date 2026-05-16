
import React from 'react';
import { Satellite, Terminal, Activity, ShieldCheck } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-background border-t border-primary/30 relative overflow-hidden font-mono">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-primary/20 pb-12">
          
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <Satellite className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold tracking-widest font-sans uppercase">ORION</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-6">
              AI-POWERED MISSION INTELLIGENCE. PREDICTIVE TELEMETRY ANALYSIS AND AUTONOMOUS RESOLUTION FOR SATELLITE OPERATIONS CONSTELLATIONS.
            </p>
            <div className="flex flex-col gap-2 text-xs text-secondary">
              <div className="flex items-center gap-2">
                <Terminal className="w-3 h-3 text-primary" />
                <span>UPLINK: CONTACT@ORION-AI.SPACE</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-primary" />
                <span>HQ_COORDS: 37.7749° N, 122.4194° W</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-xs font-bold text-foreground mb-6 uppercase tracking-widest">DIR_SYSTEM</h4>
            <nav className="flex flex-col gap-4">
              <a href="#hero" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase flex items-center gap-2">
                <span className="text-primary/50">&gt;</span> OVERVIEW
              </a>
              <a href="#problem" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase flex items-center gap-2">
                <span className="text-primary/50">&gt;</span> DIAGNOSTICS
              </a>
              <a href="#solution" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase flex items-center gap-2">
                <span className="text-primary/50">&gt;</span> PROTOCOLS
              </a>
            </nav>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-foreground mb-6 uppercase tracking-widest">SECURITY_CLEARANCE</h4>
            <nav className="flex flex-col gap-4 mb-8">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase flex items-center gap-2">
                <ShieldCheck className="w-3 h-3 text-primary/50" />
                DATA_PRIVACY_REQ
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase flex items-center gap-2">
                <ShieldCheck className="w-3 h-3 text-primary/50" />
                TERMS_OF_ENGAGEMENT
              </a>
            </nav>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors">
                <span className="text-xs">LI</span>
              </a>
              <a href="#" className="w-8 h-8 border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors">
                <span className="text-xs">GH</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
            © {currentYear} ORION MISSION SYSTEMS. ALL SYSTEMS NOMINAL.
          </p>
          <div className="flex items-center gap-2 text-[10px] text-primary tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-blink"></span>
            SECURE_CONNECTION_ESTABLISHED
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
