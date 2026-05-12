import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { Smartphone, CreditCard, TabletSmartphone, Printer, ShieldCheck, ArrowRight } from 'lucide-react';

const matmFeatures = [
  {
    title: 'Cash Withdrawal',
    desc: 'Customers can withdraw cash using their Debit Cards (RuPay/Visa/MasterCard) or via Aadhaar biometric authentication.',
    icon: TabletSmartphone,
    color: '#D946EF'
  },
  {
    title: 'Balance Enquiry',
    desc: 'Instant bank account balance check for customers using any bank account linked with Aadhaar or through their Debit Card.',
    icon: Smartphone,
    color: '#7000FF'
  },
  {
    title: 'Inbuilt Printer',
    desc: 'Our latest MicroATM devices come with an integrated thermal printer to provide instant physical receipts to customers.',
    icon: Printer,
    color: '#E89D2B'
  }
];

export default function MicroATM() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="MicroATM Solutions" 
        subtitle="Withdraw cash and check account balance using our MicroATM device. Transform your retail outlet into a mini bank branch effortlessly."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">
        <div className="mb-24 grid gap-8 md:grid-cols-3">
          {matmFeatures.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group rounded-3xl border border-gray-100 bg-gray-50 p-8 text-center transition-all hover:bg-white hover:shadow-xl"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform group-hover:scale-110">
                <f.icon className="h-8 w-8" style={{ color: f.color }} />
              </div>
              <h3 className="mb-4 text-xl font-black text-gray-900 uppercase tracking-tight">{f.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed italic">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <section className="mt-32 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 md:text-5xl uppercase leading-tight">Your Mini Bank <br />Branch Starts Here.</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                The OasysPay MicroATM is a compact, handheld POS device that enables you to offer essential banking services. It's rugged, reliable, and works on 2G networks, making it perfect for rural and remote areas.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">Card + PIN</div>
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">Biometric Scan</div>
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">Instant Commission</div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-2 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/pos-terminal/800/800" 
                alt="MicroATM Device" 
                className="rounded-xl w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
