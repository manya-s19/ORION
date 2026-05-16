
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { AlertTriangle, Crosshair, Cpu, Zap, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

// Dummy data for telemetry visualizations
const telemetryData = [
  { time: 'T-12:00', power: 42.1, thermal: 18.5, predicted: 42.0 },
  { time: 'T-10:00', power: 42.8, thermal: 18.7, predicted: 42.5 },
  { time: 'T-08:00', power: 44.5, thermal: 19.2, predicted: 43.0 },
  { time: 'T-06:00', power: 47.2, thermal: 21.5, predicted: 43.5 }, // Anomaly starts
  { time: 'T-04:00', power: 52.1, thermal: 25.8, predicted: 44.0 },
  { time: 'T-02:00', power: 65.4, thermal: 32.1, predicted: 44.5 },
  { time: 'T-00:00', power: 89.9, thermal: 45.0, predicted: 45.0 }, // Threshold failure
];

const probabilityData = [
  { hour: '00', safe: 99, risk: 1 },
  { hour: '04', safe: 95, risk: 5 },
  { hour: '08', safe: 82, risk: 18 },
  { hour: '12', safe: 65, risk: 35 },
  { hour: '16', safe: 40, risk: 60 },
  { hour: '20', safe: 15, risk: 85 },
  { hour: '24', safe: 2, risk: 98 },
];

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-primary/50 p-3 font-mono text-xs shadow-lg shadow-background/80">
        <p className="text-primary mb-2 border-b border-primary/30 pb-1">{`TIME: ${label}`}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="flex justify-between gap-4">
            <span>{entry.name.toUpperCase()}:</span>
            <span>{entry.value.toFixed(1)}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
}

