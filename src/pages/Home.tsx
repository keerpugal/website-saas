import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AuroraHero } from '../components/ui/futurastic-hero-section';
import Features from '../components/Features';
import ServicesSection from '../components/ServicesSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <>
      <AuroraHero />
      <Features />
      <ServicesSection />
      <HowItWorks />
      <Testimonials />
      
      {/* Final CTA Section */}
      <section className="relative overflow-hidden bg-white py-32 border-t border-gray-100">
        {/* Cyber-Grid Background */}
        <div className="absolute inset-0 z-0 opacity-[0.03] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]">
          <div className="absolute h-full w-full bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl font-black tracking-tight text-gray-900 md:text-7xl lowercase">
              Ready to become an <span className="gradient-text text-glow">Agent?</span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl font-medium text-gray-600 leading-relaxed">
              Partner with OasysPay and start your business today. Offer a wide range of banking and payment services to your customers and earn attractive commissions.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <button className="signup-button group scale-125">
                Become an Agent
                <div className="button__icon-wrapper">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            </div>

            <div className="mt-16 flex items-center justify-center gap-8 opacity-60">
              {['Instant Activation', 'Highest Commission', 'RBI Regulated'].map((tag, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-gray-900">{tag}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
