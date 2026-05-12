import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { Rocket, Heart, Trophy, Globe, Briefcase, ArrowRight } from 'lucide-react';

const benefits = [
  { 
    icon: Rocket, 
    title: 'High Growth', 
    desc: 'Join a fast-moving fintech scaleup. Performance is rewarded with rapid promotions and stock options.' 
  },
  { 
    icon: Heart, 
    title: 'Inclusive Culture', 
    desc: 'A diverse, collaborative environment where every voice matters and remote work is embraced.' 
  },
  { 
    icon: Trophy, 
    title: 'Impactful Work', 
    desc: 'Build products that bring financial dignity to millions of Indians in Tier 3–6 cities and villages.' 
  },
  { 
    icon: Globe, 
    title: 'Remote Friendly', 
    desc: 'Work from our Chennai HQ or from anywhere in India for many of our open engineering and product roles.' 
  }
];

export default function Careers() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="Join the Mission" 
        subtitle="At OasysPay, we are on a mission to bring digital financial services to every Indian. Build technology that genuinely changes lives."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">
        <div className="mb-24">
          <h2 className="mb-12 font-display text-4xl font-black text-gray-900 uppercase text-center">Why OasysPay?</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <div key={i} className="rounded-3xl border border-gray-100 bg-gray-50 p-8">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <section className="rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20 text-center">
            <Briefcase className="mx-auto mb-8 h-16 w-16 text-accent opacity-20" />
            <h2 className="text-4xl font-black text-gray-900 md:text-5xl uppercase mb-8">Ready to Build the Future?</h2>
            <p className="mx-auto max-w-2xl text-lg font-medium text-gray-600 mb-12">
              We're looking for passionate engineers, product thinkers, and operators. Send your CV to careers@oasyspay.in.
            </p>
            <button className="signup-button group scale-125 mx-auto">
              View Open Roles
              <div className="button__icon-wrapper">
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
        </section>
      </div>
    </div>
  );
}
