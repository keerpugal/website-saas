import { motion } from 'motion/react';
import ParallaxHeader from '../components/ParallaxHeader';
import { CreditCard, QrCode, Smartphone, Nfc, ShieldCheck, ArrowRight } from 'lucide-react';

const posFeatures = [
  {
    title: 'Card POS Terminal',
    desc: 'Accept RuPay, Visa, and Mastercard debit and credit cards. Supports Swipe, Chip, and NFC Contactless tap.',
    icon: CreditCard,
    color: '#D946EF'
  },
  {
    title: 'UPI QR Payment',
    desc: 'Display a single QR code to accept payments from any UPI app — PhonePe, GPay, Paytm, and more.',
    icon: QrCode,
    color: '#7000FF'
  },
  {
    title: 'Aadhaar Pay',
    desc: 'Accept payments directly from a customer\'s Aadhaar-linked bank account using biometric authentication.',
    icon: ShieldCheck,
    color: '#E89D2B'
  }
];

export default function POSPayment() {
  return (
    <div className="bg-white">
      <ParallaxHeader 
        title="POS & QR Payment Solutions" 
        subtitle="Accept card and UPI payments at your outlet with OasysPay POS and QR solutions. Zero setup cost and instant settlement."
        logo={false}
      />

      <div className="container mx-auto px-6 pb-24">
        <div className="mb-24 grid gap-8 md:grid-cols-3">
          {posFeatures.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group rounded-3xl border border-gray-100 bg-gray-50 p-10 text-center transition-all hover:bg-white hover:shadow-xl"
            >
              <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform group-hover:scale-110">
                <f.icon className="h-8 w-8" style={{ color: f.color }} />
              </div>
              <h3 className="mb-4 text-xl font-bold text-gray-900 uppercase tracking-tight">{f.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed italic">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <section className="mt-32 rounded-[3rem] border border-gray-100 bg-gray-50 p-12 lg:p-20">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 md:text-5xl uppercase leading-tight">Accept Payments <br />Your Way.</h2>
              <p className="mt-8 text-lg leading-relaxed text-gray-600">
                Never lose a customer because of "No Cash". Our universal payment acceptance solutions ensure you can get paid by anyone, anywhere, using cards or any UPI app.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">0% MDR on RuPay</div>
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">Safe & Encrypted</div>
                <div className="rounded-full border border-gray-200 bg-white px-6 py-2 text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">T+1 Settlement</div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-2 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/qr-pay/800/800" 
                alt="POS and QR Solutions" 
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
