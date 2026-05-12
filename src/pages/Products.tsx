import { motion } from 'motion/react';
import { Package, Smartphone, CreditCard, RefreshCcw, Landmark, Globe, ShieldCheck, Users, ArrowRight } from 'lucide-react';

const products = [
  {
    title: 'Banking Services',
    desc: 'Empower your retail point with Aadhaar-led banking services. Cash withdrawals, mini-statements, and balance enquiries using just a fingerprint.',
    icon: Landmark,
    color: '#D946EF'
  },
  {
    title: 'Money Transfer',
    desc: 'Reliable and instant interbank fund transfers to 400+ banks across India. Safe, secure, and available 24x7 with real-time settlement.',
    icon: RefreshCcw,
    color: '#7000FF'
  },
  {
    title: 'MicroATM',
    desc: 'Compact handheld devices that accept all debit cards and provide cash withdrawal services even in the remotest locations.',
    icon: CreditCard,
    color: '#E89D2B'
  },
  {
    title: 'Recharge & Bill Payment',
    desc: 'Offer prepaid mobile recharges, DTH top-ups, and utility bill payments for 20,000+ billers via Bharat Bill Payment System (BBPS).',
    icon: Smartphone,
    color: '#D946EF'
  },
  {
    title: 'Travel & Insurance',
    desc: 'Book flights, trains, and hotels, and sell comprehensive life, health, and motor insurance plans with instant digital certificates.',
    icon: Globe,
    color: '#7000FF'
  },
  {
    title: 'POS / QR Payment',
    desc: 'Accept all card and UPI payments at your outlet with zero friction, instant settlement, and consolidated transaction reports.',
    icon: Package,
    color: '#E89D2B'
  }
];

