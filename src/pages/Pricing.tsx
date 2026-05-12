import { motion } from 'motion/react';
import { Check, Zap, Building2, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '2%',
    desc: 'Standard pricing for small and medium businesses to accept all major domestic cards.',
    features: ['Credit/Debit Cards', 'Net Banking Support', 'UPI & Wallets', 'Standard Settlements'],
    icon: Zap,
    accent: '#67A1D2'
  },
  {
    name: 'Growth',
    price: 'Fixed',
    period: ' Rate',
    desc: 'Predictable rates for scaling businesses with higher volume and specific payout needs.',
    features: ['Priority Settlements', 'API Access', 'Dedicated Account Manager', 'Custom Payouts'],
    icon: Building2,
    accent: '#852B88',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Tailored solutions for large organizations with massive transaction volumes.',
    features: ['Tailored Pricing', 'Volume Discounts', 'White-label Gateway', '24x7 Dedicated Support'],
    icon: Crown,
    accent: '#E89D2B'
  }
];

export default function Pricing() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E89D2B]">Transparent Value</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl">
            Choose Your <span className="gradient-text">Velocity</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            No hidden fees. No complicated tiers. Just pure infrastructure designed to scale as you grow.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col rounded-[2.5rem] border p-8 md:p-10 ${
                p.popular ? 'border-[#852B88] bg-[#852B88]/5' : 'border-gray-100 bg-gray-50'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#852B88] px-6 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                  Most Preferred
                </div>
              )}

              <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-900">
                <p.icon className="h-8 w-8" style={{ color: p.accent }} />
              </div>

              <h3 className="mb-2 text-2xl font-bold text-gray-900">{p.name}</h3>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-gray-900">{p.price}</span>
                {p.period && <span className="text-lg font-medium text-gray-600">{p.period}</span>}
              </div>
              <p className="mb-10 text-gray-600 leading-relaxed">{p.desc}</p>

              <div className="mt-auto space-y-4">
                {p.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#852B88]">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{feature}</span>
                  </div>
                ))}
                <button className={`mt-10 w-full rounded-2xl py-4 text-xs font-black uppercase tracking-widest transition-all ${
                  p.popular ? 'bg-[#852B88] text-white hover:bg-[#852B88]/80' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}>
                  Select {p.name} Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 rounded-3xl border border-gray-100 bg-gray-50 p-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Custom Requirements?</h2>
              <p className="mt-2 text-gray-600">Talk to our solutions team for tiered volume discounts.</p>
            </div>
            <button className="rounded-full border border-gray-300 px-8 py-4 text-xs font-black uppercase tracking-widest text-gray-900 transition-all hover:bg-gray-100">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
