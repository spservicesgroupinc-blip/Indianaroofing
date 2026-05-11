import { Link, Outlet } from "react-router-dom";
import { Phone, Menu, X, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";
import { Logo } from "./Logo";
import { Chatbot } from "./Chatbot";

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar for emergency number */}
      <div className="bg-slate-900 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest py-2 px-4 shadow-sm z-50 relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldAlert size={14} className="text-orange-500" />
            <span className="hidden sm:inline">Emergency Storm Response</span>
            <span className="sm:hidden">24/7 Response</span>
          </div>
          <a href="tel:5550198273" className="flex items-center gap-1.5 font-mono text-orange-400 font-bold hover:text-orange-500 transition-colors">
            <Phone size={12} />
            <span>(555) 019-8273</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-slate-950/80 backdrop-blur-md text-slate-100 sticky top-0 z-40 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center group mr-4 min-w-0">
              <Logo className="h-10 sm:h-12" />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-sm font-bold uppercase tracking-widest">
              <Link to="/" className="text-slate-400 hover:text-slate-100 transition-colors">Home</Link>
              <a href="/#how-it-works" className="text-slate-400 hover:text-slate-100 transition-colors">How It Works</a>
              <Link to="/claims-guide" className="text-slate-400 hover:text-slate-100 transition-colors">Claims Guide</Link>
              <Link to="/xactimate" className="text-slate-400 hover:text-slate-100 transition-colors">Xactimate Audit</Link>
              <a href="/#service-areas" className="text-slate-400 hover:text-slate-100 transition-colors">Areas</a>
              <Link to="/contact" className="bg-orange-500 hover:bg-orange-600 text-slate-950 px-5 xl:px-6 py-2 rounded uppercase tracking-tight font-black transition-colors whitespace-nowrap">
                Free Inspection
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center shrink-0">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-400 hover:text-slate-100 p-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-900 absolute top-full left-0 w-full shadow-xl border-b border-slate-800",
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="px-4 pt-4 pb-6 space-y-1 flex flex-col">
            <Link onClick={() => setIsMenuOpen(false)} to="/" className="block px-4 py-3 rounded-md text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-slate-50 hover:bg-slate-800 transition-colors">Home</Link>
            <a onClick={() => setIsMenuOpen(false)} href="/#how-it-works" className="block px-4 py-3 rounded-md text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-slate-50 hover:bg-slate-800 transition-colors">How It Works</a>
            <Link onClick={() => setIsMenuOpen(false)} to="/claims-guide" className="block px-4 py-3 rounded-md text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-slate-50 hover:bg-slate-800 transition-colors">Claims Guide</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/xactimate" className="block px-4 py-3 rounded-md text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-slate-50 hover:bg-slate-800 transition-colors">Xactimate Audit</Link>
            <a onClick={() => setIsMenuOpen(false)} href="/#service-areas" className="block px-4 py-3 rounded-md text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-slate-50 hover:bg-slate-800 transition-colors">Areas</a>
            <div className="pt-4 mt-2 border-t border-slate-800">
              <Link onClick={() => setIsMenuOpen(false)} to="/contact" className="block w-full px-4 py-3 text-center rounded-md text-sm font-black uppercase tracking-tight text-slate-950 bg-orange-500 hover:bg-orange-600 transition-colors shadow-md">
                Free Inspection
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col bg-white text-slate-900">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
               <Logo className="h-10" />
            </div>
            <p className="text-sm">
              Your trusted partner for storm damage recovery and insurance claims. We handle the claims, the paperwork, and the restoration while you focus on your family.
            </p>
            <p className="mt-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Licensed Indiana Contractor #RC10882</p>
          </div>
          <div>
            <h3 className="font-bold text-slate-100 mb-4 uppercase tracking-widest text-xs">Quick Links</h3>
            <ul className="space-y-2 text-sm font-medium">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
              <li><a href="/#how-it-works" className="hover:text-orange-500 transition-colors">How It Works</a></li>
              <li><Link to="/claims-guide" className="hover:text-orange-500 transition-colors">Claims Guide</Link></li>
              <li><Link to="/xactimate" className="hover:text-orange-500 transition-colors">Xactimate Audit</Link></li>
              <li><a href="/#service-areas" className="hover:text-orange-500 transition-colors">Service Areas</a></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-100 mb-4 uppercase tracking-widest text-xs">Contact Info</h3>
            <ul className="space-y-2 text-sm font-medium">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-orange-500" /> <a href="tel:5550198273" className="hover:text-slate-100 font-mono text-orange-400">(555) 019-8273</a>
              </li>
              <li><span className="font-bold text-orange-500 text-xs tracking-widest uppercase">24/7 After Storms</span></li>
              <li>Headquarters in Indianapolis, IN</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-[10px] uppercase tracking-widest text-center text-slate-600">
          &copy; {new Date().getFullYear()} Indiana Roofing Restoration. All rights reserved.
        </div>
      </footer>
      
      <Chatbot />
    </div>
  );
}
