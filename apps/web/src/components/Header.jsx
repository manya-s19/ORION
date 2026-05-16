
import React, { useState } from 'react';
import { Menu, X, Satellite } from 'lucide-react';
import { Button } from '@/components/ui/button';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'SYS_OVERVIEW', href: 'hero' },
    { label: 'DIAGNOSTICS', href: 'problem' },
    { label: 'TELEMETRY_UI', href: 'solution' },
    { label: 'CORE_LOGIC', href: 'why-different' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button 
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 group transition-colors duration-200"
          >
            <Satellite className="w-5 h-5 text-primary group-hover:text-foreground transition-colors" />
            <div className="flex flex-col items-start">
              <span className="text-lg font-bold tracking-widest text-foreground">ORION</span>
              <span className="text-[10px] font-mono text-primary uppercase tracking-widest">MISSION_INTEL_NODE</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors duration-200 uppercase tracking-widest"
              >
                [{link.label}]
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-primary/70 mr-4">
              <span className="w-2 h-2 rounded-full bg-primary animate-blink"></span>
              STS: NOMINAL
            </div>
            <Button 
              onClick={() => scrollToSection('solution')}
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono text-xs tracking-widest uppercase rounded-none"
            >
              INIT_TRIAL
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary transition-colors hover:text-foreground"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-primary/30">
          <nav className="flex flex-col px-4 py-6 gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-sm font-mono text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
              >
                &gt; {link.label}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('solution')}
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono text-xs tracking-widest uppercase rounded-none mt-4"
            >
              EXECUTE_TRIAL_INIT
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
