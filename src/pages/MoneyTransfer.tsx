import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { Send, Landmark, Zap, ShieldCheck, Clock, ArrowRight } from 'lucide-react';

const transferSteps = [
  {
    number: '01',
    title: 'Verify Customer',
    desc: 'Customer provides their mobile and beneficiary bank details. OTP-based authentication ensures a secure session.',
  },
  {
    number: '02',
    title: 'Enter Details',
    desc: 'Enter beneficiary bank account number + IFSC (or mobile + MMID) and the amount to be transferred.',
  },
  {
    number: '03',
    title: 'Confirm & Submit',
    desc: 'Review transaction details and charges. Submit via OasysPay secure gateway for instant processing.',
  },
  {
    number: '04',
    title: 'Instant Credit',
    desc: 'Beneficiary receives funds instantly. Your commission is credited to your OasysPay wallet immediately.',
  }
];

export default function MoneyTransfer() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="Money Transfer for Everyone" 
        subtitle="OasysPay Money Transfer allows hassle free sending of money to 400+ banks across India through its wide agent network. IMPS and NEFT available 24×7×365."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">
        <div className="mb-24 grid gap-12 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-16"
          >
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Zap className="h-8 w-8" />
            </div>
            <h2 className="mb-6 text-4xl font-black text-gray-900 uppercase">IMPS Transfer</h2>
            <p className="text-lg leading-relaxed text-gray-600 italic">
              Immediate Payment Service — real-time, 24×7 interbank transfer. Funds are credited to the beneficiary account within seconds of initiation.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-16"
          >
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D946EF]/10 text-[#D946EF]">
              <Clock className="h-8 w-8" />
            </div>
            <h2 className="mb-6 text-4xl font-black text-gray-900 uppercase">NEFT Transfer</h2>
            <p className="text-lg leading-relaxed text-gray-600 italic">
              National Electronic Funds Transfer — processed in 30-minute batch cycles, available 24×7. Ideal for larger transfers with lower transaction charges.
            </p>
          </motion.div>
        </div>

        <div className="mb-16">
          <h2 className="text-center font-display text-4xl font-black text-gray-900 md:text-5xl uppercase mb-12">How it Works</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {transferSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
              >
                <span className="absolute -top-4 -left-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white font-black text-xs">
                  {step.number}
                </span>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <section className="mt-32 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20 text-center">
            <h2 className="text-4xl font-black text-gray-900 md:text-5xl uppercase mb-8">Ready to start sending?</h2>
            <p className="mx-auto max-w-2xl text-lg font-medium text-gray-600 mb-12">
              Join India's most reliable domestic money transfer network. Offer instant remittances to your customers and grow your business today.
            </p>
            <button className="signup-button group scale-125 mx-auto">
              Become an Agent
              <div className="button__icon-wrapper">
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
        </section>
      </div>
    </div>
  );
}
