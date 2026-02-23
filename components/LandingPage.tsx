import React from 'react';
import { ArrowRight, Code, Calendar, Terminal, Activity, Globe, MessageSquare, Ticket, Shield, Zap, ChevronRight, Star, Check, Users, Lock, Moon, Cpu } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-background text-zinc-100 font-sans selection:bg-primary/30 selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
               <Code className="text-black w-5 h-5" />
            </div>
            <span className="font-semibold text-lg tracking-tight">DevSync</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="hidden md:block text-sm font-medium text-secondary hover:text-white transition-colors">Features</button>
            <button className="hidden md:block text-sm font-medium text-secondary hover:text-white transition-colors">Pricing</button>
            <button 
                onClick={onEnter}
                className="text-sm font-medium px-4 py-2 bg-white text-black rounded-lg hover:bg-zinc-200 transition-colors"
            >
                Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 border-b border-border relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-secondary mb-8 animate-fade-in">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
             v2.0 Now Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            The Operating System for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">Developer Culture.</span>
          </h1>
          
          <p className="text-xl text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
            Curated events, real-time trend analysis, and a global community of builders. 
            Powered by advanced AI to keep you on the bleeding edge.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onEnter}
              className="group px-8 py-4 bg-white text-black rounded-xl font-semibold text-lg transition-all hover:bg-zinc-200 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onEnter}
              className="px-8 py-4 bg-surface text-white border border-border rounded-xl font-semibold text-lg transition-all hover:bg-surface-highlight w-full sm:w-auto"
            >
              View Demo
            </button>
          </div>
        </div>

        {/* Abstract Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 px-6 bg-surface overflow-hidden">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-sm font-semibold text-secondary uppercase tracking-widest">Interface</h2>
                <h3 className="text-3xl font-bold text-white mt-2">Designed for focus</h3>
            </div>
            
            <div className="relative rounded-xl bg-background border border-border shadow-2xl p-2 md:p-4 rotate-x-12 perspective-1000 transform transition-transform hover:scale-[1.01] duration-500">
                {/* Browser Controls */}
                <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    <div className="ml-4 flex-1 bg-surface rounded-md h-6 w-full max-w-sm border border-border flex items-center px-3 text-xs text-secondary font-mono">devsync.app/dashboard</div>
                </div>

                {/* Mock UI */}
                <div className="flex h-[400px] md:h-[600px] rounded-lg overflow-hidden border border-border bg-background">
                    {/* Mock Sidebar */}
                    <div className="w-16 md:w-64 bg-background border-r border-border p-4 hidden md:flex flex-col gap-4">
                        <div className="h-8 w-8 bg-white rounded-lg mb-4"></div>
                        <div className="h-2 w-20 bg-surface-highlight rounded"></div>
                        <div className="space-y-2">
                            <div className="h-8 w-full bg-surface rounded border border-border"></div>
                            <div className="h-8 w-full bg-transparent rounded"></div>
                            <div className="h-8 w-full bg-transparent rounded"></div>
                        </div>
                    </div>
                    {/* Mock Content */}
                    <div className="flex-1 p-6 md:p-8 overflow-hidden">
                        <div className="flex justify-between items-center mb-8">
                            <div className="h-8 w-32 bg-surface-highlight rounded"></div>
                            <div className="flex gap-2">
                                <div className="h-8 w-20 bg-surface border border-border rounded"></div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="h-48 rounded-xl bg-surface border border-border p-4 flex flex-col justify-between">
                                    <div className="space-y-2">
                                        <div className="h-4 w-12 bg-primary/20 rounded"></div>
                                        <div className="h-6 w-3/4 bg-surface-highlight rounded"></div>
                                        <div className="h-4 w-1/2 bg-surface-highlight rounded"></div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="h-6 w-6 rounded-full bg-surface-highlight"></div>
                                        <div className="h-3 w-16 bg-surface-highlight rounded"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Glow behind */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[100px] -z-10 pointer-events-none"></div>
            </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-border bg-background">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm font-medium text-secondary mb-8">TRUSTED BY DEVELOPERS FROM</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500 text-zinc-400">
                {/* Simple Text Logos for demo purposes */}
                <span className="text-xl font-bold font-mono">VERCEL</span>
                <span className="text-xl font-bold font-mono">STRIPE</span>
                <span className="text-xl font-bold font-mono">OPENAI</span>
                <span className="text-xl font-bold font-mono">SHOPIFY</span>
                <span className="text-xl font-bold font-mono">FIGMA</span>
            </div>
         </div>
      </section>

      {/* Features Grid (Bento Style) */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
             <h2 className="text-3xl font-bold text-white mb-4">Everything you need to stay relevant.</h2>
             <p className="text-secondary max-w-2xl text-lg">Don't let the rapid pace of technology leave you behind. DevSync aggregates, filters, and delivers high-signal opportunities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Feature 1: Large - Discovery */}
            <div className="col-span-1 md:col-span-2 row-span-2 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all group overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Cpu className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">AI-Powered Discovery</h3>
                <p className="text-secondary leading-relaxed mb-6">
                    Our agents scan thousands of sources to find high-signal events tailored to your specific stack and interests. Never miss a React meetup again.
                </p>
                <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-surface-highlight text-xs text-secondary border border-border">React</span>
                    <span className="px-3 py-1 rounded-full bg-surface-highlight text-xs text-secondary border border-border">Rust</span>
                    <span className="px-3 py-1 rounded-full bg-surface-highlight text-xs text-secondary border border-border">AI Agents</span>
                </div>
              </div>
            </div>

            {/* Feature 2: Tall - Trends */}
            <div className="col-span-1 md:col-span-1 row-span-2 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all flex flex-col">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6">
                 <Activity className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Trend Velocity</h3>
              <p className="text-secondary leading-relaxed text-sm mb-6 flex-1">
                 Visualize the hype cycle. Know when to adopt and when to wait.
              </p>
              <div className="mt-auto space-y-3">
                 <div className="flex items-center justify-between text-xs">
                    <span className="text-secondary">Next.js</span>
                    <span className="text-emerald-400 font-mono">+12%</span>
                 </div>
                 <div className="h-1 w-full bg-surface-highlight rounded-full overflow-hidden">
                    <div className="h-full w-[80%] bg-emerald-500"></div>
                 </div>
                 
                 <div className="flex items-center justify-between text-xs pt-2">
                    <span className="text-secondary">Svelte</span>
                    <span className="text-emerald-400 font-mono">+8%</span>
                 </div>
                 <div className="h-1 w-full bg-surface-highlight rounded-full overflow-hidden">
                    <div className="h-full w-[60%] bg-emerald-500"></div>
                 </div>
              </div>
            </div>

            {/* Feature 3: Standard - Community */}
            <div className="col-span-1 md:col-span-1 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all">
               <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                 <Users className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Team Sync</h3>
              <p className="text-secondary text-sm">Coordinate with your squad on which events to attend.</p>
            </div>

            {/* Feature 4: Standard - Security */}
            <div className="col-span-1 md:col-span-1 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all">
               <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                 <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Enterprise Ready</h3>
              <p className="text-secondary text-sm">SSO, Audit Logs, and SOC2 compliance available.</p>
            </div>

            {/* Feature 5: Wide - API */}
            <div className="col-span-1 md:col-span-2 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all flex flex-col md:flex-row items-center gap-8">
               <div className="flex-1">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6">
                        <Terminal className="w-6 h-6 text-amber-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">API First Design</h3>
                    <p className="text-secondary leading-relaxed text-sm">
                        Build on top of DevSync. Automate event registration, fetch trend data, and integrate with your internal tools via our REST and GraphQL APIs.
                    </p>
               </div>
               <div className="flex-1 w-full bg-black rounded-lg border border-zinc-800 p-4 font-mono text-xs text-secondary shadow-inner">
                   <div className="flex gap-1.5 mb-3 border-b border-zinc-800 pb-2">
                       <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                       <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                   </div>
                   <p><span className="text-purple-400">curl</span> https://api.devsync.app/v1/events \</p>
                   <p className="pl-4">-H <span className="text-green-400">"Authorization: Bearer key"</span></p>
                   <p className="text-zinc-500 mt-2">// Returns JSON array of events...</p>
               </div>
            </div>

            {/* Feature 6: Standard - Dark Mode */}
             <div className="col-span-1 md:col-span-1 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all">
               <div className="w-10 h-10 bg-zinc-100/10 rounded-lg flex items-center justify-center mb-4">
                 <Moon className="w-5 h-5 text-zinc-200" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Dark Mode Native</h3>
              <p className="text-secondary text-sm">Designed for late night coding sessions. Easy on the eyes.</p>
            </div>

            {/* Feature 7: Standard - Global */}
             <div className="col-span-1 md:col-span-1 bg-surface border border-border rounded-3xl p-8 hover:border-zinc-600 transition-all">
               <div className="w-10 h-10 bg-pink-500/10 rounded-lg flex items-center justify-center mb-4">
                 <Globe className="w-5 h-5 text-pink-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">50+ Global Hubs</h3>
              <p className="text-secondary text-sm">From SF to Berlin to Tokyo. We are where you are.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Deep Dive 1: AI Chat */}
      <section className="py-24 px-6 border-t border-border bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 order-2 md:order-1">
                 {/* Mock Chat Interface */}
                 <div className="bg-background border border-border rounded-xl p-6 shadow-2xl max-w-md mx-auto transform -rotate-2">
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-surface-highlight flex-shrink-0"></div>
                            <div className="bg-surface-highlight rounded-2xl rounded-tl-sm p-3 text-sm text-zinc-300">
                                How do I optimize React Server Components for heavy data fetching?
                            </div>
                        </div>
                        <div className="flex gap-3 flex-row-reverse">
                             <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                                <Code className="w-4 h-4 text-white" />
                             </div>
                            <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-tr-sm p-3 text-sm text-white">
                                You should implement streaming with Suspense boundaries. Here is a pattern to follow...
                            </div>
                        </div>
                        <div className="h-2 w-12 bg-surface-highlight rounded-full animate-pulse ml-11"></div>
                    </div>
                 </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary mb-6">
                    <MessageSquare className="w-3 h-3" />
                    <span>Gemini 3.0 Integration</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Your Always-On Pair Programmer.</h2>
                <p className="text-secondary text-lg mb-8 leading-relaxed">
                    Stuck on a bug? Need a quick architectural review? Our embedded AI assistant understands your context and provides code-level solutions instantly. It's like having a Staff Engineer in your pocket.
                </p>
                <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-zinc-300">
                        <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Zap className="w-3 h-3 text-green-500" />
                        </div>
                        Instant context-aware answers
                    </li>
                    <li className="flex items-center gap-3 text-zinc-300">
                        <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Code className="w-3 h-3 text-green-500" />
                        </div>
                        Generates production-ready code snippets
                    </li>
                </ul>
            </div>
        </div>
      </section>

      {/* Feature Deep Dive 2: Wallet */}
      <section className="py-24 px-6 border-t border-border bg-background">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 mb-6">
                    <Ticket className="w-3 h-3" />
                    <span>Seamless Registration</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">One Identity. Every Event.</h2>
                <p className="text-secondary text-lg mb-8 leading-relaxed">
                    Forget filling out 20 different registration forms. With DevSync Passport, you can one-click register for thousands of partner events. All your tickets, QR codes, and schedules live in one secure wallet.
                </p>
                <button onClick={onEnter} className="flex items-center gap-2 text-white font-medium hover:gap-3 transition-all">
                    Explore the Wallet <ChevronRight className="w-4 h-4" />
                </button>
            </div>
             <div className="flex-1 relative">
                 {/* Mock Wallet Card */}
                 <div className="bg-gradient-to-br from-surface-highlight to-black border border-zinc-700 rounded-2xl p-6 shadow-2xl relative z-10 w-full max-w-sm mx-auto">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <span className="text-xs text-zinc-500 uppercase tracking-wider">Event</span>
                            <h3 className="text-xl font-bold text-white">Next.js Conf 2025</h3>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                            <Activity className="w-4 h-4 text-black" />
                        </div>
                    </div>
                    <div className="flex gap-4 mb-8">
                         <div className="flex-1">
                            <span className="text-xs text-zinc-500">Date</span>
                            <p className="text-sm text-white">Oct 24</p>
                         </div>
                         <div className="flex-1">
                            <span className="text-xs text-zinc-500">Time</span>
                            <p className="text-sm text-white">10:00 AM</p>
                         </div>
                         <div className="flex-1">
                            <span className="text-xs text-zinc-500">Seat</span>
                            <p className="text-sm text-white">A-42</p>
                         </div>
                    </div>
                    <div className="border-t border-dashed border-zinc-700 pt-6 flex justify-center">
                        <div className="h-16 w-48 bg-white p-1">
                             <div className="h-full w-full bg-[url('https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=DevSync')] bg-cover opacity-80"></div>
                        </div>
                    </div>
                 </div>
                 {/* Card Stack Effect */}
                 <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[90%] h-full bg-surface-highlight/50 rounded-2xl -z-10 border border-border/50"></div>
                 <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[80%] h-full bg-surface-highlight/30 rounded-2xl -z-20 border border-border/30"></div>
            </div>
        </div>
      </section>

      {/* Code Snippet / Technical */}
      <section className="py-24 px-6 border-t border-border bg-surface">
         <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Built for the modern stack.</h2>
                <p className="text-secondary text-lg mb-8">
                    DevSync integrates seamlessly with your existing workflow. Sync your GitHub stars, follow trending repositories, and push events directly to your calendar.
                </p>
                <div className="flex items-center gap-4 text-sm text-zinc-500 font-mono">
                    <span className="flex items-center gap-2"><Terminal className="w-4 h-4" /> TypeScript</span>
                    <span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
                    <span>React 19</span>
                    <span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
                    <span>Gemini 3.0</span>
                </div>
            </div>
            <div className="flex-1 w-full">
                <div className="bg-[#0D0D0D] border border-zinc-800 rounded-xl p-6 shadow-2xl font-mono text-sm overflow-hidden">
                    <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-zinc-500">// Initialize DevSync Client</div>
                        <div className="text-purple-400">const<span className="text-white"> client</span> <span className="text-zinc-400">=</span> <span className="text-yellow-300">new</span> <span className="text-blue-400">DevSync</span>({'{'}</div>
                        <div className="pl-4 text-white">apiKey: <span className="text-green-400">process.env.API_KEY</span>,</div>
                        <div className="pl-4 text-white">mode: <span className="text-orange-300">'discovery'</span></div>
                        <div className="text-white">{'}'});</div>
                        <br/>
                        <div className="text-zinc-500">// Fetch upcoming high-signal events</div>
                        <div className="text-purple-400">await<span className="text-white"> client.events.</span><span className="text-blue-300">stream</span>({'{'}</div>
                        <div className="pl-4 text-white">tags: [<span className="text-orange-300">'AI'</span>, <span className="text-orange-300">'Systems'</span>]</div>
                        <div className="text-white">{'}'});</div>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, transparent pricing.</h2>
            <p className="text-secondary text-lg">No hidden fees. Cancel anytime.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Plan 1: Hobby */}
            <div className="p-8 rounded-2xl bg-surface border border-border flex flex-col">
                <div className="mb-4">
                    <h3 className="text-lg font-medium text-zinc-300">Hobby</h3>
                    <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-4xl font-bold text-white">$0</span>
                        <span className="text-zinc-500">/month</span>
                    </div>
                    <p className="text-sm text-secondary mt-2">Perfect for side projects and learning.</p>
                </div>
                <div className="flex-1">
                    <ul className="space-y-4 mb-8">
                        {['Unlimited Event Discovery', 'Basic Ticket Wallet', 'Community Access', 'Daily News Feed'].map(feature => (
                            <li key={feature} className="flex items-center gap-3 text-sm text-zinc-300">
                                <Check className="w-4 h-4 text-zinc-500" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
                <button onClick={onEnter} className="w-full py-3 rounded-xl border border-border text-white hover:bg-surface-highlight transition-colors font-medium text-sm">
                    Get Started
                </button>
            </div>

            {/* Plan 2: Pro */}
            <div className="p-8 rounded-2xl bg-zinc-900 border border-primary/50 relative flex flex-col shadow-2xl">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full">
                    Most Popular
                </div>
                <div className="mb-4">
                    <h3 className="text-lg font-medium text-primary">Pro Developer</h3>
                    <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-4xl font-bold text-white">$19</span>
                        <span className="text-zinc-500">/month</span>
                    </div>
                    <p className="text-sm text-zinc-400 mt-2">For serious builders and fast shippers.</p>
                </div>
                <div className="flex-1">
                    <ul className="space-y-4 mb-8">
                        {['Everything in Hobby', 'Gemini 3.0 AI Assistant', 'Advanced Trend Analytics', 'Priority Event Registration', 'Verified Profile Badge'].map(feature => (
                            <li key={feature} className="flex items-center gap-3 text-sm text-white">
                                <Check className="w-4 h-4 text-primary" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
                <button onClick={onEnter} className="w-full py-3 rounded-xl bg-white text-black hover:bg-zinc-200 transition-colors font-bold text-sm">
                    Upgrade to Pro
                </button>
            </div>

            {/* Plan 3: Team */}
            <div className="p-8 rounded-2xl bg-surface border border-border flex flex-col">
                <div className="mb-4">
                    <h3 className="text-lg font-medium text-zinc-300">Team</h3>
                    <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-4xl font-bold text-white">$49</span>
                        <span className="text-zinc-500">/user</span>
                    </div>
                    <p className="text-sm text-secondary mt-2">Scale your engineering culture.</p>
                </div>
                <div className="flex-1">
                    <ul className="space-y-4 mb-8">
                        {['Everything in Pro', 'Team Dashboard', 'API Access', 'SSO & Audit Logs', 'Dedicated Support'].map(feature => (
                            <li key={feature} className="flex items-center gap-3 text-sm text-zinc-300">
                                <Check className="w-4 h-4 text-zinc-500" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
                <button onClick={onEnter} className="w-full py-3 rounded-xl border border-border text-white hover:bg-surface-highlight transition-colors font-medium text-sm">
                    Contact Sales
                </button>
            </div>
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-border bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to upgrade your career?</h2>
            <p className="text-secondary text-lg mb-10 max-w-2xl mx-auto">
                Join 10,000+ developers using DevSync to find their next opportunity, learn new skills, and connect with the community.
            </p>
            <button 
              onClick={onEnter}
              className="px-8 py-4 bg-white text-black hover:bg-zinc-200 rounded-xl font-bold text-lg shadow-xl shadow-white/10 transition-all transform hover:scale-105"
            >
              Get Started for Free
            </button>
            <p className="mt-6 text-sm text-zinc-500">No credit card required • Open Source for individuals</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
                <h4 className="text-white font-bold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-secondary">
                    <li className="hover:text-white cursor-pointer">Features</li>
                    <li className="hover:text-white cursor-pointer">Integrations</li>
                    <li className="hover:text-white cursor-pointer">Pricing</li>
                    <li className="hover:text-white cursor-pointer">Changelog</li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm text-secondary">
                    <li className="hover:text-white cursor-pointer">Documentation</li>
                    <li className="hover:text-white cursor-pointer">API Reference</li>
                    <li className="hover:text-white cursor-pointer">Community</li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-secondary">
                    <li className="hover:text-white cursor-pointer">About</li>
                    <li className="hover:text-white cursor-pointer">Blog</li>
                    <li className="hover:text-white cursor-pointer">Careers</li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-secondary">
                    <li className="hover:text-white cursor-pointer">Privacy</li>
                    <li className="hover:text-white cursor-pointer">Terms</li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-border text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-sm">© 2024 DevSync Inc. Crafted with precision.</p>
            <div className="flex gap-4">
                 <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-zinc-500 hover:text-white hover:bg-surface-highlight transition-colors cursor-pointer">
                    <Globe className="w-4 h-4" />
                 </div>
                 <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-zinc-500 hover:text-white hover:bg-surface-highlight transition-colors cursor-pointer">
                    <Code className="w-4 h-4" />
                 </div>
            </div>
        </div>
      </footer>
    </div>
  );
};