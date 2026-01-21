import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="smepartner" className="h-10 w-auto" />
              <span className="font-bold text-2xl text-white">sme<span className="text-secondary">partner</span></span>
            </div>
            <p className="text-gray-400 mb-6">
              Empowering your world with intelligent solar solutions. From advanced design software to seamless installation and support.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-secondary transition-colors">Our Services</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-secondary transition-colors">Projects</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-secondary transition-colors">Testimonials</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors">Residential Solar</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors">Commercial Solutions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors">Solar Design Software</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors">O&M Support</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors">Financing</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">123 Solar Street, Green Valley, CA 94000</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                <span className="text-gray-400">info@smepartner.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} smepartner. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
