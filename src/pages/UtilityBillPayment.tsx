import { motion } from 'motion/react';
import { Lightbulb, Droplets, Flame, Globe, Smartphone, Tv, Car, GraduationCap, Coins, ShieldCheck, CreditCard, Receipt, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';

const billServices = [
  {
    title: 'Electricity',
    desc: 'Pay electricity bills for all major state and private electricity boards across India instantly.',
    icon: Lightbulb,
    color: '#D946EF'
  },
  {
    title: 'Water Bill',
    desc: 'Avoid late fees by paying your water bills online through our secure BBPS integrated platform.',
    icon: Droplets,
    color: '#7000FF'
  },
  {
    title: 'Piped Gas',
    desc: 'Hassle-free payment of piped gas bills for providers like IGL, MGL, and many others.',
    icon: Flame,
    color: '#E89D2B'
  },
  {
    title: 'Broadband',
    desc: 'Keep your internet running with quick payments for broadband and fiber providers.',
    icon: Globe,
    color: '#D946EF'
  },
  {
    title: 'Mobile Postpaid',
    desc: 'Pay postpaid mobile bills for all major telecom operators like Airtel, Jio, and Vi.',
    icon: Smartphone,
    color: '#7000FF'
  },
  {
    title: 'DTH Recharge',
    desc: 'Instant recharge for DTH services like Tata Play, Dish TV, and Airtel Digital TV.',
    icon: Tv,
    color: '#D946EF'
  },
  {
    title: 'FASTag',
    desc: 'Recharge your FASTag account to ensure smooth travel across national highways.',
    icon: Car,
    color: '#E89D2B'
  },
  {
    title: 'Education Fees',
    desc: 'Securely pay school and college fees for affiliated institutions via BBPS.',
    icon: GraduationCap,
    color: '#D946EF'
  },
  {
    title: 'Loan Repayments',
    desc: 'Timely repayment of EMIs and loans for banks and NBFCs across the country.',
    icon: Coins,
    color: '#4ade80'
  },
  {
    title: 'Insurance Premium',
    desc: 'Pay life and general insurance premiums for all major insurance providers.',
    icon: ShieldCheck,
    color: '#7000FF'
  },
  {
    title: 'Credit Card Bill',
    desc: 'Clear your credit card dues instantly with our unified payment interface.',
    icon: CreditCard,
    color: '#fb923c'
  },
  {
    title: 'Municipal Taxes',
    desc: 'Pay property and municipal taxes for various civic bodies through a single window.',
    icon: Receipt,
    color: '#D946EF'
  }
];

export default function UtilityBillPayment() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <div className="mb-6 flex justify-center">
            <Logo className="h-20" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E89D2B]">BBPS · 500+ Billers</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            Recharge & <span className="gradient-text">Bill Payment.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-[#8E9299]">
            Oasys has created a strong business source for agents, allowing them to become a one-stop-solution for all of the customer's recharge and bill payment needs.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {billServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.7,
                delay: i * 0.05,
                ease: [0.23, 1, 0.32, 1]
              }}
              whileHover={{ y: -5 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer overflow-hidden rounded-[2rem] border border-white/10 bg-white p-8 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] hover:bg-white"
            >
              <div 
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full blur-[40px] opacity-0 transition-opacity duration-500 group-hover:opacity-20" 
                style={{ backgroundColor: service.color }} 
              />
              
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-black/5"
                style={{ color: service.color }}
              >
                <service.icon className="h-7 w-7" />
              </motion.div>
              
              <h3 className="mb-3 text-xl font-black text-gray-900 tracking-tight uppercase group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">
                {service.desc}
              </p>
              
              <div className="mt-8 flex items-center gap-2 opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                <span className="text-[10px] font-black uppercase tracking-widest text-accent">Pay Now</span>
                <ArrowRight className="h-3 w-3 text-accent" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bharat BillPay Branding Section */}
        <section className="mt-32 rounded-[3rem] border border-white/5 bg-[#0D0D0D] p-12 lg:p-20 relative overflow-hidden text-center shadow-lg shadow-black/5">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.2] to-transparent" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="mb-8 flex justify-center">
              <div className="rounded-full bg-[#E89D2B]/10 px-6 py-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#E89D2B]">Bharat BillPay Integrated</span>
              </div>
            </div>
            <h2 className="text-4xl font-black text-white md:text-5xl">Seamless Payments, <br />Every Single Time.</h2>
            <p className="mt-8 text-lg leading-relaxed text-[#8E9299]">
              Our platform is directly integrated with the Bharat Bill Payment System (BBPS), an NPCI initiative. This ensures that every payment you make is safe, tracked with a unique transaction ID, and processed with real-time confirmation from the billers.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16">
              {[
                { label: 'Billers Supported', val: '20,000+' },
                { label: 'Uptime', val: '99.9%' },
                { label: 'Security', val: 'Bank Grade' }
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-3xl font-black text-white">{stat.val}</span>
                  <span className="mt-1 text-[10px] font-black uppercase tracking-widest text-[#8E9299]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
