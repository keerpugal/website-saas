import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { Plane, Train, Hotel, ShieldCheck, Heart, Umbrella, ArrowRight } from 'lucide-react';

const travelServices = [
  {
    title: 'Flight Booking',
    desc: 'Book domestic and international flights for customers across all major airlines — IndiGo, Air India, SpiceJet, and more. Real-time fares and instant e-tickets.',
    icon: Plane,
    color: '#7000FF'
  },
  {
    title: 'Train Booking',
    desc: 'Book IRCTC train tickets for all classes instantly. Real-time PNR generation and waitlist support included.',
    icon: Train,
    color: '#D946EF'
  },
  {
    title: 'Hotel Booking',
    desc: 'Access thousands of hotels across India — from budget stay to premium resorts — with instant confirmation vouchers.',
    icon: Hotel,
    color: '#E89D2B'
  }
];

const insuranceServices = [
  {
    title: 'Health Insurance',
    desc: 'Individual and family health plans with extensive medical coverage and cashless hospitalization options.',
    icon: Heart,
    color: '#D946EF'
  },
  {
    title: 'Motor Insurance',
    desc: 'Instant policy issuance for 2-wheelers and 4-wheelers. Protect vehicles against theft and accidents.',
    icon: Umbrella,
    color: '#4ade80'
  },
  {
    title: 'Life Insurance',
    desc: 'Secure family futures with term life plans. Fast enrollment via Paperless Aadhaar eKYC.',
    icon: ShieldCheck,
    color: '#7000FF'
  }
];

export default function TravelInsurance() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="Travel & Insurance" 
        subtitle="Make life covered and make hassle free payments. Book flights, trains, hotels and sell a wide range of insurance policies from your outlet."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">
        {/* Travel Section */}
        <div className="mb-32">
          <h2 className="mb-12 font-display text-4xl font-black text-gray-900 uppercase">Travel Services</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {travelServices.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-gray-100 bg-gray-50 p-10 hover:bg-white hover:shadow-xl transition-all"
              >
                 <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm" style={{ color: s.color }}>
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900 uppercase">{s.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed italic">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Insurance Section */}
        <div className="mb-32">
          <h2 className="mb-12 font-display text-4xl font-black text-gray-900 uppercase">Insurance Categories</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {insuranceServices.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-gray-100 bg-gray-50 p-10 hover:bg-white hover:shadow-xl transition-all"
              >
                 <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm" style={{ color: s.color }}>
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900 uppercase">{s.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed italic">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <section className="rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20 text-center">
            <h2 className="text-4xl font-black text-gray-900 md:text-5xl uppercase mb-8">Ready to grow your income?</h2>
            <p className="mx-auto max-w-2xl text-lg font-medium text-gray-600 mb-12">
              Join OasysPay to offer premium travel and insurance services. High commission margins and instant certificate issuance.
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
