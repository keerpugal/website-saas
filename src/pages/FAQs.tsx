import { motion } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import Logo from '../components/Logo';

const faqs = [
  {
    q: "What services does Oasys Pay offer to retailers?",
    a: "Oasys Pay provides a comprehensive suite of digital financial services including Aadhaar Enabled Payment System (AePS), Domestic Money Transfer (DMT), Micro ATM, Bharat Bill Payment System (BBPS), Pan Card services, Insurance (POSP), and Travel bookings."
  },
  {
    q: "What is AePS and how does it benefit my customers?",
    a: "AePS (Aadhaar Enabled Payment System) allows your customers to perform basic banking transactions like cash withdrawal, balance inquiry, and mini-statements using only their Aadhaar number and biometric authentication. It brings banking to their doorstep."
  },
  {
    q: "How can I start an Insurance business with Oasys Pay?",
    a: "You can become a POSP (Point of Sales Person) through Oasys Pay. We provide the necessary training and certification required by IRDAI, enabling you to sell Life, Health, and Motor insurance from multiple top providers."
  },
  {
    q: "What are the requirements for becoming an Oasys Pay Retailer?",
    a: "To register as a retailer, you need a valid Aadhaar Card, PAN Card, a bank account, and a retail shop/space. The onboarding process is completely digital and can be completed through our app or web portal."
  },
  {
    q: "How secure is the Oasys Pay platform?",
    a: "Our platform is built with bank-grade security protocols, including end-to-end encryption and multi-factor authentication. As an RBI-regulated entity, we adhere strictly to all national financial safety guidelines."
  },
  {
    q: "How do I get my commissions for the services provided?",
    a: "Commissions are credited in real-time to your Oasys Pay wallet for most services. You can track your earnings through detailed reports in your agent dashboard and settle your wallet balance to your bank account anytime."
  },
  {
    q: "What should I do if a transaction fails?",
    a: "In case of a failed transaction where the amount is debited, the system usually initiates an auto-refund within 24-48 hours. You can also raise a ticket through our 'Grievance' section with the transaction ID for rapid resolution."
  },
  {
    q: "Are there any monthly maintenance charges for the agent portal?",
    a: "Oasys Pay follows a transparent pricing model. We do not have hidden monthly maintenance fees; agents typically pay a one-time onboarding fee and earn on a per-transaction basis."
  }
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-white pt-32 min-h-screen">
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
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D946EF]">Oasys Pay Knowledge Base</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl">
            Support & <span className="gradient-text">Assistance.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Find answers to common technical queries, operational guidelines, and service details for Oasys Pay Global Infrastructure.
          </p>
        </motion.div>

        {/* Search Bar - Visual only for now */}
        <div className="mx-auto max-w-2xl mb-16 px-4">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for answers..."
              className="w-full rounded-2xl border border-gray-100 bg-gray-50 py-5 pl-14 pr-6 text-gray-900 focus:border-[#852B88] focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-bold text-gray-900 tracking-tight">{faq.q}</span>
                {openIndex === i ? (
                  <ChevronUp className="h-5 w-5 text-[#852B88]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </button>
              
              <motion.div
                initial={false}
                animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-24 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 text-center relative overflow-hidden">
          <div className="absolute right-0 bottom-0 h-64 w-64 bg-[#852B88]/5 blur-[100px] pointer-events-none" />
          <h2 className="text-3xl font-black text-gray-900">Still Have Questions?</h2>
          <p className="mt-4 text-gray-600">Our support team is available 24/7 to assist you with any technical or business queries.</p>
          
          <div className="mt-10 flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-[#852B88]">
                <Phone className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Call Us</div>
                <div className="font-bold text-gray-900">1800 572 2770</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-[#852B88]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Us</div>
                <div className="font-bold text-gray-900">customercare@oasyspay.in</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
