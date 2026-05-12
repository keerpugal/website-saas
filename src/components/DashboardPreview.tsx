import { motion, useScroll, useTransform } from 'motion/react';
import { LayoutDashboard, ArrowRightLeft, FileText, Settings, Zap, Smartphone, Shield } from 'lucide-react';
import { useRef } from 'react';
import GlassCard from './GlassCard';
import Logo from './Logo';

export default function DashboardPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <section ref={containerRef} className="bg-white py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="space-y-12">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5"
              >
                <LayoutDashboard className="h-4 w-4 text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Command Center</span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-black tracking-tight text-gray-900 md:text-6xl"
              >
                Join Hands <br />
                <span className="gradient-text text-glow">With OasysPay.</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg font-medium text-gray-600 leading-relaxed"
              >
                Becoming an OSS Powered agent and offering digital financial services from your outlet is one of the best business opportunities available today.
              </motion.p>
            </div>
            
            <div className="grid gap-8">
              {[
                { icon: Shield, title: 'Bank-Grade Security', desc: 'Protected by AES-256 encryption and biometric authentication via UIDAI.' },
                { icon: Zap, title: 'Instant Commission', desc: 'Credited to your wallet the moment each transaction completes. No waiting.' },
              ].map((item, i) => (
                <motion.div 
                   key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="group flex gap-6"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 text-accent transition-all duration-300 group-hover:bg-accent/10 group-hover:scale-110">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-accent transition-colors">{item.title}</h3>
                    <p className="text-[15px] font-medium text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            style={{ y, rotateX }}
            className="relative perspective-1000"
          >
            <GlassCard className="h-[500px] w-full overflow-hidden border-gray-100 bg-white p-0 shadow-2xl">
              <div className="flex h-full">
                {/* Sidebar */}
                <div className="hidden w-64 border-r border-gray-100 p-6 md:block">
                  <div className="mb-8 flex items-center gap-2">
                    <Logo className="h-10" />
                  </div>
                  <nav className="space-y-2">
                    {[
                      { icon: LayoutDashboard, label: 'Dashboard', active: true },
                      { icon: ArrowRightLeft, label: 'Transactions' },
                      { icon: FileText, label: 'Invoices' },
                      { icon: Settings, label: 'Settings' }
                    ].map((item, i) => (
                      <div 
                        key={i}
                        className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                          item.active ? 'bg-accent/10 text-accent' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </div>
                    ))}
                  </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-8 bg-gray-50/30">
                  <div className="mb-8 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Overview</h3>
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent to-indigo-500 shadow-lg" />
                  </div>

                  <div className="grid gap-6">
                    <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
                      <p className="text-xs font-medium text-gray-500">Wallet Balance</p>
                      <p className="text-3xl font-bold text-gray-900">₹12,450.00</p>
                      <div className="mt-4 flex items-end gap-2 h-20">
                        {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                          <div 
                            key={i} 
                            className="flex-1 rounded-t-md bg-accent/20 transition-all hover:bg-accent/40"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="text-sm font-bold text-gray-900">Recent Activity</h4>
                        <span className="text-xs text-accent cursor-pointer hover:underline">View All</span>
                      </div>
                      <div className="space-y-4">
                        {[
                          { icon: Zap, title: 'Electric Bill', date: 'Today, 10:45 AM', amount: '-₹1,200.00' },
                          { icon: Smartphone, title: 'Mobile Recharge', date: 'Yesterday', amount: '-₹450.00' }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50">
                                <item.icon className="h-5 w-5 text-accent" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                                <p className="text-xs text-gray-500">{item.date}</p>
                              </div>
                            </div>
                            <p className="text-sm font-bold text-gray-900">{item.amount}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
