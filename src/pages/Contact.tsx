import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, Clock, ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react';
import Logo from '../components/Logo';

export default function Contact() {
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
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D946EF]">Oasys Pay Global Connect</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl">
            Contact <span className="gradient-text">Us.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Reach out to our expert support team or visit Oasys Pay Global Infrastructure corporate headquarters for business inquiries.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="rounded-[2.5rem] border border-gray-100 bg-gray-50 p-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-10">Contact Information</h2>
              
              <div className="space-y-8">
                {[
                  { icon: Phone, label: 'Call Us', val: '1800 572 2770', detail: 'Toll Free (Mon-Sat, 9AM-6PM)' },
                  { icon: Mail, label: 'Email Us', val: 'customercare@oasyspay.in', detail: 'For all support & queries' },
                  { icon: MapPin, label: 'Corporate Office', val: 'No: 3, OAS Towers, Stringers Road', detail: 'Vepery, Chennai - 600 003' },
                  { icon: MessageSquare, label: 'Sales Inquiry', val: 'sales@oasyspay.in', detail: 'For business & partnerships' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#852B88]/10 text-[#852B88]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{item.label}</div>
                      <div className="text-lg font-bold text-gray-900 mt-1">{item.val}</div>
                      <div className="text-xs text-gray-500 mt-1">{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex items-center gap-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Follow Us:</span>
                <div className="flex gap-4">
                  {[Linkedin, Twitter, Instagram].map((SocialIcon, i) => (
                    <a key={i} href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-400 transition-all hover:bg-[#852B88] hover:text-white">
                      <SocialIcon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-[2.5rem] border border-gray-100 bg-gray-50 p-10 lg:p-14"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Send a Message</h2>
            <p className="text-gray-500 mb-10 text-sm">We typically respond within 1 business day.</p>
            
            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Name</label>
                  <input type="text" className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none" placeholder="Enter name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <input type="email" className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none" placeholder="Enter email" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subject</label>
                <select className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none appearance-none">
                  <option className="bg-white">General Inquiry</option>
                  <option className="bg-white">Partnership Opportunity</option>
                  <option className="bg-white">Technical Support</option>
                  <option className="bg-white">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Message</label>
                <textarea rows={5} className="w-full rounded-xl border border-gray-200 bg-white py-4 px-5 text-sm text-gray-900 focus:border-[#852B88] focus:outline-none" placeholder="How can we help?" />
              </div>

              <button className="flex w-full items-center justify-center gap-3 rounded-full bg-[#852B88] py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-[#852B88]/90 hover:shadow-[0_10px_20px_rgba(133,43,136,0.2)]">
                Send Message
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
