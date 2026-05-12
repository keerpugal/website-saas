import { Star, Quote } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import StyledCard from './StyledCard';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Freelance Designer',
    content: 'Oasys Pay has completely transformed how I manage my monthly bills. It\'s fast and secure.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Michael Chen',
    role: 'Business Owner',
    content: 'The interface is so clean and easy to use. I love the instant confirmations. Best app ever.',
    avatar: 'https://i.pravatar.cc/150?u=michael'
  },
  {
    name: 'Aisha Patel',
    role: 'Student',
    content: 'I was skeptical at first, but the security features won me over. Now I use it for everything.',
    avatar: 'https://i.pravatar.cc/150?u=aisha'
  }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} className="relative bg-white py-24 overflow-hidden">
      {/* Parallax Background Text */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
      >
        <span className="text-[20vw] font-black text-gray-900/[0.02] uppercase leading-none">
          Reviews
        </span>
      </motion.div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mb-6 rounded-full border border-gray-100 bg-gray-50 px-4 py-1"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Voice of the Elite</span>
          </motion.div>
          <h2 className="font-display text-6xl font-black leading-tight tracking-tight text-gray-900 md:text-8xl">
            CHOSEN BY <br /> <span className="gradient-text text-glow">THE BEST.</span>
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute -left-4 -top-8 select-none font-display text-[120px] font-black text-gray-900/[0.05] transition-all duration-500 group-hover:text-accent/10">
                &ldquo;
              </div>
              
              <div className="glass-container relative z-10 flex h-full flex-col p-10 transition-all duration-500 hover:-translate-y-2 hover:border-accent">
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-accent/20 transition-transform duration-500 group-hover:scale-110">
                    <img src={t.avatar} alt={t.name} referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black tracking-tight text-gray-900">{t.name}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-accent">{t.role}</p>
                  </div>
                </div>

                <p className="mb-8 flex-grow text-lg font-medium leading-relaxed text-gray-500 group-hover:text-gray-900 transition-colors italic">
                  "{t.content}"
                </p>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
