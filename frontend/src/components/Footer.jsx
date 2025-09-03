import React from 'react';
import { Phone, Mail, MapPin, Facebook, Linkedin, Youtube, Instagram } from 'lucide-react';
import { mockData } from '../data/mock';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-sm">CISL</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold">Ceylon Institute</h3>
                <p className="text-sm text-gray-300">of Software & Law</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Empowering Sri Lankan students with comprehensive training in Software Development 
              and Legal Studies for guaranteed career success.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="hover:text-red-400 cursor-pointer transition-colors" />
              <Linkedin size={20} className="hover:text-red-400 cursor-pointer transition-colors" />
              <Youtube size={20} className="hover:text-red-400 cursor-pointer transition-colors" />
              <Instagram size={20} className="hover:text-red-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-red-400">Quick Links</h4>
            <ul className="space-y-2">
              {mockData.navigation.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-red-400">Our Programs</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Legal Studies & Practice</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Full Stack Development</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Legal Technology & AI</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Mobile App Development</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-red-400">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-red-400" />
                <span className="text-gray-300">{mockData.contact.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-red-400" />
                <span className="text-gray-300">{mockData.contact.email}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-red-400 flex-shrink-0 mt-1" />
                <span className="text-gray-300">{mockData.contact.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Ceylon Institute of Software & Law. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;