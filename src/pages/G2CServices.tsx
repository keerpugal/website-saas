import { motion } from 'motion/react';
import { CreditCard, FileText, Fingerprint, Image as ImageIcon, Map, ShieldCheck, UserCheck, Users, Mail, Phone, Globe, Grid, Droplets } from 'lucide-react';
import Logo from '../components/Logo';

const g2cServices = [
  {
    title: 'PAN Card Services',
    desc: 'Apply for a new PAN card, make corrections, or request a reprint of your lost PAN card through our simplified interface.',
    icon: CreditCard,
    color: '#67A1D2'
  },
  {
    title: 'Passport Services',
    desc: 'Assistance for fresh passport applications, renewals, and PCC (Passport Police Clearance Certificate) registrations.',
    icon: Grid,
    color: '#852B88'
  },
  {
    title: 'Voter ID Card',
    desc: 'New voter registrations, corrections in existing ID cards, and downloads of digital E-EPIC cards.',
    icon: UserCheck,
    color: '#E89D2B'
  },
  {
    title: 'Income Tax (ITR)',
    desc: 'Simplified e-filing for individuals and businesses. Get expert assistance for tax compliance and ITR-1 to ITR-4 forms.',
    icon: FileText,
    color: '#4ade80'
  },
  {
    title: 'Driving License',
    desc: 'Apply for learner license, permanent DL renewals, and international driving permits across all state RTOs.',
    icon: ShieldCheck,
    color: '#fb923c'
  },
  {
    title: 'Birth & Death Certificate',
    desc: 'Apply for official birth and death certificates from recognized municipal and village administrative bodies.',
    icon: FileText,
    color: '#67A1D2'
  },
  {
    title: 'Ayushman Bharat',
    desc: 'Health card registration and benefit tracking under the PM-JAY scheme for affordable healthcare access.',
    icon: ShieldCheck,
    color: '#E89D2B'
  },
  {
    title: 'E-Shram Card',
    desc: 'Registration for unorganized sector workers to access social security benefits and government aid programs.',
    icon: Users,
    color: '#852B88'
  },
  {
    title: 'Ration Card',
    desc: 'New ration card applications, member additions/deletions, and digital ration card downloads.',
    icon: Map,
    color: '#4ade80'
  },
  {
    title: 'GST Services',
    desc: 'New GST registrations for small businesses and monthly/quarterly return filing assistance.',
    icon: Globe,
    color: '#67A1D2'
  },
  {
    title: 'PM-Kisan',
    desc: 'Assistance for farmers to register for financial aid under the Pradhan Mantri Kisan Samman Nidhi scheme.',
    icon: Droplets,
    color: '#E89D2B'
  },
  {
    title: 'Aadhaar Services',
    desc: 'Locate enrollment centers, track update status, and manage E-Aadhaar downloads and PVC card orders.',
    icon: Fingerprint,
    color: '#852B88'
  }
];

export default function G2CServices() {
  return (
    <div className="bg-white pt-32">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <div className="mb-6 flex justify-center">
            <Logo className="h-20" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#852B88]">Digital Bharat</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            G2C <span className="gradient-text">Services.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Government to Citizen services made simple. Apply for essential documents, track status, and access digital governance from your local OasysPay outlet.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {g2cServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] border border-gray-100 bg-gray-50 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-gray-200/50"
            >
              <div 
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-[50px] opacity-10 transition-all group-hover:opacity-25" 
                style={{ backgroundColor: service.color }} 
              />
              
              <div 
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-900 transition-transform group-hover:scale-110 shadow-sm"
                style={{ color: service.color }}
              >
                <service.icon className="h-7 w-7" />
              </div>
              
              <h3 className="mb-3 text-xl font-bold text-gray-900 tracking-tight">{service.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Governance Transparency Section */}
        <section className="mt-32 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute right-0 top-0 h-[500px] w-[500px] bg-[#852B88]/10 blur-[120px] pointer-events-none" />
          <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 inline-flex rounded-full bg-[#852B88]/10 px-4 py-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#852B88]">Digital India Initiative</span>
              </div>
              <h2 className="text-4xl font-black text-gray-900 md:text-5xl">Digital Empowerment for Every Citizen.</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                Oasys Pay empowers business owners and individuals to become service hubs. By integrating with national digital governance frameworks, we ensure that essential documentation and government benefits reach the last mile with zero complications.
              </p>
              
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="text-2xl font-black text-gray-900">100%</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Digital Compliance</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-black text-gray-900">Instant</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Status Tracking</p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Secure Vault', icon: ShieldCheck },
                { title: 'Direct API', icon: Globe },
                { title: 'Helpdesk Support', icon: Phone },
                { title: 'Encrypted Data', icon: Fingerprint }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
                  <item.icon className="mb-4 h-8 w-8 text-[#852B88]" />
                  <span className="text-xs font-black uppercase tracking-widest text-gray-900">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
