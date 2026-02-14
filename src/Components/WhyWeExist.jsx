import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const WhyWeExist = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side: Text Content */}
        <motion.div 
          className="lg:w-1/2"
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeInUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] leading-snug mb-6">
            Why <span className="relative whitespace-nowrap">
              <span className="relative z-10">Digitstechno</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-[#F39C12]/30 -z-10 transform -rotate-1"></span>
            </span> Exists
          </h2>
          
          <p className="text-gray-600 mb-6 text-lg font-medium">
            Modern businesses often face similar challenges:
          </p>
          
          {/* Bullet Points with Lucide Icons */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              'Fragmented workflows', 
              'Outdated tools', 
              'Manual repetitive tasks', 
              'Slow internal processes', 
              'Lack of visibility in operations', 
              'Systems that break when scaling'
            ].map((item, i) => (
              <li key={i} className="flex items-start text-gray-700 font-medium">
                <CheckCircle2 className="h-5 w-5 text-[#F39C12] mr-2 mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          
          <p className="text-gray-600 mb-4 leading-relaxed">
            We build solutions that solve these problems with intelligent design and strong engineering foundations.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Our approach is product-first, meaning every solution we deliver-whether for clients or our own internal use-follows principles of usability, performance, maintainability, and continuous evolution.
          </p>
          
          {/* Redirect Button */}
          <Link 
            to="/contact" 
            className="inline-flex items-center px-6 py-3 bg-[#F39C12] text-white font-semibold rounded-full hover:bg-[#d68a10] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
          >
            Solve Your Challenges <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </motion.div>

        {/* Right Side: Tech Image with Modern Shape */}
        <motion.div 
          className="lg:w-1/2 relative w-full"
          initial={{ opacity: 0, x: 50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }}
        >
          {/* Decorative background pattern */}
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-[radial-gradient(#1A2E5A_2px,transparent_2px)] [background-size:16px_16px] opacity-20 z-0"></div>
          
          {/* Tech related image placeholder */}
          <img 
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Modern Business Tech Workflows" 
            className="rounded-[2rem] rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl relative z-10 w-full object-cover h-[450px]"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default WhyWeExist;