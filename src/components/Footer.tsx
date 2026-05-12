import { Wallet, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-24">
      <div className="container mx-auto px-6">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="mb-8 flex items-center transition-opacity hover:opacity-80">
              <Logo className="h-12" />
            </Link>
            <p className="mb-8 max-w-xs text-sm font-medium leading-relaxed text-gray-600">
              OasysPay is India's most advanced B2B fintech platform—putting the power of a bank in any store. We empower retailers and agents to deliver financial services to the unserved millions.
            </p>
            <div className="flex gap-6">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Icon key={i} className="h-5 w-5 cursor-pointer text-gray-400 transition-all hover:-translate-y-1 hover:text-gray-900" />
              ))}
            </div>
          </div>

          {[
            { 
              title: 'Products', 
              links: [
                { name: 'Banking Services', path: '/banking-services' },
                { name: 'Money Transfer', path: '/money-transfer' },
                { name: 'MicroATM', path: '/microatm' },
                { name: 'Bill Payment', path: '/recharge-bill-payment' }
              ] 
            },
            { 
              title: 'Company', 
              links: [
                { name: 'About Us', path: '/about' },
                { name: 'Careers', path: '/careers' },
                { name: 'Contact Us', path: '/contact' },
                { name: "FAQ's", path: '/faqs' }
              ] 
            },
            { 
              title: 'Legal', 
              links: [
                { name: 'Grievance', path: '/grievance' },
                { name: 'Security', path: '/secure' },
                { name: 'Terms of Use', path: '#' },
                { name: 'Privacy Policy', path: '#' }
              ] 
            }
          ].map((column, i) => (
            <div key={i} className="md:col-span-2">
              <h4 className="mb-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-900 underline decoration-accent/30 decoration-2 underline-offset-4">{column.title}</h4>
              <ul className="space-y-4">
                {column.links.map((link, j) => (
                  <li key={j}>
                    <Link to={link.path} className="text-xs font-black uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
              <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-accent">Network State</p>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                <p className="text-xs font-bold text-gray-900 uppercase">Operational</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-center justify-between gap-8 border-t border-gray-100 pt-12 md:flex-row md:gap-0">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">© 2024 OasysPay Technologies Private Limited. All Rights Reserved.</p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors tracking-tighter">GSTIN: 33AAFCO8084A1Z7</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
