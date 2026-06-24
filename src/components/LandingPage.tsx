import { useState } from 'react';
import { 
  Coffee, 
  Utensils, 
  Sparkles, 
  QrCode, 
  TrendingUp, 
  Smartphone, 
  ChevronRight, 
  Check, 
  Play, 
  Layers,
  Activity,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface LandingPageProps {
  onNavigateToDemo: (subView?: 'menu' | 'kitchen' | 'owner') => void;
}

export default function LandingPage({ onNavigateToDemo }: LandingPageProps) {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  // Flowchart steps
  const flowSteps = [
    {
      id: 1,
      title: "1. Guest Orders",
      desc: "Scans QR, modifies details, submits cart tableside.",
      color: "border-[#0B5CCB] text-[#0B5CCB] bg-[#0B5CCB]/5"
    },
    {
      id: 2,
      title: "2. KDS Receives",
      desc: "Instantly pops on the kitchen display monitor with prep timers.",
      color: "border-[#FFC857] text-[#FFC857] bg-[#FFC857]/5"
    },
    {
      id: 3,
      title: "3. Waiter Serves",
      desc: "Advanced ready banner alerts host. Food delivered hot.",
      color: "border-[#34C759] text-[#34C759] bg-[#34C759]/5"
    },
    {
      id: 4,
      title: "4. Settle POS",
      desc: "Automatic invoice calculates GST & split UPI payments.",
      color: "border-[#FF5A5F] text-[#FF5A5F] bg-[#FF5A5F]/5"
    }
  ];

  return (
    <div className="relative min-h-screen text-[#101828] bg-[#FAF8F3] font-sans pb-16 overflow-hidden paper-grain">
      
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-12 z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 w-full">
          <div className="max-w-3xl space-y-6">
            
            {/* Kyto badge banner */}
            <div className="inline-flex items-center gap-2 bg-[#0B5CCB]/10 border border-[#0B5CCB]/25 px-4 py-1.5 rounded-full animate-float">
              <Sparkles className="text-[#0B5CCB]" size={14} />
              <span className="text-[#0B5CCB] font-extrabold text-xs uppercase tracking-widest leading-none">
                Kyoto Atrium Release
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display font-black text-5xl md:text-7xl text-[#101828] leading-[1.05] tracking-tight">
              Restaurant Operations. <span className="text-[#0B5CCB]">Simplified.</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl font-medium">
              A unified operating ecosystem for forward-thinking eateries. Guest QR ordering, industrial-grade Kitchen displays, and Owner analytics working together in real time.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center pt-3">
              <button 
                onClick={() => onNavigateToDemo('menu')}
                className="bg-[#0B5CCB] hover:opacity-95 text-white font-extrabold tracking-wide px-8 py-4 rounded-3xl shadow-lg bounce-effect cursor-pointer text-sm"
              >
                Launch Live Simulator Hub
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById('flowchart-section');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border border-[#101828] hover:bg-neutral-100 font-bold px-8 py-4 rounded-3xl transition-colors duration-200 cursor-pointer flex items-center gap-2 text-sm text-[#101828]"
              >
                <Play size={14} />
                <span>See System Flow</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* REAL-TIME SYSTEM FLOWCHART SECTION */}
      <section id="flowchart-section" className="py-20 bg-[#101828] text-white border-y border-white/5 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#0B5CCB]">Sync Lifecycle</span>
            <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight">The 4-Step Connected Cycle</h2>
            <p className="text-gray-400 text-sm md:text-base font-medium">
              Every tableside interaction propagates across our Guest Ordering app, Kitchen screen, and POS cashier console instantly.
            </p>
          </div>

          {/* Interactive Flow Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
            {flowSteps.map((step) => (
              <div
                key={step.id}
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`p-6 rounded-[28px] border-2 transition-all-custom duration-300 relative cursor-default ${
                  hoveredStep === step.id 
                    ? step.color + " translate-y-[-4px]" 
                    : "border-white/10 bg-white/5 text-white"
                }`}
              >
                <h4 className="font-display font-black text-lg mb-2">{step.title}</h4>
                <p className="text-gray-400 text-xs font-medium leading-relaxed">{step.desc}</p>
                {step.id < 4 && (
                  <div className="absolute right-[-15px] top-1/2 transform -translate-y-1/2 hidden lg:block text-white/20 z-10">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => onNavigateToDemo('menu')}
              className="bg-[#0B5CCB] hover:opacity-95 text-white font-extrabold text-xs py-3 px-8 rounded-2xl transition shadow-lg inline-flex items-center gap-2"
            >
              Test Real-time Sync <Activity size={14} className="animate-pulse" />
            </button>
          </div>

        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 relative z-20 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#0B5CCB]">Connected Terminals</span>
            <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight">Harmony in Every Module</h2>
            <p className="text-gray-500 font-sans md:text-base font-medium">
              We design premium tools that elevate your craft without getting in your way.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bento Card 1: Guest Ordering */}
            <div className="bg-white p-8 rounded-[32px] border border-[#101828]/15 luxury-shadow flex flex-col justify-between group hover:border-[#0B5CCB]/30 transition duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#0B5CCB]/10 flex items-center justify-center text-[#0B5CCB] mb-2">
                  <QrCode size={18} />
                </div>
                <h3 className="font-display text-xl font-black">Guest QR Menu</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-medium">
                  Modifiable item detail sheets (variants, spice levels, extras), live tracking timeline, and waiter paging.
                </p>
                <div className="space-y-1 text-[11px] text-gray-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Check size={11} className="text-[#34C759]" />
                    <span>Multi-round ordering</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={11} className="text-[#34C759]" />
                    <span>Clean Swiggy-style cart</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onNavigateToDemo('menu')}
                className="w-full text-center bg-gray-150 hover:bg-gray-200 text-[#101828] font-bold text-xs py-2.5 rounded-2xl transition mt-6 cursor-pointer"
              >
                Inspect Guest Menu →
              </button>
            </div>

            {/* Bento Card 2: Kitchen Display */}
            <div className="bg-white p-8 rounded-[32px] border border-[#101828]/15 luxury-shadow flex flex-col justify-between group hover:border-[#0B5CCB]/30 transition duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#FF5A5F] mb-2">
                  <Utensils size={18} />
                </div>
                <h3 className="font-display text-xl font-black">Kitchen Display KDS</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-medium">
                  Industrial dark monitor dashboard. Prioritized cooking streams, ready pickup boards, and manager cancellation PIN protection.
                </p>
                <div className="space-y-1 text-[11px] text-gray-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Check size={11} className="text-[#FF5A5F]" />
                    <span>Live cook timers</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={11} className="text-[#FF5A5F]" />
                    <span>Cancellation PIN validation</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onNavigateToDemo('kitchen')}
                className="w-full text-center bg-gray-150 hover:bg-gray-200 text-[#101828] font-bold text-xs py-2.5 rounded-2xl transition mt-6 cursor-pointer"
              >
                Inspect KDS Flow →
              </button>
            </div>

            {/* Bento Card 3: Zen Command / Owner Dashboard */}
            <div className="bg-white p-8 rounded-[32px] border border-[#101828]/15 luxury-shadow flex flex-col justify-between group hover:border-[#0B5CCB]/30 transition duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-[#FFC857] mb-2">
                  <TrendingUp size={18} />
                </div>
                <h3 className="font-display text-xl font-black">Owner Command & POS</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-medium">
                  Live occupancy table grid mapping, invoicing terminal (GST calculation, HSN code, split UPI payments) and sales charts.
                </p>
                <div className="space-y-1 text-[11px] text-gray-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Check size={11} className="text-[#FFC857]" />
                    <span>24 Tables status control</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={11} className="text-[#FFC857]" />
                    <span>UPI/Cash split billing POS</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onNavigateToDemo('owner')}
                className="w-full text-center bg-gray-150 hover:bg-gray-200 text-[#101828] font-bold text-xs py-2.5 rounded-2xl transition mt-6 cursor-pointer"
              >
                Open Analytics Console →
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Product Highlight / Screenshots Mockup */}
      <section className="py-24 bg-[#101828] text-white z-20 relative">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Left side detail */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest font-extrabold text-[#0B5CCB]">Premium Craft</span>
                <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight">Tranquil Operations. High Yield.</h2>
                <p className="text-base text-gray-400 leading-relaxed font-medium">
                  We believe that restaurant software should be as hospitable as the staff that uses it. RestOS brings a profound sense of clarity to the rush of peak hours.
                </p>
              </div>

              <div className="space-y-6">
                
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                    <Smartphone className="text-[#0B5CCB]" size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-lg">Customer QR View</h4>
                    <p className="text-gray-400 text-sm font-medium">
                      A beautifully spaced, image-rich menu browser that acts as an extension of your restaurant's atmosphere.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                    <Layers className="text-[#0B5CCB]" size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-lg">Owner Desk & POS</h4>
                    <p className="text-gray-400 text-sm font-medium">
                      Interactive layout controls to track client flow, look at seating capacities, and watch live sales updates.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right side layered image mockups */}
            <div className="w-full lg:w-1/2 relative flex justify-center py-6">
              <div className="relative w-full max-w-[460px] aspect-square">
                
                {/* Main Screen (Behind) */}
                <div className="absolute inset-0 bg-[#FAF8F3] rounded-[36px] luxury-shadow border border-white/5 overflow-hidden z-20 transform -rotate-3 hover:translate-x-[-10px] hover:rotate-[-1deg] transition-all duration-500">
                  <img 
                    className="w-full h-full object-cover opacity-95" 
                    alt="A clean software dashboard interface"
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Secondary Phone Mockup (Front) */}
                <div className="absolute bottom-[-24px] right-[-16px] w-[210px] aspect-[9/19] bg-[#FAF8F3] rounded-[32px] luxury-shadow border-[6px] border-[#101828] overflow-hidden z-30 transform rotate-6 hover:-translate-y-2 hover:rotate-3 transition-all duration-500">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Boutique restaurant menu interface"
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"
                    referrerPolicy="no-referrer"
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final Call To Action */}
      <section className="py-24 relative overflow-hidden bg-[#FAF8F3] border-t border-[#101828]/10 z-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight">Ready to Elevate Your Hospitality?</h2>
          <p className="text-gray-500 font-sans text-base max-w-xl mx-auto font-medium">
            Join the world's most beautiful cafés, artisanal bakeries and premium eateries. Start your live RestOS simulation setup today.
          </p>
          <div>
            <button 
              onClick={() => onNavigateToDemo('menu')}
              className="bg-[#0B5CCB] hover:opacity-95 text-white font-extrabold text-base py-4.5 px-10 rounded-3xl tracking-wide shadow-md bounce-effect cursor-pointer"
            >
              Start Connected Simulation
            </button>
          </div>
          <p className="text-xs text-gray-400 italic font-semibold">No credit card required. High-fidelity playground active.</p>
        </div>
      </section>

    </div>
  );
}
