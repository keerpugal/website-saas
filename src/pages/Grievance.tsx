import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck, Clock, CheckCircle2, ChevronRight, AlertCircle, UserCheck } from 'lucide-react';
import Logo from '../components/Logo';

const grievanceLevels = [
  {
    level: 'Tier 1',
    title: 'Customer Support',
    desc: 'Contact OasysPay customer support via phone, email, or the in-app help centre. All complaints are assigned a unique reference ID and acknowledged within 24 working hours.',
    contact: 'support@oasyspay.in',
    tat: '24 Working Hours',
    icons: [MessageSquare, Mail]
  },
  {
    level: 'Tier 2',
    title: 'Grievance Officer',
    desc: 'If unresolved at Tier 1 or if you are unhappy with the response, escalate to our designated Grievance Officer. Per RBI mandate, a final response is provided within 30 days.',
    contact: 'grievance@oasyspay.in',
    tat: '30 Days Max',
    icons: [UserCheck]
  },
  {
    level: 'Tier 3',
    title: 'RBI Ombudsman',
    desc: 'If not resolved after 30 days, escalate to the RBI Banking Ombudsman under the Integrated Ombudsman Scheme (IOS) — free of charge.',
    contact: 'cms.rbi.org.in',
    tat: 'As per RBI norms',
    icons: [ShieldCheck]
  }
];

export default function Grievance() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#852B88]">Help & Support</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            Grievance & <span className="gradient-text">Complaints.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            OasysPay is committed to resolving every grievance fairly, transparently, and within the timelines prescribed by the Reserve Bank of India.
          </p>
        </motion.div>

        {/* Escalation Matrix */}
        <div className="grid gap-8 lg:grid-cols-3">
          {grievanceLevels.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col rounded-[2.5rem] border border-gray-100 bg-gray-50 p-10 transition-all hover:bg-white hover:shadow-xl hover:shadow-gray-200/50"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#852B88]">{item.level}</span>
                <Clock className="h-4 w-4 text-gray-400" />
              </div>
              
              <h3 className="mb-4 text-2xl font-bold text-gray-900">{item.title}</h3>
              <p className="mb-8 text-sm leading-relaxed text-gray-600 flex-grow">
                {item.desc}
              </p>
              
              <div className="mt-auto space-y-4">
                <div className="rounded-2xl bg-white p-4 transition-colors group-hover:bg-[#852B88]/5 shadow-sm border border-gray-100">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Email Support</div>
                  <div className="text-sm font-bold text-gray-900">{item.contact}</div>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#22c55e]">
                  <CheckCircle2 className="h-3 w-3" />
                  TAT: {item.tat}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ / Policy Section */}
        <section className="mt-40">
          <div className="grid gap-20 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-black text-gray-900">Our Service <br />Commitment</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                Oasys Pay is committed to delivering a superior experience. We believe in "Zero Friction" financial services, but in the rare event of a dispute, we ensure:
              </p>
              
              <ul className="mt-10 space-y-6">
                {[
                  { t: 'Fair Representation', d: 'Every complaint is treated with equal importance and investigation.' },
                  { t: 'Speedy Resolution', d: 'Tight Turnaround Times (TAT) adhered to at every level.' },
                  { t: 'Regulatory Compliance', d: 'Full alignment with RBI guidelines and Ombudsman schemes.' }
                ].map((point, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#852B88]/10 text-[#852B88]">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 uppercase text-xs tracking-widest">{point.t}</h4>
                      <p className="mt-1 text-sm text-gray-600">{point.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[3rem] border border-gray-100 bg-gray-50 p-10 lg:p-14 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Direct Feedback</h3>
              <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                    <input type="text" className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none focus:ring-1 focus:ring-[#852B88]" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                    <input type="email" className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none focus:ring-1 focus:ring-[#852B88]" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Transaction ID (Optional)</label>
                  <input type="text" className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none focus:ring-1 focus:ring-[#852B88]" placeholder="ORD_123456789" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Message</label>
                  <textarea rows={4} className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none focus:ring-1 focus:ring-[#852B88]" placeholder="Describe your concern in detail..." />
                </div>
                <button className="w-full rounded-full bg-[#852B88] py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-[#852B88]/90 hover:shadow-lg shadow-[#852B88]/20">
                  Submit Grievance
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* RBI Ombudsman Disclaimer */}
        <div className="mt-32 flex items-start gap-6 rounded-3xl border border-[#fb923c]/20 bg-[#fb923c]/5 p-8">
          <AlertCircle className="h-6 w-6 shrink-0 text-[#fb923c]" />
          <div>
            <h4 className="font-bold text-gray-900">Reserved Right to Escalate</h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              If your complaint is not resolved within 30 days of registration, or if the response is unsatisfactory, you may escalate the matter to the RBI Ombudsman through the CMS portal at <a href="https://cms.rbi.org.in" className="text-gray-900 font-bold underline">cms.rbi.org.in</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
