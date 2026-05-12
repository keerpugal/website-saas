import { GlowCard } from "@/src/components/ui/spotlight-card";
import { motion } from "motion/react";
import { Shield, Zap, CreditCard, ArrowRight } from "lucide-react";

export default function GlowDemo() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Component Showcase</span>
          <h1 className="mt-4 text-5xl font-black text-white md:text-7xl">
            Interactive <span className="gradient-text">Spotlight.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-400">
            Hover over the cards to experience the dynamic glow effect powered by mouse position tracking.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-10">
          <GlowCard glowColor="blue" className="flex flex-col justify-between">
            <div className="relative z-10">
              <div className="mb-6 h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <Shield className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Secure Link</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Experience bank-grade security with real-time threat monitoring and encryption.
              </p>
            </div>
            <div className="relative z-10 mt-auto">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 hover:text-white transition-colors">
                Learn More <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </GlowCard>

          <GlowCard glowColor="purple" className="flex flex-col justify-between">
            <div className="relative z-10">
              <div className="mb-6 h-12 w-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                <Zap className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Flash Pay</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Instant settlements across our high-speed global financial network.
              </p>
            </div>
            <div className="relative z-10 mt-auto">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-400 hover:text-white transition-colors">
                View Network <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </GlowCard>

          <GlowCard glowColor="orange" className="flex flex-col justify-between">
            <div className="relative z-10">
              <div className="mb-6 h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                <CreditCard className="h-6 w-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Smart Credit</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Adaptive lending solutions tailored to your unique financial profile.
              </p>
            </div>
            <div className="relative z-10 mt-auto">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-400 hover:text-white transition-colors">
                Apply Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </GlowCard>
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-3xl font-bold text-white mb-10">Image Background Support</h2>
          <div className="flex flex-wrap justify-center gap-10">
            <GlowCard glowColor="green" className="overflow-hidden p-0 bg-transparent border-0">
               <div className="absolute inset-0 z-0">
                 <img 
                  src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop" 
                  alt="Abstract background"
                  className="h-full w-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                 />
               </div>
               <div className="relative z-10 h-full p-6 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-xl font-bold text-white">Dynamic Visuals</h4>
                  <p className="text-xs text-gray-300 mt-2">Cards can contain any media content while maintaining the spotlight effect.</p>
               </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </div>
  );
}
