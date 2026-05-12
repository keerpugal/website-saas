import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { Smartphone, CreditCard, RefreshCcw, Landmark, ShieldCheck, Wallet } from 'lucide-react';

const bankingFeatures = [
  {
    title: 'Aadhaar Enabled Payment System (AePS)',
    desc: 'Access Aadhaar-linked bank accounts for basic banking transactions like cash withdrawal and fund transfers using only an Aadhaar number and biometric fingerprint. No card or PIN required.',
    icon: ShieldCheck,
    color: '#D946EF'
  },
  {
    title: 'IMPS / NEFT Money Transfer',
    desc: 'Instant 24x7 interbank money transfers to any bank account across India. Reliable, secure, and processing thousands of transactions daily with real-time settlement.',
    icon: RefreshCcw,
    color: '#7000FF'
  },
  {
    title: 'MicroATM Services',
    desc: 'Transform any retail point into a bank branch. Our compact MicroATM devices allow customers to withdraw cash and check balance using their Debit Cards (RuPay/Visa/MasterCard).',
    icon: CreditCard,
    color: '#E89D2B'
  },
  {
    title: 'Aadhaar eKYC',
    desc: 'Instant, paperless customer verification using OTP or biometric authentication. Onboard new customers digitally in less than 2 minutes — fully UIDAI compliant.',
    icon: Smartphone,
    color: '#D946EF'
  },
  {
    title: 'Balance Enquiry',
    desc: 'Allow your customers to check their bank account balance instantly via Aadhaar biometric authentication at your outlet. Works for all Aadhaar-linked bank accounts.',
    icon: Landmark,
    color: '#7000FF'
  },
  {
    title: 'Mini Statement',
    desc: 'Retrive and print the last 5 transactions of your customers from their Aadhaar-linked bank accounts instantly. Build trust and provide better service on the spot.',
    icon: Wallet,
    color: '#E89D2B'
  }
];

export default function BankingServices() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="Banking Services for Every Indian" 
        subtitle="OasysPay brings the full power of formal banking directly to retailers, agents, and citizens across every pin code in India. No branch. No card. Just your fingerprint."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bankingFeatures.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] border border-gray-100 bg-gray-50 p-10 transition-all hover:bg-white hover:shadow-xl hover:shadow-gray-200/50"
            >
              <div 
                className="absolute -right-12 -top-12 h-32 w-32 rounded-full blur-[60px] opacity-10 transition-all group-hover:opacity-30" 
                style={{ backgroundColor: f.color }} 
              />
              
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm text-gray-900 transition-transform group-hover:scale-110">
                <f.icon className="h-8 w-8" style={{ color: f.color }} />
              </div>
              
              <h3 className="mb-4 text-2xl font-bold text-gray-900 tracking-tight">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed italic">
                {f.desc}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#D946EF] opacity-0 transition-all group-hover:opacity-100">
                Learn More <div className="h-1 w-8 bg-[#D946EF]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Informational Section */}
        <section className="mt-32 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 md:text-5xl">Financial Inclusion <br />by Design.</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                Our banking services are architected to reach the furthest corners of the country. By leveraging Aadhaar and biometric technology, we eliminate the barriers of traditional documentation, bringing bank-grade financial access to every retail point in our network.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-xs font-bold text-gray-900 uppercase tracking-tighter shadow-sm">100% Secure</div>
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-xs font-bold text-gray-900 uppercase tracking-tighter shadow-sm">Real-time Settlement</div>
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-xs font-bold text-gray-900 uppercase tracking-tighter shadow-sm">Paperless KYC</div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#D946EF]/10 to-transparent blur-3xl opacity-50" />
              <img 
                src="https://picsum.photos/seed/banking-tech/800/600" 
                alt="Banking Technology Infrastructure" 
                className="relative rounded-2xl border border-gray-200 shadow-2xl transition-all"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
