import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ChevronRight } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050505] text-gray-300 pt-16 pb-8 border-t border-gray-800 overflow-hidden font-sans">

      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 100% 100%, #333 0%, transparent 50%), radial-gradient(circle at 0% 0%, #222 0%, transparent 40%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-12">

          {/* ✅ Company Info */}
          <div>

            {/* Logo + Name */}
            <Link to="/" className="flex items-center gap-3 mb-6">

              <img
                src={logo}
                alt="Company Logo"
                className="h-12 w-auto object-contain"
              />

              <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-white">
                DIGITS <span className="text-[#F39C12]">TECHNOLOGY</span>
              </h2>

            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 pr-4">
              "DIGITSTECHNOLOGY PRIVATE LIMITED" is a dynamic and innovative company dedicated to engineering digital foundations that help organizations run smarter, move quicker, and scale confidently.
            </p>

            <div className="space-y-3">

              <div className="flex items-center text-gray-300 hover:text-[#F39C12] transition-colors">
                <Mail className="h-5 w-5 mr-3 text-[#F39C12]" />
                <a href="mailto:support@digitstechno.in">
                  support@digitstechno.in
                </a>
              </div>

              <div className="flex items-start text-gray-300">
                <MapPin className="h-5 w-5 mr-3 mt-1 text-[#F39C12]" />
                <span>Kerala, India</span>
              </div>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-[#F39C12] inline-block pb-1">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Products', path: '/products' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center text-gray-400 hover:text-[#F39C12] transition-colors group"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 text-gray-600 group-hover:text-[#F39C12]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-[#F39C12] inline-block pb-1">
              Our Services
            </h3>

            <ul className="space-y-3">
              {[
                { name: 'Software Development', path: '/services#software-development' },
                { name: 'Intelligent Automation', path: '/services#ai-integration' },
                { name: 'Cloud-Ready Platforms', path: '/services#cloud-platform' },
                { name: 'SaaS Engineering', path: '/services#saas-engineering' },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center text-gray-400 hover:text-[#F39C12] transition-colors group"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 text-gray-600 group-hover:text-[#F39C12]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500 text-center md:text-left">
            Copyright © {currentYear} DIGITSTECHNOLOGY PRIVATE LIMITED. All Rights Reserved.
          </p>

          <div className="flex items-center space-x-6 text-sm">
            <Link to="/privacy-policy" className="text-gray-500 hover:text-[#F39C12]">
              Privacy Policy
            </Link>

            <span className="text-gray-700">|</span>

            <Link to="/terms-conditions" className="text-gray-500 hover:text-[#F39C12]">
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
