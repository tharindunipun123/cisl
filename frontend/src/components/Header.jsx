import React, { useState } from 'react';
import { Phone, Facebook, Linkedin, Youtube, Instagram, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { mockData } from '../data/mock';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="relative">
      {/* Top Bar */}
      <div className="bg-slate-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone size={14} />
              <span>CALL {mockData.contact.phone}</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Facebook size={16} className="hover:text-red-400 cursor-pointer transition-colors" />
              <Linkedin size={16} className="hover:text-red-400 cursor-pointer transition-colors" />
              <Youtube size={16} className="hover:text-red-400 cursor-pointer transition-colors" />
              <Instagram size={16} className="hover:text-red-400 cursor-pointer transition-colors" />
            </div>
            <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-slate-600">
              VERIFY YOUR CERTIFICATE
            </Button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-sm">CISL</span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Ceylon Institute</h1>
                <p className="text-sm text-slate-600">of Software & Law</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex">
              <div className="bg-gradient-to-r from-red-600 to-red-700 px-8 py-4 rounded-l-full">
                <ul className="flex items-center space-x-8 text-white font-medium">
                  {mockData.navigation.map((item) => (
                    <li key={item.name}>
                      <a 
                        href={item.href} 
                        className="hover:text-yellow-300 transition-colors duration-200 cursor-pointer"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-slate-600 hover:text-red-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-red-600 text-white">
            <div className="px-4 py-2 space-y-2">
              {mockData.navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block py-2 px-4 hover:bg-red-700 rounded transition-colors cursor-pointer"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;