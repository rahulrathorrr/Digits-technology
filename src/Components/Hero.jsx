import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, CheckCircle2 } from 'lucide-react';

const Hero = () => {
  // Typewriter Effect State
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = "Connected Future";
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting && text === fullText) {
        // Text pura type ho gaya, thodi der ruko fir delete karna shuru karo
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        // Text delete ho gaya, wapas type karna shuru karo
        setIsDeleting(false);
        setTypingSpeed(150); // Reset typing speed
      } else {
        // Typing ya deleting chal rahi hai
        setText(fullText.substring(0, text.length + (isDeleting ? -1 : 1)));
        setTypingSpeed(isDeleting ? 50 : 120); // Delete thoda fast hoga
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, typingSpeed]);

  return (
    // Background color matching the reference image, relative for pseudo-elements if needed
    <section className="relative w-full bg-[#EFECE5] py-16 md:py-24 overflow-hidden min-h-screen flex items-center">
      
      {/* Optional: Subtle Network Background pattern simulation */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'radial-gradient(circle at 20px 20px, #a3a3a3 2px, transparent 0)',
             backgroundSize: '100px 100px'
           }}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          
          {/* Top small title */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[#1E3A8A] font-semibold tracking-wider uppercase mb-4 text-sm md:text-base"
          >
            Digitstechno
          </motion.div>

          {/* Main Heading with Typewriter */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A2E5A] leading-tight mb-6"
          >
            Creating Intelligent Digital Systems for a <br className="hidden md:block" />
            <span className="text-[#F39C12] inline-block min-h-[1.2em]">
              {text}
              <span className="animate-pulse border-r-4 border-[#F39C12] ml-1"></span>
            </span>
          </motion.h1>

          {/* Subheading text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-700 text-base md:text-lg mb-8 space-y-4"
          >
            <p className="font-medium text-[#1A2E5A]">
              Technology grows fast. Businesses grow faster. But systems? They often struggle to keep up.
            </p>
            <p>
              DIGITSTECHNOLOGY PRIVATE LIMITED was established to bridge that gap. As a 2026-born technology company, our goal is to engineer digital foundations that help organizations run smarter, move quicker, and scale confidently in a world that demands adaptability.
            </p>
            
            <p className="font-semibold text-[#1A2E5A] mt-6">
              Our work centers around three things:
            </p>
            
            {/* Bullet Points */}
            <ul className="space-y-3 mt-2 mb-6 ml-2">
              {[
                "Building reliable software",
                "Integrating intelligence into digital workflows",
                "Developing cloud-ready, futureproof products"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-[#F39C12] mr-3 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p>
              We operate from our registered office in Kerala, serving organizations that are modernizing their operations and teams that want tools that actually support the way they work-rather than restrict it.
            </p>
          </motion.div>

          {/* Call to Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10"
          >
            <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-full text-white bg-[#F39C12] hover:bg-[#d68910] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
            >
              Get Started
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;