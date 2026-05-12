import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { ShieldCheck, Heart, Car, Umbrella, LifeBuoy, Zap, Clock, Headphones, CheckCircle2, ArrowRight } from 'lucide-react';

const insuranceServices = [
  {
    title: 'Life Insurance',
    desc: 'Secure your family\'s future with affordable term life plans. Simple enrollment process via OTP-based Aadhaar eKYC with no physical paperwork required.',
    icon: LifeBuoy,
    color: '#7000FF'
  },
  {
    title: 'Health Insurance',
    desc: 'Individual and family health insurance plans from IRDAI-registered insurers. Get access to cashless hospitalization and extensive medical coverage.',
    icon: Heart,
    color: '#D946EF'
  },
  {
    title: '2-Wheeler Insurance',
    desc: 'Instant motor insurance for motorcycles and scooters. Protect your vehicle against theft, accidents, and third-party liabilities in under 2 minutes.',
    icon: Car,
    color: '#E89D2B'
  },
  {
    title: '4-Wheeler Insurance',
    desc: 'Comprehensive and third-party motor insurance for cars. Competitive premiums from leading insurers with instant policy document delivery via SMS.',
    icon: Umbrella,
    color: '#4ade80'
  },
  {
    title: 'Become a POSP',
    desc: 'Join the OasysPay network as a certified Point of Sales Person (POSP) and earn high commissions by selling insurance policies from your retail outlet.',
    icon: Zap,
    color: '#D946EF'
  }
];

export default function Insurance() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="Total Protection & Insurance" 
        subtitle="Life, health, and vehicle insurance at your fingertips. Compare and choose from India's top insurance providers with instant policy issuance and zero paperwork."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {insuranceServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] border border-white/10 bg-white p-10 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(112,0,255,0.12)]"
            >
              <div 
                className="absolute -right-6 -top-6 h-32 w-32 rounded-full blur-[50px] opacity-0 transition-opacity duration-700 group-hover:opacity-20" 
                style={{ backgroundColor: service.color }} 
              />
              
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 3 }}
                className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 transition-all duration-500 group-hover:shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)]"
                style={{ color: service.color }}
              >
                <service.icon className="h-8 w-8" />
              </motion.div>
              
              <h3 className="mb-4 text-2xl font-black text-gray-900 tracking-tight uppercase group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-[15px] text-gray-500 leading-relaxed font-medium">
                {service.desc}
              </p>

              <div className="mt-12 flex items-center justify-between border-t border-gray-50 pt-8 transition-opacity duration-300">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/40 group-hover:text-accent transition-colors">Instant Quote</span>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/5 text-accent"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <section className="mt-40">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E89D2B]">The Oasys Advantage</span>
              <h2 className="mt-4 text-4xl font-black text-gray-900 md:text-5xl">Seamless Digital <br />Insurance Experience</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                We partner with 40+ leading insurance companies to bring you a wide array of choices. Our digital-first approach ensures that you get your policy issued in minutes with zero paperwork.
              </p>
              
              <div className="mt-10 space-y-4">
                {[
                  'Instant Policy Issuance',
                  'Compare 40+ Insurers',
                  'Hassle-free Claims Assistance',
                  'Dedicated Support Team'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-gray-900 font-bold">{item}</span>
                  </div>
                ))}
              </div>

              <button className="mt-12 flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:brightness-110 shadow-lg shadow-accent/20">
                Become a POSP
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D946EF]/10 to-transparent blur-[120px]" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                    <Clock className="mb-4 h-10 w-10 text-[#D946EF]" />
                    <h4 className="text-lg font-bold text-gray-900">Fast Setup</h4>
                    <p className="mt-2 text-xs text-gray-500">Get covered in under 5 minutes.</p>
                  </div>
                  <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                    <Headphones className="mb-4 h-10 w-10 text-[#E89D2B]" />
                    <h4 className="text-lg font-bold text-gray-900">24/7 Support</h4>
                    <p className="mt-2 text-xs text-gray-500">Always here for your claims.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                    <ShieldCheck className="mb-4 h-10 w-10 text-[#22c55e]" />
                    <h4 className="text-lg font-bold text-gray-900">IRDAI Certified</h4>
                    <p className="mt-2 text-xs text-gray-500">Trust and transparency guaranteed.</p>
                  </div>
                  <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                    <Zap className="mb-4 h-10 w-10 text-accent" />
                    <h4 className="text-lg font-bold text-gray-900">Best Premiums</h4>
                    <p className="mt-2 text-xs text-gray-500">Economical plans for everyone.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
