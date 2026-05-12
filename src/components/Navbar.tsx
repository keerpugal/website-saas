import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [companyColor, setCompanyColor] = useState('#FFFFFF');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleCompanyColor = (e: React.MouseEvent) => {
    e.preventDefault();
    setCompanyColor(prev => prev === '#FFFFFF' ? '#7000FF' : '#FFFFFF');
  };

  interface NavItem {
    name: string;
    path: string;
    dropdown?: { name: string; path: string; }[];
  }

  const navItems: NavItem[] = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/#services' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 z-[100] w-full transition-all duration-300 ${
        scrolled ? 'border-b border-gray-100 bg-white/90 backdrop-blur-3xl py-3 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link 
          to="/"
          className="flex items-center transition-opacity hover:opacity-80 cursor-pointer"
        >
          <Logo className="h-10 sm:h-12" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:gap-10 lg:flex">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.dropdown && item.dropdown.some(sub => location.pathname === sub.path));
            return (
              <div key={item.name} className="group relative">
                <Link
                  to={item.path}
                  className={`flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] transition-all duration-200 ${
                    isActive
                      ? 'text-[#D946EF] font-black'
                      : 'text-gray-500 font-bold hover:text-gray-900'
                  }`}
                >
                  {item.name}
                  {item?.dropdown && <ChevronDown className="h-3 w-3 opacity-50 group-hover:rotate-180 transition-transform" />}
                </Link>
                
                {item?.dropdown && (
                  <div className="invisible absolute left-0 top-full pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                    <div className="w-60 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl backdrop-blur-3xl">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className={`block rounded-xl px-5 py-3.5 text-[10px] uppercase tracking-widest transition-all ${
                            location.pathname === subItem.path
                              ? 'bg-gray-50 text-[#D946EF] font-black'
                              : 'text-gray-500 font-bold hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="group relative">
             <button 
               style={{ 
                 backgroundColor: companyColor === '#FFFFFF' ? '#7000FF' : companyColor,
                 color: '#FFFFFF'
               }}
               className="flex items-center gap-2 rounded-full px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:scale-105 filter brightness-110 shadow-lg shadow-accent/20"
             >
               <User className="h-4 w-4" />
               Log In
               <ChevronDown className="h-3 w-3 opacity-50 transition-transform group-hover:rotate-180" />
             </button>
             {/* Simple Log In Dropdown */}
             <div className="invisible absolute right-0 top-full pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                <div className="w-48 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl">
                   <button className="block w-full text-left rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 hover:text-gray-900">Merchant Login</button>
                   <button className="block w-full text-left rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 hover:text-gray-900">Retailer Login</button>
                   <button className="block w-full text-left rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 hover:text-gray-900">Admin Login</button>
                </div>
             </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100 lg:hidden shadow-sm border border-gray-200"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white lg:hidden border-b border-gray-100 shadow-xl"
          >
            <div className="flex flex-col gap-2 p-6">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path || (item?.dropdown && item.dropdown.some(sub => location.pathname === sub.path));
                return (
                  <div key={item.name} className="flex flex-col border-b border-gray-50 last:border-0">
                    {item?.dropdown ? (
                      <div className="space-y-4 py-4">
                        <span className={`text-[10px] uppercase tracking-widest opacity-50 ${isActive ? 'text-[#D946EF] font-black' : 'text-gray-400 font-bold'}`}>
                          {item.name}
                        </span>
                        <div className="grid grid-cols-1 gap-4 pl-4 pb-2">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              onClick={() => setIsOpen(false)}
                              className={`text-[11px] uppercase tracking-widest transition-all ${
                                location.pathname === subItem.path
                                  ? 'text-[#D946EF] font-black'
                                  : 'text-gray-600 font-bold hover:text-gray-900'
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`py-5 text-[11px] uppercase tracking-widest transition-all ${
                          location.pathname === item.path
                            ? 'text-[#D946EF] font-black'
                            : 'text-gray-600 font-bold hover:text-gray-900'
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                );
              })}
              <div className="mt-8">
                <button 
                  style={{ 
                    backgroundColor: companyColor === '#FFFFFF' ? '#7000FF' : companyColor,
                    color: '#FFFFFF'
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-4 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-accent/20"
                >
                  <User className="h-4 w-4" />
                  Log In
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
