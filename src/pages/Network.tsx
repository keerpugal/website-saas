import { motion } from 'motion/react';
import { MapPin, Server, Activity, Users, Zap, ShieldCheck } from 'lucide-react';

const stats = [
  { label: 'Uptime', value: '99.9%', icon: Activity },
  { label: 'Integrations', value: '100+', icon: Server },
  { label: 'Settlement', value: 'T+2', icon: MapPin },
  { label: 'Merchants', value: '5K+', icon: Users },
];

export default function Network() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D946EF]">Our Infrastructure</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl">
            Seamless <span className="gradient-text">Network</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Direct bank integrations and high-speed settlement systems for the modern business.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group rounded-3xl border border-white/5 bg-[#0D0D0D] p-8 text-center transition-all hover:bg-[#1A1A1A] hover:shadow-2xl hover:shadow-purple-500/10 shadow-lg shadow-black/5"
            >
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.05] text-[#D946EF]">
                <s.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl font-black text-white">{s.value}</div>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#8E9299]">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 grid gap-16 lg:grid-cols-2 items-center">
          <div className="relative aspect-square">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(103,161,210,0.05),transparent_70%)] animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Abstract Network Graph */}
              <div className="relative h-64 w-64 md:h-96 md:w-96">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      delay: i * 0.5 
                    }}
                    className="absolute inset-0 border border-[#D946EF]/20 rounded-full"
                    style={{ 
                      transform: `scale(${0.2 + i * 0.1})`,
                      borderWidth: '1px'
                    }}
                  />
                ))}
                <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D946EF] shadow-[0_0_20px_rgba(217,70,239,0.5)]" />
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gray-50 border border-gray-100 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-900 shadow-sm">
                <Zap className="h-3 w-3 text-[#E89D2B]" /> Edge Processing
              </div>
              <h2 className="text-4xl font-black text-gray-900">Low-Latency Settlements</h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                By utilizing edge nodes distributed across major financial hubs, we reduce transaction latency by up to 40% compared to legacy systems.
              </p>
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gray-50 border border-gray-100 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-900 shadow-sm">
                <ShieldCheck className="h-3 w-3 text-[#852B88]" /> Disaster Recovery
              </div>
              <h2 className="text-4xl font-black text-gray-900">High-Availability Architecture</h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Every transaction is replicated across three availability zones in real-time, ensuring zero data loss and maximum resiliency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
