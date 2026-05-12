import { motion } from 'motion/react';
import { UserPlus, Fingerprint, Coins, Rocket } from 'lucide-react';

const steps = [
  { 
    number: '01', 
    title: 'Create your account', 
    desc: 'Sign up in under 3 minutes using just your email and ID. No credit check required.',
    icon: UserPlus,
    color: 'from-blue-500/20 to-blue-500/0'
  },
  { 
    number: '02', 
    title: 'Verify your identity', 
    desc: 'Take a quick selfie and snap your ID. Our AI verifies you instantly, 24/7.',
    icon: Fingerprint,
    color: 'from-green-500/20 to-green-500/0'
  },
  { 
    number: '03', 
    title: 'Add funds', 
    desc: 'Deposit via bank transfer, debit card, or cash at 50,000+ partner locations worldwide.',
    icon: Coins,
    color: 'from-yellow-500/20 to-yellow-500/0'
  },
  { 
    number: '04', 
    title: 'Start spending', 
    desc: 'Your Oasys card is ready instantly. Shop online, send money, and travel with no fees.',
    icon: Rocket,
    color: 'from-accent/20 to-accent/0'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-[#F8F9FF] py-32 overflow-hidden text-gray-900">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: `linear-gradient(to right, #888 1px, transparent 1px), linear-gradient(to bottom, #888 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} 
      />

      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-24">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-6 flex items-center gap-3"
            >
              <div className="h-[2px] w-12 bg-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">How it works</span>
            </motion.div>
            <h2 className="font-display text-5xl sm:text-7xl font-black leading-none tracking-tighter text-gray-900 md:text-[80px] lowercase">
              Up and running in <span className="gradient-text text-glow">minutes</span>
            </h2>
            <p className="mt-8 text-xl font-medium text-gray-500">
              No paperwork. No branch visits. Just four simple steps.
            </p>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative rounded-[2.5rem] border border-gray-100 bg-white p-8 shadow-sm transition-all duration-700 hover:shadow-xl hover:-translate-y-2">
                <div className={`absolute inset-0 rounded-[2.5rem] bg-gradient-to-br transition-opacity duration-700 opacity-0 group-hover:opacity-100 ${step.color}`} />
                
                <div className="relative z-10">
                  <div className="mb-12 flex items-center justify-between">
                    <div className="font-display text-7xl font-black italic tracking-tighter text-gray-100 transition-colors duration-700 group-hover:text-accent/5">
                      {step.number}
                    </div>
                    <div className="h-16 w-16 rounded-2xl bg-[#F2F4FF] border border-accent/5 flex items-center justify-center group-hover:border-accent/30 transition-colors">
                      <step.icon className="h-8 w-8 text-accent" />
                    </div>
                  </div>

                  <h3 className="mb-4 text-2xl font-black tracking-tight text-gray-900 group-hover:text-accent transition-colors duration-500">
                    {step.title}
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-gray-500 group-hover:text-gray-600 transition-colors duration-500">
                    {step.desc}
                  </p>
                </div>
              </div>

              {index < 3 && (
                <div className="absolute top-1/2 -right-6 z-0 hidden w-12 border-t border-dashed border-gray-200 md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

