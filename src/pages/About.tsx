import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { Target, Eye, Shield, Users, Award, TrendingUp } from 'lucide-react';

const values = [
  {
    title: 'Inclusion First',
    desc: 'We design for the person who has never had a bank account, not the person who already has five. Every feature is tested for accessibility, vernacular support, and offline resilience.',
    icon: Users,
    color: '#E89D2B'
  },
  {
    title: 'Uncompromising Security',
    desc: 'We operate with bank-grade encryption, biometric authentication via UIDAI, and real-time fraud monitoring on every single transaction.',
    icon: Shield,
    color: '#67A1D2'
  },
  {
    title: 'Speed & Reliability',
    desc: 'Our infrastructure is engineered for 99.9% uptime, sub-second transaction latency, and instant settlement — even under peak load.',
    icon: TrendingUp,
    color: '#852B88'
  },
  {
    title: 'Retailer Empowerment',
    desc: 'Our partners are co-creators of value. Every service on our platform generates real earnings for the retailer who delivers it.',
    icon: Award,
    color: '#E89D2B'
  }
];

export default function About() {
  return (
    <div className="bg-white">
        <ParallaxHeader 
          title="Empowering Every Indian with Digital Finance" 
          subtitle="OasysPay is a next-generation B2B fintech platform built to bridge the gap between traditional banking and the 500 million unserved Indians."
          logo={false}
        />

      <div className="container mx-auto px-6 pb-24">
        {/* Mission & Vision */}
        <div className="mb-32 grid gap-12 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-16"
          >
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E89D2B]/10 text-[#E89D2B]">
              <Target className="h-8 w-8" />
            </div>
            <h2 className="mb-6 text-4xl font-black text-gray-900">Our Mission</h2>
            <p className="text-lg leading-relaxed text-gray-600">
              To build India's most trusted and inclusive digital payment platform — one that empowers every retailer, agent, and citizen to participate fully in the formal financial economy.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-16"
          >
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#852B88]/10 text-[#852B88]">
              <Eye className="h-8 w-8" />
            </div>
            <h2 className="mb-6 text-4xl font-black text-gray-900">Our Vision</h2>
            <p className="text-lg leading-relaxed text-gray-600">
              To be the backbone of India's digital payment infrastructure — serving 100 million users and 1 million retailers by 2030. We envision a future where every Indian has access to seamless financial services.
            </p>
          </motion.div>
        </div>

        {/* Company Story */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="rounded-[3rem] border border-gray-100 bg-[radial-gradient(ellipse_at_bottom_left,rgba(103,161,210,0.05),transparent_70%)] p-12 md:p-20 text-center lg:text-left">
            <div className="grid gap-16 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-4xl font-black text-gray-900 md:text-5xl">A Fintech Built <br />for Bharat.</h2>
                <p className="mt-8 text-lg leading-relaxed text-gray-600">
                  OasysPay Technologies Pvt. Ltd. is an RBI-regulated fintech company headquartered in India. We operate a comprehensive Business Correspondent and payment infrastructure that enables individuals and entrepreneurs to offer banking services to their communities. Founded with the belief that financial access is a right — not a privilege — we bring formal banking to the doorstep of every Indian.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="h-48 overflow-hidden rounded-2xl border border-gray-200">
                    <img 
                      src="https://picsum.photos/seed/network-infrastructure/400/600" 
                      alt="Global Payment Scale" 
                      className="h-full w-full object-cover transition-all duration-700 hover:scale-110 shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="h-32 overflow-hidden rounded-2xl border border-gray-200">
                    <img 
                      src="https://picsum.photos/seed/digital-finance/400/300" 
                      alt="Secure Transactions" 
                      className="h-full w-full object-cover transition-all duration-700 hover:scale-110 shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-32 overflow-hidden rounded-2xl border border-gray-200">
                    <img 
                      src="https://picsum.photos/seed/people-smiling/400/300" 
                      alt="Customer Satisfaction" 
                      className="h-full w-full object-cover transition-all duration-700 hover:scale-110 shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="h-48 overflow-hidden rounded-2xl border border-gray-200">
                    <img 
                      src="https://picsum.photos/seed/mobile-banking/400/600" 
                      alt="Designed for People" 
                      className="h-full w-full object-cover transition-all duration-700 hover:scale-110 shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Core Values */}
        <div>
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-black text-gray-900">Our Core Values</h2>
            <p className="mt-4 text-gray-600">The principles that drive every line of code we write.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-3xl border border-gray-100 bg-gray-50 p-8 transition-all hover:bg-gray-100/50 hover:shadow-xl hover:shadow-gray-200/50"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-200/50 text-gray-900 transition-transform group-hover:scale-110">
                  <v.icon className="h-6 w-6" style={{ color: v.color }} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
