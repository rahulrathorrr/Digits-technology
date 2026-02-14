import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import logo from "../assets/logo.png";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const servicesSubPages = [
    { name: 'Software Development & Digital Engineering', id: 'software-development' },
    { name: 'Intelligent Automation & AI Integration', id: 'ai-integration' },
    { name: 'Cloud-Ready Platform Development', id: 'cloud-platform' },
    { name: 'SaaS & Product Engineering', id: 'saas-engineering' },
  ];

  const handleServiceClick = (e, id) => {
    e.preventDefault();
    setIsServicesDropdownOpen(false);
    setIsMobileMenuOpen(false);

    if (location.pathname === '/services') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `/services#${id}`);
      }
    } else {
      navigate(`/services#${id}`);
    }
  };

  const navLinkClasses = (path) =>
    `text-base font-semibold tracking-wide transition-colors hover:text-[#F39C12] ${
      isActive(path) ? 'text-[#F39C12]' : 'text-gray-700'
    }`;

  return (
    <header className="w-full bg-[#EFECE5] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center py-5">

          {/* ✅ Logo + Company Name */}
          <Link to="/" className="flex items-center gap-3">

            <img
              src={logo}
              alt="Company Logo"
              className="h-12 w-auto object-contain"
            />

            <h1 className="text-2xl md:text-3xl font-bold text-teal-900 tracking-wider">
              DIGITS <span className="text-[#F39C12]">TECHNOLOGY</span>
            </h1>

          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-12 lg:space-x-16">
            <Link to="/" className={navLinkClasses('/')}>Home</Link>
            <Link to="/about" className={navLinkClasses('/about')}>ABOUT</Link>
            <Link to="/products" className={navLinkClasses('/products')}>PRODUCTS</Link>

            {/* Services Dropdown */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                className={`flex items-center text-base font-semibold tracking-wide transition-colors hover:text-[#F39C12] ${
                  location.pathname === '/services' ? 'text-[#F39C12]' : 'text-gray-700'
                }`}
              >
                SERVICES
                <ChevronDown
                  className={`ml-1 h-5 w-5 transition-transform duration-200 ${
                    isServicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <AnimatePresence>
                {isServicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-4 w-80 bg-white rounded-md shadow-xl py-3 z-50 ring-1 ring-black ring-opacity-5 border-t-4 border-[#F39C12]"
                  >
                    {servicesSubPages.map((service, index) => (
                      <a
                        key={index}
                        href={`/services#${service.id}`}
                        onClick={(e) => handleServiceClick(e, service.id)}
                        className="block px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#F39C12] transition-colors"
                      >
                        {service.name}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/contact" className={navLinkClasses('/contact')}>CONTACT</Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-800 hover:text-[#F39C12] p-2"
            >
              {isMobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-lg font-semibold hover:text-[#F39C12]">Home</Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-lg font-semibold hover:text-[#F39C12]">ABOUT</Link>
              <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-lg font-semibold hover:text-[#F39C12]">PRODUCTS</Link>

              <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-lg font-bold text-[#F39C12]">
                SERVICES
              </Link>

              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-lg font-semibold hover:text-[#F39C12]">
                CONTACT
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
