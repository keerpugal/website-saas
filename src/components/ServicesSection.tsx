import { Landmark, Send, TabletSmartphone, Zap, ShieldCheck, Plane, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Aadhaar Banking (AePS)',
    desc: 'Empower customers to withdraw cash, check balance, and get mini statements using just their Aadhaar and fingerprint.',
    icon: Landmark,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    borderColor: 'border-blue-100'
  },
  {
    title: 'Money Transfer',
    desc: 'Instant money transfer to any bank account in India, 24x7. Fast, secure, and reliable IMPS/NEFT services.',
    icon: Send,
    color: 'text-green-600',
    bg: 'bg-green-50',
    borderColor: 'border-green-100'
  },
  {
    title: 'Micro ATM',
    desc: 'Convert any retail shop into a mini ATM. Customers can withdraw cash using their debit cards via our handheld device.',
    icon: TabletSmartphone,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    borderColor: 'border-purple-100'
  },
  {
    title: 'BBPS & Recharges',
    desc: 'Pay electricity, water, gas, and broadband bills instantly. All mobile and DTH recharges supported.',
    icon: Zap,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    borderColor: 'border-orange-100'
  },
  {
    title: 'Insurance Services',
    desc: 'Sell motor, health, and life insurance policies from top providers and earn high commissions instantly.',
    icon: ShieldCheck,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    borderColor: 'border-rose-100'
  },
  {
    title: 'Travel Bookings',
    desc: 'Book flights, trains (IRCTC), and hotels. Offer full-service travel planning to your local community.',
    icon: Plane,
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    borderColor: 'border-sky-100'
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-32">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50/50 px-4 py-2 mb-6"
          >
            <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Service Ecosystem</span>
          </motion.div>
          <h2 className="font-display text-5xl font-black text-gray-900 md:text-7xl lowercase tracking-tighter">
            Our Core <span className="gradient-text">Solutions.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-gray-500">
            A comprehensive suite of digital financial services designed to transform your business and empower your community.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden rounded-[2.5rem] border ${service.borderColor} p-10 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2`}
            >
              <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${service.bg} ${service.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                <service.icon className="h-8 w-8" />
              </div>
              
              <h3 className="mb-4 text-2xl font-black tracking-tight text-gray-900 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 font-medium leading-relaxed mb-8">
                {service.desc}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-accent transition-colors">Learn More</span>
                <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-accent group-hover:text-white transition-all">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>

              {/* Subtle background glow on hover */}
              <div className={`absolute -right-10 -bottom-10 h-40 w-40 rounded-full ${service.bg} opacity-0 transition-opacity duration-500 group-hover:opacity-50 blur-[50px]`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
