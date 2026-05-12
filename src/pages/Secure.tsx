import { motion } from 'motion/react';
import { ShieldCheck, Lock, Eye, Fingerprint, ShieldAlert, Cpu } from 'lucide-react';
import Logo from '../components/Logo';

const protocols = [
  {
    title: 'PCI DSS Level 1',
    desc: 'Oasys Pay is PCI DSS Level 1 compliant, the highest standard for processing payment card data.',
    icon: ShieldCheck
  },
  {
    title: 'Data Encryption',
    desc: 'Industry standard 128-bit SSL and 256-bit AES encryption to keep all your transactions private.',
    icon: Lock
  },
  {
    title: 'Fraud Management',
    desc: 'Real-time AI-driven fraud monitoring to identify and block suspicious transactions instantly.',
    icon: Eye
  },
  {
    title: 'Verified Access',
    desc: 'Supports 2FA, 3D Secure authentication, and Verified by Visa/MasterCard SecureCode.',
    icon: Fingerprint
  },
  {
    title: 'ISO Certified',
    desc: 'Built with ISO 27001 standards for best-in-class information security management.',
    icon: ShieldAlert
  },
  {
    title: 'Network Reliability',
    desc: 'Secure cloud infrastructure with automated backups and 24/7 technical surveillance.',
    icon: Cpu
  }
];

export default function Secure() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-20 text-center"
        >
          <div className="mb-8 flex justify-center">
            <Logo className="h-20" />
          </div>
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-accent">
            <ShieldCheck className="h-10 w-10" />
          </div>
          <h1 className="text-5xl font-black text-gray-900 md:text-7xl">
            Immutable <span className="gradient-text">Security</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            We operate under a zero-trust architecture. Your success is built on the foundation of our unyielding defense systems.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {protocols.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative flex flex-col gap-6 rounded-[3rem] border border-white/10 bg-[#0D0D0D] p-10 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(112,0,255,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 border border-white/5 text-purple-400 shadow-xl"
              >
                <p.icon className="h-7 w-7" />
              </motion.div>
              <div className="relative z-10">
                <h3 className="mb-4 text-2xl font-black text-white tracking-tight group-hover:text-purple-400 transition-colors">{p.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#8E9299] group-hover:text-white transition-colors">{p.desc}</p>
              </div>

              <div className="absolute bottom-6 right-10 h-1 w-0 bg-purple-500/30 transition-all duration-700 group-hover:w-1/2" />
            </motion.div>
          ))}
        </div>

        <div className="mt-32 overflow-hidden rounded-[3rem] bg-[#0D0D0D] border border-white/5 p-12 text-center shadow-2xl shadow-black/10">
          <div className="mb-12 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-green-500">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
            All Systems Operational
          </div>
          <h2 className="mb-12 text-4xl font-black text-white md:text-5xl">Our Global Compliance Engine</h2>
          
          <div className="grid grid-cols-2 gap-8 items-center justify-items-center opacity-70 md:grid-cols-4">
            {['ISO 27001', 'SOC 2 Type II', 'GDPR Ready', 'HIPAA Secure'].map((cert) => (
              <div key={cert} className="text-sm font-black uppercase tracking-[0.2em] text-white underline decoration-white/20 underline-offset-8">
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
