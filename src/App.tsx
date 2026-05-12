/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import BankingServices from './pages/BankingServices';
import UtilityBillPayment from './pages/UtilityBillPayment';
import G2CServices from './pages/G2CServices';
import Insurance from './pages/Insurance';
import CreditServices from './pages/CreditServices';
import Grievance from './pages/Grievance';
import Secure from './pages/Secure';
import Pricing from './pages/Pricing';
import Network from './pages/Network';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import Training from './pages/Training';
import GlowDemo from './pages/GlowDemo';
import MoneyTransfer from './pages/MoneyTransfer';
import MicroATM from './pages/MicroATM';
import TravelInsurance from './pages/TravelInsurance';
import POSPayment from './pages/POSPayment';
import Careers from './pages/Careers';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div id="design-root" className="min-h-screen bg-white text-gray-950 selection:bg-accent/30 selection:text-white">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/banking-services" element={<BankingServices />} />
            <Route path="/money-transfer" element={<MoneyTransfer />} />
            <Route path="/microatm" element={<MicroATM />} />
            <Route path="/recharge-bill-payment" element={<UtilityBillPayment />} />
            <Route path="/g2c-services" element={<G2CServices />} />
            <Route path="/travel-insurance" element={<TravelInsurance />} />
            <Route path="/pos-qr" element={<POSPayment />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/credit-services" element={<CreditServices />} />
            <Route path="/grievance" element={<Grievance />} />
            <Route path="/company" element={<div className="pt-32 text-center h-screen">Company Information Coming Soon</div>} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/training" element={<Training />} />
            <Route path="/secure" element={<Secure />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/network" element={<Network />} />
            <Route path="/glow-demo" element={<GlowDemo />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
