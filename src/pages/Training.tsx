import { motion } from 'motion/react';
import { PlayCircle, BookOpen, Users, Award, CheckCircle2, ArrowRight, Monitor, Smartphone, Shield } from 'lucide-react';
import Logo from '../components/Logo';

const trainingModules = [
  {
    title: 'Register Online',
    desc: 'Visit our website or download the OasysPay app to register as an agent. Fill in your basic details and outlet location to get started on your business journey.',
    type: 'Step 01',
    duration: '5 Mins',
    icon: Monitor
  },
  {
    title: 'Complete eKYC',
    desc: 'Upload your Aadhaar and PAN details. Complete your biometric or OTP-based verification instantly via our secure UIDAI-compliant paperless KYC link.',
    type: 'Step 02',
    duration: '10 Mins',
    icon: Smartphone
  },
  {
    title: 'Watch Training',
    desc: 'Access our comprehensive library of training videos. Learn how to perform AePS withdrawals, transfer money, and manage your agent wallet effectively.',
    type: 'Step 03',
    duration: '60 Mins',
    icon: Shield
  },
  {
    title: 'Start Earning',
    desc: 'Once verified, your account is activated instantly. Start offering banking and payment services to your community and earn high commissions on every transaction.',
    type: 'Step 04',
    duration: 'Instant',
    icon: Award
  }
];

export default function Training() {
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
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D946EF]">Become a Partner</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            Empower your <span className="gradient-text">Business.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Start your journey as an OasysPay agent today. Follow these simple steps to set up your digital mini-bank and start serving your community.
          </p>
        </motion.div>

        {/* Categories Section */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-24">
          {[
            { icon: PlayCircle, label: 'Video Lessons', count: '50+' },
            { icon: BookOpen, label: 'E-Books', count: '20+' },
            { icon: Users, label: 'Live Sessions', count: 'Weekly' },
            { icon: Award, label: 'Certifications', count: '10+' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-gray-100 bg-gray-50 p-8 text-center shadow-sm"
            >
              <stat.icon className="mx-auto h-8 w-8 text-[#852B88] mb-4" />
              <div className="text-2xl font-black text-gray-900 leading-none">{stat.count}</div>
              <div className="mt-2 text-[10px] font-black uppercase tracking-widest text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {trainingModules.map((module, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-gray-50 p-10 flex gap-8 items-start transition-all hover:bg-white hover:shadow-xl hover:shadow-gray-200/50"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-gray-900 transition-transform group-hover:scale-110 shadow-sm">
                <module.icon className="h-8 w-8 text-[#852B88]" />
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#852B88]">{module.type}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#22c55e]">{module.duration}</span>
                </div>
                <h3 className="mb-3 text-2xl font-bold text-gray-900 tracking-tight">{module.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {module.desc}
                </p>
                <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 hover:text-[#852B88] transition-colors">
                  Start Training
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <section className="mt-40 rounded-[3rem] bg-gradient-to-br from-[#852B88]/10 to-[#67A1D2]/5 border border-gray-100 p-12 lg:p-20 text-center relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 h-96 w-96 bg-white/[0.2] rounded-full -mr-48 -mt-48 blur-[80px]" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black text-gray-900 mb-6">Ready to Start Learning?</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Login to your agent portal to access the full Academy dashboard, track your progress, and download your certifications.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="rounded-full bg-gray-900 px-10 py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-gray-800 shadow-lg shadow-gray-200">
                LMS Portal Login
              </button>
              <button className="rounded-full border border-gray-200 bg-white px-10 py-5 text-xs font-black uppercase tracking-[0.2em] text-gray-900 transition-all hover:bg-gray-50">
                View Curriculum
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
