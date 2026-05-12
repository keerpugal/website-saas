import { Landmark, ShieldCheck, Zap, CreditCard, BarChart3, Users2, Globe2 } from 'lucide-react';
import { motion } from 'motion/react';

const featureCards = [
  {
    title: 'Instant Transfers',
    desc: 'Send money anywhere in seconds. Domestic or international, your funds arrive instantly — not in 3–5 business days.',
    icon: Zap,
    theme: 'white',
    iconColor: '#E89D2B'
  },
  {
    title: 'Bank-grade Security',
    desc: '256-bit encryption, biometric login, and real-time fraud detection keep your money protected around the clock.',
    icon: ShieldCheck,
    theme: 'dark',
    iconColor: '#E89D2B'
  },
  {
    title: 'Virtual & Physical Cards',
    desc: 'Get a free physical Oasys card or create unlimited virtual cards for safer online shopping.',
    icon: CreditCard,
    theme: 'white',
    iconColor: '#E89D2B'
  },
  {
    title: 'Multi-currency Wallets',
    desc: 'Hold, convert, and spend in 40+ currencies at the real exchange rate. No markups. No surprises.',
    icon: Globe2,
    theme: 'purple',
    iconColor: '#4ade80'
  },
  {
    title: 'Smart Budgeting',
    desc: 'Automatic expense categorization and visual spending insights help you understand where your money goes each month.',
    icon: BarChart3,
    theme: 'white',
    iconColor: '#7000FF'
  },
  {
    title: 'Group Payments',
    desc: 'Split bills, collect money from friends, or manage shared expenses — all without awkward reminders.',
    icon: Users2,
    theme: 'white',
    iconColor: '#E89D2B'
  }
];

export default function Features() {
  return (
    <section id="features" className="bg-[#F8F9FF] py-32">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <div className="flex items-center gap-3">
             <div className="h-[2px] w-8 bg-accent" />
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Why OasysPay</span>
          </div>
          <h2 className="mt-6 font-display text-5xl font-black text-gray-900 md:text-7xl lowercase tracking-tighter">
            Banking, finally on your terms
          </h2>
          <p className="mt-6 max-w-xl text-lg font-medium text-gray-500 leading-relaxed">
            Everything you need to manage money with confidence — built for real people, not corporations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`
                group relative flex flex-col justify-between rounded-[2.5rem] p-10 transition-all duration-500 hover:-translate-y-2
                ${card.theme === 'dark' ? 'bg-[#120D26] text-white shadow-2xl' : ''}
                ${card.theme === 'purple' ? 'bg-[#7000FF] text-white shadow-2xl' : ''}
                ${card.theme === 'white' ? 'bg-white text-gray-900 shadow-sm hover:shadow-xl' : ''}
              `}
            >
              <div>
                <div className={`
                  mb-8 flex h-12 w-12 items-center justify-center rounded-xl shadow-sm
                  ${card.theme === 'white' ? 'bg-[#F2F4FF] text-accent' : 'bg-white/10 text-white'}
                `}>
                  <card.icon className="h-6 w-6" style={{ color: card.theme === 'white' ? card.iconColor : 'inherit' }} />
                </div>
                <h3 className="mb-4 text-2xl font-black tracking-tight">{card.title}</h3>
                <p className={`
                  text-base leading-relaxed
                  ${card.theme === 'white' ? 'text-gray-500' : 'text-white/70'}
                `}>
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