export default function Products() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#7000FF]">Our Offerings</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            Everything Under <span className="gradient-text">One Roof.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            OasysPay is India's most advanced B2B fintech platform—putting the power of a bank in any store. We offer a comprehensive suite of financial services to empower retailers and agents.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-6 lg:grid-cols-12">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden rounded-[2rem] border border-gray-100 bg-gray-50 p-8 transition-all hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 ${
                i === 0 ? 'md:col-span-3 lg:col-span-6' : 
                i === 1 ? 'md:col-span-3 lg:col-span-6' : 
                'md:col-span-2 lg:col-span-4'
              }`}
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full blur-[60px] opacity-10 transition-all group-hover:opacity-20" style={{ backgroundColor: p.color }} />
              
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-900 group-hover:bg-accent group-hover:text-white transition-colors shadow-sm">
                <p.icon className="h-7 w-7" />
              </div>
              
              <h3 className="mb-3 text-2xl font-bold text-gray-900">{p.title}</h3>
              <p className="text-gray-600 leading-relaxed">{p.desc}</p>
              
              <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7000FF] opacity-0 transition-all group-hover:opacity-100">
                Explore Logic <Package className="h-3 w-3" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Service Delivery Ecosystem Section */}
        <section className="mt-40 relative">
          <div className="mb-24 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-4 py-1"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E89D2B]">Service Delivery</span>
            </motion.div>
            <h2 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl">
              Unified <span className="gradient-text text-glow">Hub.</span>
            </h2>
          </div>

          <div className="relative mx-auto mt-20 max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
              <div className="relative flex justify-center order-2 lg:order-1">
                {/* Central Hub Graphic */}
                <div className="relative h-80 w-80 md:h-[450px] md:w-[450px]">
                  <div className="absolute inset-0 rounded-full border border-gray-100 bg-[radial-gradient(circle,rgba(232,157,43,0.05)_0%,transparent_70%)] animate-pulse" />
                  <div className="absolute inset-10 rounded-full border border-gray-100" />
                  
                  {/* Central Node */}
                  <div className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-gradient-to-br from-[#7000FF] to-[#D946EF] shadow-2xl">
                    <svg viewBox="0 0 100 100" className="h-12 w-12 fill-white">
                      <path d="M 50 10 L 90 30 L 90 70 L 50 90 L 10 70 L 10 30 Z" />
                    </svg>
                  </div>

                  {/* Orbiting Services - Explicit Coordinate Positioning */}
                  {[
                    { title: 'G2C Service', color: '#D946EF', angle: -60, icon: Globe },
                    { title: 'Banking', color: '#E89D2B', angle: 0, icon: Landmark },
                    { title: 'Insurance', color: '#7000FF', angle: 60, icon: ShieldCheck },
                    { title: 'Digital & Cashless', color: '#FF2D78', angle: 120, icon: CreditCard },
                    { title: 'B2C Service', color: '#4ade80', angle: -120, icon: Users },
                    { title: 'Credit Services', color: '#fb923c', angle: 180, icon: RefreshCcw },
                  ].map((service, i) => {
                    // Calculate positioning outside of the transform string for better stability
                    const radius = 180; // Base radius (slightly smaller for desktop layout alignment)
                    const radian = (service.angle * Math.PI) / 180;
                    const x = Math.cos(radian) * radius;
                    const y = Math.sin(radian) * radius;

                    return (
                      <div
                        key={i}
                        className="absolute left-1/2 top-1/2 z-10"
                        style={{
                          left: `calc(50% + ${x}px)`,
                          top: `calc(50% + ${y}px)`,
                        }}
                      >
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          transition={{ 
                            type: 'spring',
                            stiffness: 120,
                            damping: 14,
                            delay: i * 0.08
                          }}
                          viewport={{ once: true }}
                          className="group flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                        >
                          <div 
                            className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-xl transition-all duration-500 group-hover:scale-125 md:h-16 md:w-16"
                            style={{ backgroundColor: service.color }}
                          >
                            <service.icon className="h-6 w-6 md:h-8 md:w-8" />
                          </div>
                          <div className="mt-4 text-center">
                            <span className="block whitespace-nowrap text-[11px] font-black uppercase tracking-widest text-gray-500 transition-colors group-hover:text-gray-900">
                              {service.title}
                            </span>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}

                  {/* Connecting Lines (Decorative) */}
                  <div className="absolute inset-0 rounded-full border-[0.5px] border-gray-100 rotate-[15deg]" />
                  <div className="absolute inset-0 rounded-full border-[0.5px] border-gray-100 rotate-[-15deg]" />
                </div>
              </div>

              <div className="space-y-12 order-1 lg:order-2">
                <div className="border-l-4 border-accent pl-8">
                  <h3 className="text-4xl font-black uppercase tracking-tighter text-gray-900 md:text-5xl">Hyper-Connected <br /> Infrastructure</h3>
                  <p className="mt-8 text-xl leading-relaxed text-gray-600">
                    Oasys Pay acts as the central liquidity engine, bridging the gap between varied financial sectors and everyday citizens. Our hub architecture ensures that whether it's a government service or a retail transaction, capital flow is instantaneous.
                  </p>
                </div>
                
                <div className="grid gap-6">
                  {[
                    { text: 'Government to Citizen (G2C) Integration', icon: Globe },
                    { text: 'Direct Banking API Handshakes', icon: Landmark },
                    { text: 'Real-time Insurance Claims Processing', icon: ShieldCheck },
                    { text: 'Cashless Micro-transaction Rail', icon: CreditCard }
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group flex items-center gap-6 rounded-2xl border border-gray-100 bg-gray-50 p-5 pr-8 transition-all hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#E89D2B] transition-colors group-hover:bg-[#E89D2B]/10 shadow-sm">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <span className="text-base font-bold text-gray-900 transition-colors group-hover:text-accent">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-32 rounded-[2rem] border border-gray-100 bg-[radial-gradient(ellipse_at_top_right,rgba(217,70,239,0.05),transparent_70%)] p-8 md:p-16">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900">Developer First <br />API Infrastructure</h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                Connect your business to the global financial grid with just a few lines of code. Our documentation is as clean as our ledger.
              </p>
              <ul className="mt-8 space-y-4">
                {['RESTful Architecture', 'Multiple Language SDKs', 'Sandbox Environment', 'Instant Webhooks'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-gray-900">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-inner overflow-hidden">
              <pre className="font-mono text-sm text-gray-600">
                <code>{`// Initialize Oasys Flow
const oasys = new OasysPay('pk_test_...');

const charge = await oasys.charges.create({
  amount: 4999,
  currency: 'usd',
  source: 'tok_visa',
  description: 'Pro Subscription'
});`}</code>
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
