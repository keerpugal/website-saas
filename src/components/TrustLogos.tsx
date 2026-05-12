import { motion } from 'motion/react';

const logos = [
  "Paytm",
  "Airtel",
  "Jio",
  "Vi",
  "SBI",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Life Insurance",
  "Adani Gas",
  "BSNL",
  "Tata Play"
];

export default function TrustLogos() {
  return (
    <section className="bg-white py-20 border-y border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Trusted by Industry Leaders</span>
      </div>
      
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-24 whitespace-nowrap"
        >
          {[...logos, ...logos].map((logo, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 grayscale opacity-30 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-2xl font-black tracking-tighter text-gray-900">
                {logo.toUpperCase()}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
