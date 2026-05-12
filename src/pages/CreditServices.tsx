import { motion } from 'motion/react';
import { CreditCard, Wallet, Banknote, LineChart, ShieldCheck, Zap, ArrowRight, CheckCircle2, Coins, Landmark, UserCheck, Smartphone } from 'lucide-react';
import Logo from '../components/Logo';

const creditServices = [
  {
    title: 'Personal Loans',
    desc: 'Instant personal loans with minimal documentation and competitive interest rates for all your financial needs.',
    icon: UserCheck,
    color: '#67A1D2'
  },
  {
    title: 'Business Loans',
    desc: 'Empower your business with flexible working capital loans designed to help you scale and grow.',
    icon: Landmark,
    color: '#852B88'
  },
  {
    title: 'Mudra Loans',
    desc: 'Financial support for small business units under the Pradhan Mantri MUDRA Yojana scheme.',
    icon: Coins,
    color: '#E89D2B'
  },
  {
    title: 'Consumer Durable Loans',
    desc: 'Easy EMI options for purchasing electronics, home appliances, and other lifestyle products.',
    icon: Smartphone,
    color: '#4ade80'
  },
  {
    title: 'Credit Score Analysis',
    desc: 'Monitor your credit health with detailed score reports and personalized improvement tips.',
    icon: LineChart,
    color: '#fb923c'
  },
  {
    title: 'Gold Loans',
    desc: 'Quick liquidity against your gold ornaments with maximum LTV and secure storage.',
    icon: ShieldCheck,
    color: '#67A1D2'
  }
];

export default function CreditServices() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <div className="mb-6 flex justify-center">
            <Logo className="h-20" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E89D2B]">Financial Growth</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            Instant Credit & <span className="gradient-text">Loans.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            OasysPay provides easy access to business loans and working capital for its retailers and agents. Grow your shop and expand your business with our tailored credit solutions.
          </p>
        </motion.div>

        {/* Credit Options Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {creditServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] border border-gray-100 bg-gray-50 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-gray-200/50"
            >
              <div 
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-[50px] opacity-10 transition-all group-hover:opacity-25" 
                style={{ backgroundColor: service.color }} 
              />
              
              <div 
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-900 transition-transform group-hover:scale-110 shadow-sm"
                style={{ color: service.color }}
              >
                <service.icon className="h-7 w-7" />
              </div>
              
              <h3 className="mb-3 text-xl font-bold text-gray-900 tracking-tight">{service.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Strategic Partnerships Section */}
        <section className="mt-40 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute left-0 top-0 h-[500px] w-[500px] bg-[#E89D2B]/5 blur-[120px] pointer-events-none" />
          <div className="relative z-10 grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 inline-flex rounded-full bg-[#E89D2B]/10 px-4 py-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#E89D2B]">Seamless Lending</span>
              </div>
              <h2 className="text-4xl font-black text-gray-900 md:text-5xl">Your Partner in Financial Success.</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                Oasys Pay bridges the gap between major NBFCs and you. Our automated credit engine processes your data ethically and securely to ensure you get the best possible loan offers with the lowest market rates.
              </p>
              
              <div className="mt-10 space-y-4">
                {[
                  '100% Digital Journey',
                  'Instant Eligibility Check',
                  'Flexible Repayment Tenure',
                  'Paperless Processing'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#E89D2B]" />
                    <span className="text-gray-900 font-bold">{item}</span>
                  </div>
                ))}
              </div>

              <button className="mt-12 flex items-center gap-2 rounded-full border border-[#E89D2B] bg-transparent px-8 py-4 text-sm font-black uppercase tracking-widest text-[#E89D2B] transition-all hover:bg-[#E89D2B] hover:text-white">
                Check Eligibility
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm text-center">
                  <span className="text-3xl font-black text-gray-900">48h</span>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Max Disbursement</p>
                </div>
                <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm text-center">
                  <span className="text-3xl font-black text-gray-900">12%</span>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Starting APR</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm text-center">
                  <span className="text-3xl font-black text-gray-900">10L+</span>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Max Loan Amount</p>
                </div>
                <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm text-center">
                  <span className="text-3xl font-black text-gray-900">5k+</span>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Active Borrowers</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
