import { Leaf, Users, Shield, Heart } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen text-[#101828] font-sans pb-16 overflow-hidden bg-[#FAF8F3]">
      
      {/* Editorial Header */}
      <section className="relative min-h-[50vh] flex items-center pt-24 pb-12 z-20 bg-[#101828]/5">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 w-full">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#0B5CCB]/10 border border-[#0B5CCB]/20 px-4 py-1.5 rounded-full">
              <Leaf className="text-[#0B5CCB]" size={14} />
              <span className="text-[#0B5CCB] font-extrabold text-xs uppercase tracking-widest leading-none font-sans">
                Our Story
              </span>
            </div>

            <h1 className="font-display font-black text-5xl md:text-6xl text-[#101828] leading-[1.1] tracking-tight">
              Crafting Hospitality of Tomorrow
            </h1>

            <p className="text-lg md:text-xl text-[#101828]/70 leading-relaxed max-w-xl font-medium">
              We started RestOS with a simple belief: technology in a restaurant should be invisible, enabling chefs and staff to focus purely on creating unforgettable culinary experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Grid of Values */}
      <section className="py-20 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-[32px] border border-[#101828]/15 luxury-shadow flex flex-col items-start gap-4 hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-[#0B5CCB]/10 flex items-center justify-center text-[#0B5CCB]">
                <Users size={22} />
              </div>
              <h3 className="font-display text-2xl font-black">Community First</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                We build tools that empower local communities, connecting diners with the best artisanal culinary creators in their neighborhood.
              </p>
            </div>
            
            {/* Value 2 */}
            <div className="bg-white p-8 rounded-[32px] border border-[#101828]/15 luxury-shadow flex flex-col items-start gap-4 hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-[#101828]">
                <Shield size={22} />
              </div>
              <h3 className="font-display text-2xl font-black">Reliable & Secure</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Your data and operations are protected by enterprise-grade security, allowing you to run your business with complete peace of mind.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-[32px] border border-[#101828]/15 luxury-shadow flex flex-col items-start gap-4 hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#FF5A5F]">
                <Heart size={22} />
              </div>
              <h3 className="font-display text-2xl font-black">Made with Love</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Every pixel, every interaction, and every feature is crafted with deep respect for the hospitality industry and its hardworking people.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