function HomePage() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>ORION // MISSION INTELLIGENCE</title>
        <meta name="description" content="ORION AI Copilot: Predictive telemetry analysis for satellite operations." />
      </Helmet>

      <Header />

      <main>
        {/* HERO SECTION */}
        <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden border-b border-primary/30 pt-16">
          {/* Orbital Background Elements */}
          <div className="absolute inset-0 z-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
          
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
            {/* Center Planet/Node */}
            <div className="w-4 h-4 rounded-full bg-primary relative shadow-[0_0_30px_hsl(var(--primary))]"></div>
            {/* Orbits */}
            <div className="absolute w-[300px] h-[300px] rounded-full border border-primary/20 border-dashed"></div>
            <div className="absolute w-[500px] h-[500px] rounded-full border border-primary/10 border-dashed"></div>
            <div className="absolute w-[800px] h-[800px] rounded-full border border-primary/5 border-dashed"></div>
            
            {/* Orbiting Elements */}
            <div className="absolute w-[300px] h-[300px] animate-orbit">
              <div className="w-2 h-2 rounded-full bg-foreground shadow-[0_0_10px_#fff]"></div>
            </div>
            <div className="absolute w-[500px] h-[500px] animate-orbit-reverse">
              <div className="w-3 h-3 rounded-full bg-destructive shadow-[0_0_15px_hsl(var(--destructive))]"></div>
            </div>
          </div>

          {/* NASA Image Overlay */}
          <div 
            className="absolute inset-0 z-0 opacity-10 mix-blend-screen pointer-events-none"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1688413399498-e35ed74b554f)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="tech-panel p-8 md:p-12"
              >
                <div className="flex items-center gap-3 mb-6 font-mono text-xs text-primary tracking-widest uppercase">
                  <span className="w-2 h-2 bg-primary animate-blink"></span>
                  MISSION STATUS: OPERATIONAL
                </div>
                
                <h1 className="mb-6 text-foreground font-sans uppercase">
                  ORION <br/>
                  <span className="text-3xl md:text-4xl text-secondary">AI MISSION INTELLIGENCE</span>
                </h1>
                
                <p className="font-mono text-sm md:text-base text-muted-foreground mb-8 leading-relaxed max-w-xl">
                  &gt; REPLACING REACTIVE MONITORING WITH PREDICTIVE AUTONOMY.<br/>
                  &gt; ANALYZING TELEMETRY STREAMS TO IDENTIFY FAILURE SIGNATURES 4-8 HOURS BEFORE CRITICAL THRESHOLDS ARE REACHED.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
                  <Button 
                    onClick={() => scrollToSection('solution')}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-mono text-xs tracking-widest uppercase px-8 h-12"
                  >
                    [ INIT_TRIAL_SEQUENCE ]
                  </Button>
                  <Button 
                    onClick={() => scrollToSection('problem')}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/10 rounded-none font-mono text-xs tracking-widest uppercase px-8 h-12"
                  >
                    ACCESS_DIAGNOSTICS
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden lg:block font-mono text-xs space-y-4"
              >
                <div className="border border-primary/30 bg-primary/5 p-4 flex justify-between items-center">
                  <span className="text-muted-foreground">ACTIVE_NODES_2024</span>
                  <span className="text-primary">2,483</span>
                </div>
                <div className="border border-primary/30 bg-primary/5 p-4 flex justify-between items-center">
                  <span className="text-muted-foreground">PREDICTION_WINDOW</span>
                  <span className="text-primary">04-08 HOURS</span>
                </div>
                <div className="border border-primary/30 bg-primary/5 p-4 flex justify-between items-center">
                  <span className="text-muted-foreground">SYSTEM_LOAD</span>
                  <span className="text-primary">NOMINAL (42%)</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PROBLEM SECTION */}
        <section id="problem" className="py-24 relative border-b border-primary/30">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-primary/20 pb-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-sans text-foreground">SYSTEM DIAGNOSTICS</h2>
                <p className="font-mono text-xs text-muted-foreground mt-2 uppercase tracking-widest">
                  IDENTIFYING INEFFICIENCIES IN LEGACY MONITORING PROTOCOLS
                </p>
              </div>
              <div className="font-mono text-xs text-destructive animate-pulse mt-4 md:mt-0">
                [ WARNING: MULTIPLE ANOMALIES DETECTED ]
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                {
                  id: "ERR_01",
                  title: "THRESHOLD-BASED ALERTS MISS EARLY SIGNATURES",
                  desc: "Legacy systems trigger only when critical thresholds are breached. Micro-anomalies building over 4-8 hours remain undetected until catastrophic failure.",
                  metric: "DETECTION_DELAY: +6.4H"
                },
                {
                  id: "ERR_02",
                  title: "REACTIVE RESPONSE DELAYS CRITICAL ACTIONS",
                  desc: "Raw telemetry dumps require manual parsing by PhD engineers at 3 AM. Context is lost, leading to delayed corrective maneuvers.",
                  metric: "RESOLUTION_TIME: SUB-OPTIMAL"
                },
                {
                  id: "ERR_03",
                  title: "POWER DRAW ANOMALIES UNDETECTED",
                  desc: "Thermal gradients and attitude control micro-corrections tell a complete story that static alerts ignore entirely.",
                  metric: "DATA_LOSS: SIGNIFICANT"
                }
              ].map((err, i) => (
                <motion.div
                  key={err.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="alert-panel p-6 flex flex-col h-full"
                >
                  <div className="flex items-center gap-2 mb-4 text-destructive font-mono text-xs uppercase">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{err.id} // SYSTEM_ALERT</span>
                  </div>
                  <h3 className="font-sans text-lg mb-3 text-foreground">{err.title}</h3>
                  <p className="font-mono text-sm text-destructive/80 mb-6 flex-grow">
                    {err.desc}
                  </p>
                  <div className="mt-auto pt-4 border-t border-destructive/20 font-mono text-xs text-destructive">
                    &gt; {err.metric}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contextual Image Panel */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 border border-primary/30 p-2 bg-background relative overflow-hidden"
            >
              <div className="absolute top-4 left-4 z-10 font-mono text-xs bg-background/80 px-2 py-1 border border-primary text-primary">
                FEED_ID: TELEMETRY_VISUALIZATION
              </div>
              <div className="aspect-[21/9] w-full relative">
                <img 
                  src="https://images.unsplash.com/photo-1686061593213-98dad7c599b9" 
                  alt="Complex telemetry visualization interface" 
                  className="w-full h-full object-cover mix-blend-luminosity opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SOLUTION SECTION */}
        <section id="solution" className="py-24 relative border-b border-primary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="text-2xl md:text-3xl font-sans text-foreground mb-2">CORE PROTOCOLS</h2>
              <div className="h-px w-full bg-gradient-to-r from-primary/50 to-transparent"></div>
            </div>

            <div className="space-y-24">
              {/* Screen 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="font-mono text-xs text-primary mb-2 flex items-center gap-2">
                    <span className="w-4 h-px bg-primary"></span> PROTOCOL_01
                  </div>
                  <h3 className="font-sans text-xl md:text-2xl mb-4">FLEET HEALTH OVERVIEW</h3>
                  <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">
                    Real-time structural mapping of all active nodes. Eliminates raw data dumps in favor of plain-english status indicators. Green, yellow, red heuristics based on active behavioral models, not static thresholds.
                  </p>
                  <ul className="space-y-3 font-mono text-xs text-secondary">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary"/> ORBITAL_POSITION_TRACKING</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary"/> SUBSYSTEM_ISOLATION</li>
                  </ul>
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="tech-panel p-1">
                    <div className="bg-muted p-2 flex gap-2 border-b border-primary/20">
                      <div className="w-2 h-2 rounded-full bg-destructive"></div>
                      <div className="w-2 h-2 rounded-full bg-secondary"></div>
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <div className="relative aspect-video bg-background overflow-hidden">
                       <img 
                        src="https://images.unsplash.com/photo-1612495220117-ac9a22076ee6" 
                        alt="Fleet health tracking visualization" 
                        className="w-full h-full object-cover mix-blend-screen opacity-50"
                      />
                      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Screen 2 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="tech-panel p-6 w-full overflow-hidden">
                    <div className="font-mono text-xs text-muted-foreground mb-4 flex justify-between border-b border-primary/20 pb-2">
                      <span>VAR: PROBABILITY_MATRIX</span>
                      <span>RANGE: T-24H</span>
                    </div>
                    <div className="h-[250px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={probabilityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--primary)/0.2)" vertical={false} />
                          <XAxis dataKey="hour" stroke="hsl(var(--secondary))" tick={{fontFamily: 'monospace', fontSize: 10}} />
                          <YAxis stroke="hsl(var(--secondary))" tick={{fontFamily: 'monospace', fontSize: 10}} />
                          <RechartsTooltip content={<CustomTooltip />} />
                          <Area type="monotone" dataKey="safe" name="Stability" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorSafe)" />
                          <Area type="monotone" dataKey="risk" name="Failure Risk" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorRisk)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="font-mono text-xs text-primary mb-2 flex items-center gap-2">
                    <span className="w-4 h-px bg-primary"></span> PROTOCOL_02
                  </div>
                  <h3 className="font-sans text-xl md:text-2xl mb-4">24-HOUR PREDICTION ENGINE</h3>
                  <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">
                    Probabilistic forecasting built on pattern recognition. Identifies what is mathematically likely to fail in the next 24 hours, providing probability scores based on historical failure signatures across the constellation.
                  </p>
                </div>
              </div>

              {/* Screen 3 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="font-mono text-xs text-primary mb-2 flex items-center gap-2">
                    <span className="w-4 h-px bg-primary"></span> PROTOCOL_03
                  </div>
                  <h3 className="font-sans text-xl md:text-2xl mb-4">AUTONOMOUS RESOLUTION</h3>
                  <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">
                    Translates predictive anomalies into explicit, executable commands. Instead of "Temperature High," ORION outputs: "Schedule attitude correction burn in next 6-hour window to alleviate thermal subsystem stress."
                  </p>
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="tech-panel p-6 font-mono text-sm">
                    <div className="border-b border-primary/20 pb-4 mb-4">
                      <div className="flex justify-between text-xs text-muted-foreground mb-2">
                        <span>TARGET: SAT_AQUILLA_04</span>
                        <span>CONFIDENCE: 94.2%</span>
                      </div>
                      <div className="text-destructive flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4"/>
                        ANOMALY: THERMAL STRESS BUILDING (PWR_SYS)
                      </div>
                    </div>
                    
                    <div className="bg-primary/5 p-4 border border-primary/20 mb-4">
                      <div className="text-primary mb-2">&gt; RECOMMENDED_ACTION:</div>
                      <div className="text-foreground pl-4">
                        EXECUTE ATTITUDE CORRECTION BURN [YAW: +2.4°]<br/>
                        WINDOW: T+02:00 TO T+06:00
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                      <Button variant="outline" className="border-primary/50 text-muted-foreground hover:text-foreground rounded-none h-8 text-xs">
                        IGNORE
                      </Button>
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-8 text-xs">
                        QUEUE_COMMAND
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY DIFFERENT SECTION */}
        <section id="why-different" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-sans text-foreground mb-4">PATTERN RECOGNITION VS. THRESHOLDS</h2>
              <p className="font-mono text-sm text-muted-foreground max-w-2xl mx-auto">
                FAILURE SIGNATURES EXIST IN TELEMETRY 4-8 HOURS BEFORE CATASTROPHE.
              </p>
            </div>

            <div className="tech-panel p-6 md:p-10 mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 border-r border-primary/20 pr-6 space-y-6">
                  <div>
                    <div className="font-mono text-xs text-primary mb-1">LEGACY SYSTEMS</div>
                    <div className="text-sm font-sans text-muted-foreground">Wait for line to cross red threshold. Trigger klaxon. Scramble engineers.</div>
                  </div>
                  <div>
                    <div className="font-mono text-xs text-primary mb-1">ORION LOGIC</div>
                    <div className="text-sm font-sans text-foreground">Identify micro-variance from baseline model. Predict intersection with threshold. Resolve before crossing.</div>
                  </div>
                </div>

                <div className="lg:col-span-3 h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={telemetryData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--primary)/0.2)" />
                      <XAxis dataKey="time" stroke="hsl(var(--secondary))" tick={{fontFamily: 'monospace', fontSize: 10}} />
                      <YAxis stroke="hsl(var(--secondary))" tick={{fontFamily: 'monospace', fontSize: 10}} domain={['dataMin - 10', 'dataMax + 10']} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      
                      {/* Threshold Line */}
                      <Line type="step" dataKey={() => 85} stroke="hsl(var(--destructive))" strokeWidth={1} strokeDasharray="5 5" dot={false} name="CRITICAL_THRESHOLD" />
                      
                      {/* Actual Power Draw */}
                      <Line type="monotone" dataKey="power" stroke="hsl(var(--destructive))" strokeWidth={2} dot={{ fill: 'hsl(var(--destructive))', r: 3 }} name="ACTUAL_DRAW" />
                      
                      {/* Predicted Baseline */}
                      <Line type="monotone" dataKey="predicted" stroke="hsl(var(--primary))" strokeWidth={1} dot={false} strokeDasharray="3 3" name="BASELINE_MODEL" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
               <Button 
                onClick={() => scrollToSection('hero')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-mono text-xs tracking-widest uppercase px-8 h-12"
              >
                REQUEST_EVALUATION
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
